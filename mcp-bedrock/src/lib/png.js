import fs from 'node:fs';
import zlib from 'node:zlib';

const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

/**
 * Inspects a PNG file: dimensions, colorType, whether it has an alpha channel,
 * and whether it actually contains transparent/semi-transparent pixels.
 */
export function inspectPng(filePath) {
  if (!fs.existsSync(filePath)) {
    return { exists: false };
  }

  const buf = fs.readFileSync(filePath);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(PNG_SIG)) {
    return { exists: true, valid: false, error: 'Not a valid PNG signature' };
  }

  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  let hasTrns = false;
  let trnsBuf = null;
  const idatChunks = [];

  let offset = 8;
  while (offset + 8 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd > buf.length) break;

    if (type === 'IHDR' && length >= 13) {
      width = buf.readUInt32BE(dataStart);
      height = buf.readUInt32BE(dataStart + 4);
      bitDepth = buf[dataStart + 8];
      colorType = buf[dataStart + 9];
      interlace = buf[dataStart + 12];
    } else if (type === 'tRNS') {
      hasTrns = true;
      trnsBuf = buf.subarray(dataStart, dataEnd);
    } else if (type === 'IDAT') {
      idatChunks.push(buf.subarray(dataStart, dataEnd));
    } else if (type === 'IEND') {
      break;
    }

    offset = dataEnd + 4; // skip CRC
  }

  const colorNames = {
    0: 'grayscale',
    2: 'rgb',
    3: 'indexed',
    4: 'grayscale_alpha',
    6: 'rgba',
  };

  const result = {
    exists: true,
    valid: width > 0 && height > 0,
    width,
    height,
    bitDepth,
    colorType: colorNames[colorType] ?? `unknown(${colorType})`,
    hasAlphaChannel: colorType === 4 || colorType === 6 || hasTrns,
    hasTransparentPixels: null,
    minAlpha: null,
    transparentPixelCount: null,
  };

  // Skip pixel scan on interlaced, >2048px, or non-8-bit images to stay ultra-fast.
  if (!result.valid || interlace !== 0 || bitDepth !== 8 || width * height > 2048 * 2048) {
    return result;
  }

  if (!result.hasAlphaChannel) {
    result.hasTransparentPixels = false;
    result.minAlpha = 255;
    result.transparentPixelCount = 0;
    return result;
  }

  try {
    const raw = zlib.inflateSync(Buffer.concat(idatChunks));
    const bppMap = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
    const bpp = bppMap[colorType];
    if (!bpp) return result;

    const stride = width * bpp;
    const prev = new Uint8Array(stride);
    const curr = new Uint8Array(stride);
    let pos = 0;
    let minAlpha = 255;
    let transparentCount = 0;

    for (let y = 0; y < height; y++) {
      if (pos >= raw.length) break;
      const filter = raw[pos++];
      for (let x = 0; x < stride; x++) {
        const val = raw[pos++] ?? 0;
        const left = x >= bpp ? curr[x - bpp] : 0;
        const up = prev[x];
        const upLeft = x >= bpp ? prev[x - bpp] : 0;
        let recon = val;
        if (filter === 1) recon = (val + left) & 0xff;
        else if (filter === 2) recon = (val + up) & 0xff;
        else if (filter === 3) recon = (val + ((left + up) >> 1)) & 0xff;
        else if (filter === 4) recon = (val + paethPredictor(left, up, upLeft)) & 0xff;
        curr[x] = recon;
      }

      if (colorType === 6 || colorType === 4) {
        const alphaIdx = bpp - 1;
        for (let px = 0; px < width; px++) {
          const a = curr[px * bpp + alphaIdx];
          if (a < minAlpha) minAlpha = a;
          if (a < 255) transparentCount++;
        }
      } else if (colorType === 3 && trnsBuf) {
        for (let px = 0; px < width; px++) {
          const idx = curr[px];
          const a = idx < trnsBuf.length ? trnsBuf[idx] : 255;
          if (a < minAlpha) minAlpha = a;
          if (a < 255) transparentCount++;
        }
      }

      prev.set(curr);
    }

    result.minAlpha = minAlpha;
    result.transparentPixelCount = transparentCount;
    result.hasTransparentPixels = transparentCount > 0;
  } catch {
    // Non-fatal: keep dimensions & header metadata.
  }

  return result;
}
