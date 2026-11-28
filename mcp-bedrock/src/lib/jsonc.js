// JSONC parser (supports // comments, /* */ comments, trailing commas, UTF-8 BOM)
// Preserves newlines so syntax error positions match the original file.

export function stripJsonComments(raw) {
  let src = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw;
  let out = '';
  let i = 0;
  const n = src.length;
  let inString = false;
  let escaped = false;

  while (i < n) {
    const ch = src[i];
    const next = i + 1 < n ? src[i + 1] : '';

    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      i++;
      continue;
    }

    if (ch === '"') {
      inString = true;
      out += ch;
      i++;
      continue;
    }

    // Single-line comment //
    if (ch === '/' && next === '/') {
      out += '  ';
      i += 2;
      while (i < n && src[i] !== '\n' && src[i] !== '\r') {
        out += ' ';
        i++;
      }
      continue;
    }

    // Block comment /* ... */
    if (ch === '/' && next === '*') {
      out += '  ';
      i += 2;
      while (i < n) {
        if (src[i] === '*' && i + 1 < n && src[i + 1] === '/') {
          out += '  ';
          i += 2;
          break;
        }
        out += src[i] === '\n' || src[i] === '\r' ? src[i] : ' ';
        i++;
      }
      continue;
    }

    out += ch;
    i++;
  }

  return stripTrailingCommas(out);
}

function stripTrailingCommas(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  let inString = false;
  let escaped = false;

  while (i < n) {
    const ch = src[i];
    if (inString) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      i++;
      continue;
    }

    if (ch === '"') {
      inString = true;
      out += ch;
      i++;
      continue;
    }

    if (ch === ',') {
      // Look ahead past whitespace for } or ]
      let j = i + 1;
      while (j < n && (src[j] === ' ' || src[j] === '\t' || src[j] === '\n' || src[j] === '\r')) {
        j++;
      }
      if (j < n && (src[j] === '}' || src[j] === ']')) {
        out += ' ';
        i++;
        continue;
      }
    }

    out += ch;
    i++;
  }

  return out;
}

export function parseJsonc(raw) {
  const cleaned = stripJsonComments(raw);
  try {
    return { ok: true, data: JSON.parse(cleaned) };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const posMatch = msg.match(/position\s+(\d+)/i);
    let line = null;
    let column = null;
    if (posMatch) {
      const pos = Number(posMatch[1]);
      const prefix = cleaned.slice(0, pos);
      const lines = prefix.split('\n');
      line = lines.length;
      column = lines[lines.length - 1].length + 1;
    }
    return {
      ok: false,
      error: msg,
      line,
      column,
    };
  }
}

export function checkUtf8SectionSignIssues(raw) {
  const issues = [];
  if (raw.includes('Â§')) {
    issues.push({
      severity: 'error',
      code: 'ENCODING_MOJIBAKE',
      message: 'Se detectó "Â§" (doble codificación UTF-8/Latin-1 del símbolo §). Guarda el archivo en UTF-8 sin BOM.',
    });
  }
  if (raw.includes('\uFFFD')) {
    issues.push({
      severity: 'error',
      code: 'ENCODING_REPLACEMENT_CHAR',
      message: 'Se detectó el carácter de reemplazo U+FFFD (archivo probablemente guardado en ANSI/Windows-1252 en vez de UTF-8).',
    });
  }
  return issues;
}
