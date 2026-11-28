import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { UiIndex } from '../src/lib/ui-index.js';
import { validateJsonUi } from '../src/lib/ui-validator.js';
import { ScriptIndex } from '../src/lib/script-index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REF_DIR = process.env.BEDROCK_REF_DIR || path.resolve(__dirname, '../../Referencia');
assert.ok(fs.existsSync(REF_DIR), `BEDROCK_REF_DIR not found: ${REF_DIR}`);

// Minimal valid RGBA PNG generator for testing png.js + keep_ratio + alpha detection
function makeSolidPng(width, height, rgba = [200, 40, 40, 255]) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crcTable[n] = c >>> 0;
  }
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (type, data) => {
    const t = Buffer.from(type, 'ascii');
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const rowSize = 1 + width * 4;
  const raw = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    const base = y * rowSize;
    raw[base] = 0; // filter None
    for (let x = 0; x < width; x++) {
      const p = base + 1 + x * 4;
      raw[p] = rgba[0];
      raw[p + 1] = rgba[1];
      raw[p + 2] = rgba[2];
      raw[p + 3] = rgba[3];
    }
  }
  const idat = zlib.deflateSync(raw);
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

let passed = 0;
async function runTest(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    console.error(`  FAIL  ${name}`);
    console.error('       ', err.message || err);
    process.exitCode = 1;
  }
}

console.log(`Running bedrock-local-mcp tests against REF_DIR=${REF_DIR}\n`);

const uiIndex = new UiIndex(REF_DIR);
const scriptIndex = new ScriptIndex(REF_DIR);

await runTest('1. Parses all vanilla Referencia/ui/*.json files with zero parse errors', () => {
  uiIndex.ensureLoaded();
  assert.ok(uiIndex.vanillaFiles.size > 150, `Expected >150 vanilla UI files, got ${uiIndex.vanillaFiles.size}`);
  assert.equal(
    uiIndex.vanillaParseErrors.length,
    0,
    `Parse errors in vanilla UI: ${JSON.stringify(uiIndex.vanillaParseErrors.slice(0, 5))}`
  );
  console.log(`        (${uiIndex.vanillaFiles.size} vanilla UI files, ${uiIndex.vanillaNamespaces.size} namespaces)`);
});

await runTest('2. ui_lookup_vanilla finds horse.inv_panel and common.root_panel with effective offset/size', () => {
  const inv = uiIndex.lookupVanilla({ namespace: 'horse', control: 'inv_panel' });
  assert.equal(inv.found, true);
  assert.deepEqual(inv.effectiveKeyProperties.offset.value, [79, 18]);

  const root = uiIndex.lookupVanilla({ namespace: 'common', control: 'root_panel' });
  assert.equal(root.found, true);
  assert.ok(root.effectiveKeyProperties.size, 'common.root_panel should expose size');
});

await runTest('3. ui_search_docs finds keep_ratio=true, anchor_from=center, and server_form title trick', () => {
  const kr = uiIndex.searchDocs('keep_ratio', 3);
  assert.ok(kr.results.length > 0);
  assert.match(kr.results[0].excerpt, /keep_ratio/i);
  assert.match(kr.results[0].excerpt, /true/i);

  const anc = uiIndex.searchDocs('anchor_from', 3);
  assert.ok(anc.results.length > 0);
  assert.match(anc.results[0].excerpt, /center/i);

  const sf = uiIndex.searchDocs('modifying server_form title', 4);
  assert.ok(sf.results.some((r) => r.source.includes('modifying-server-forms')));
});

await runTest('4. ui_validate catches see.md Turn 82 bug (fondo missing anchor -> center) AND Turn 99 bug (inv_panel inherits offset [79, 18])', () => {
  const seeMdBuggyHorse = `{
    "namespace": "horse",
    // Reproduces both bugs from see.md:
    // 1) inv_panel omits "offset" -> inherits [79, 18] from vanilla!
    // 2) child "fondo" has size [162, 90] without anchor_from/anchor_to -> centers on screen!
    "inv_panel": {
      "type": "panel",
      "anchor_from": "top_left",
      "anchor_to": "top_left",
      "controls": [
        {
          "fondo": {
            "type": "panel",
            "size": [162, 90],
            "layer": 6,
            "controls": [
              { "casillas@common.cell_image": {} }
            ]
          }
        }
      ],
      "bindings": [
        { "binding_name": "#is_chested", "binding_name_override": "#visible" }
      ]
    }
  }`;
  const res = validateJsonUi({ ui_json: seeMdBuggyHorse }, uiIndex);
  const warnCodes = res.warnings.map((w) => w.code);
  assert.ok(warnCodes.includes('MERGE_INHERITANCE'), `Expected MERGE_INHERITANCE, got ${warnCodes}`);
  const mergeMsg = res.warnings.find((w) => w.code === 'MERGE_INHERITANCE').message;
  assert.match(mergeMsg, /\[79,18\]/, `Expected inherited [79,18] in message: ${mergeMsg}`);
  assert.ok(warnCodes.includes('DEFAULT_ANCHOR_CENTER'), `Expected DEFAULT_ANCHOR_CENTER, got ${warnCodes}`);
});

await runTest('5. ui_validate catches ALL XPass bugs (broken xp.xp_* ref, keep_ratio on 211x158 opaque PNG, nineslice without sidecar, #ignored binding)', () => {
  const tmpRp = fs.mkdtempSync(path.join(os.tmpdir(), 'xpass-rp-'));
  try {
    fs.writeFileSync(path.join(tmpRp, 'manifest.json'), '{}');
    fs.mkdirSync(path.join(tmpRp, 'ui'), { recursive: true });
    fs.mkdirSync(path.join(tmpRp, 'textures', 'ui', 'xp'), { recursive: true });
    // Opaque 211x158 fondo.png (A=255) & 16x16 button without sidecar
    fs.writeFileSync(path.join(tmpRp, 'textures', 'ui', 'xp', 'fondo.png'), makeSolidPng(211, 158, [120, 0, 0, 255]));
    fs.writeFileSync(path.join(tmpRp, 'textures', 'ui', 'xp', 'btn.png'), makeSolidPng(16, 16, [255, 0, 0, 255]));

    const xpassServerForm = `{
      "namespace": "server_form",
      "xp_fondo": {
        "type": "image",
        "texture": "textures/ui/xp/fondo",
        "size": [213, 200],
        "anchor_from": "top_left",
        "anchor_to": "top_left"
      },
      "xp_btn": {
        "type": "image",
        "texture": "textures/ui/xp/btn",
        "nineslice_size": [1, 1, 1, 1],
        "size": [100, 24]
      },
      "xp_panel": {
        "type": "panel",
        "controls": [
          { "bg@xp.xp_fondo": {} }
        ],
        "bindings": [
          { "binding_name": "#title_text", "target_property_name": "#ignored" }
        ]
      }
    }`;
    const uiFile = path.join(tmpRp, 'ui', 'server_form.json');
    fs.writeFileSync(uiFile, xpassServerForm);

    const res = validateJsonUi({ file_path: uiFile }, uiIndex);
    const errCodes = res.errors.map((e) => e.code);
    const warnCodes = res.warnings.map((w) => w.code);

    assert.ok(errCodes.includes('BROKEN_REFERENCE'), `Expected BROKEN_REFERENCE, got ${errCodes}`);
    const refErr = res.errors.find((e) => e.code === 'BROKEN_REFERENCE');
    assert.match(refErr.message, /server_form\.xp_fondo/, `Expected helpful suggestion: ${refErr.message}`);

    assert.ok(errCodes.includes('BINDING_TO_IGNORED'), `Expected BINDING_TO_IGNORED, got ${errCodes}`);
    assert.ok(warnCodes.includes('IMAGE_KEEP_RATIO_DEFAULT'), `Expected IMAGE_KEEP_RATIO_DEFAULT, got ${warnCodes}`);
    const krWarn = res.warnings.find((w) => w.code === 'IMAGE_KEEP_RATIO_DEFAULT');
    assert.match(krWarn.message, /211x158/, `Expected exact PNG dimensions in keep_ratio warning: ${krWarn.message}`);
    assert.match(krWarn.message, /159\.5/, `Expected computed capped height ~159.5 in warning: ${krWarn.message}`);

    assert.ok(warnCodes.includes('NINESLICE_IN_JSON_UI'), `Expected NINESLICE_IN_JSON_UI`);
    assert.ok(warnCodes.includes('MISSING_NINESLICE_SIDECAR'), `Expected MISSING_NINESLICE_SIDECAR`);

    const fondoTex = res.texturesChecked.find((t) => t.texture === 'textures/ui/xp/fondo');
    assert.ok(fondoTex, 'Expected fondo texture in texturesChecked');
    assert.equal(fondoTex.width, 211);
    assert.equal(fondoTex.height, 158);
    assert.equal(fondoTex.hasTransparentPixels, false);
    assert.equal(fondoTex.minAlpha, 255);
  } finally {
    fs.rmSync(tmpRp, { recursive: true, force: true });
  }
});

await runTest('6. script_lookup_api returns stable manifest versions, EntityEnderInventoryComponent, ModalFormData.dropdown, and flags beta APIs', () => {
  const vers = scriptIndex.lookupApi({});
  assert.equal(vers.defaultModulesManifest.server.recommendedStableVersion, '2.11.0');
  assert.equal(vers.defaultModulesManifest['server-ui'].recommendedStableVersion, '2.3.0');

  const ender = scriptIndex.lookupApi({ symbol: 'EntityEnderInventoryComponent' });
  assert.equal(ender.found, true);
  assert.equal(ender.experimental, false);
  assert.match(JSON.stringify(ender), /minecraft:ender_inventory/);

  const dd = scriptIndex.lookupApi({ symbol: 'ModalFormData.dropdown' });
  assert.equal(dd.found, true);
  assert.equal(dd.experimental, false);
  assert.match(dd.signature, /ModalFormDataDropdownOptions/);

  // Beta class detection
  const betaClass = scriptIndex.lookupApi({ symbol: 'BannerPattern' });
  assert.equal(betaClass.found, true);
  assert.equal(betaClass.experimental, true);
  assert.match(betaClass.warning, /EXPERIMENTAL\/BETA/);

  // Beta member hidden from default class listing, flagged when queried directly
  const block = scriptIndex.lookupApi({ symbol: 'Block', include_beta: false });
  assert.equal(block.found, true);
  assert.ok(block.hiddenExperimentalMembersCount > 0, 'Expected hidden experimental members on Block');

  const isSolid = scriptIndex.lookupApi({ symbol: 'Block.isSolid' });
  assert.equal(isSolid.found, true);
  assert.equal(isSolid.experimental, true);

  // Runtime aliases for world/system events
  const worldLoad = scriptIndex.lookupApi({ symbol: 'world.afterEvents.worldLoad' });
  assert.equal(worldLoad.found, true);
  assert.equal(worldLoad.experimental, false);

  const startup = scriptIndex.lookupApi({ symbol: 'system.beforeEvents.startup' });
  assert.equal(startup.found, true);
  assert.equal(startup.experimental, false);
});

await runTest('7. script_search_docs excludes server-editor & beta by default', () => {
  const res = scriptIndex.searchDocs({ query: 'ender', include_beta: false });
  assert.ok(res.results.some((r) => r.symbol === 'EntityEnderInventoryComponent'));
  assert.ok(res.results.every((r) => !r.experimental));
  assert.ok(res.results.every((r) => r.module !== '@minecraft/server-editor'));
});

await runTest('8. Full end-to-end MCP stdio handshake (listTools + callTool)', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [path.resolve(__dirname, '../src/index.js')],
    env: { ...process.env, BEDROCK_REF_DIR: REF_DIR },
    stderr: 'pipe',
  });
  const client = new Client({ name: 'test-client', version: '1.0.0' });
  await client.connect(transport);
  try {
    const toolsResp = await client.listTools();
    const names = toolsResp.tools.map((t) => t.name).sort();
    assert.deepEqual(names, [
      'script_lookup_api',
      'script_search_docs',
      'ui_lookup_vanilla',
      'ui_search_docs',
      'ui_validate',
    ]);

    const callResp = await client.callTool({
      name: 'ui_lookup_vanilla',
      arguments: { namespace: 'horse', control: 'inv_panel' },
    });
    const parsed = JSON.parse(callResp.content[0].text);
    assert.equal(parsed.found, true);
    assert.deepEqual(parsed.effectiveKeyProperties.offset.value, [79, 18]);

    const apiResp = await client.callTool({
      name: 'script_lookup_api',
      arguments: { symbol: 'EntityRideableComponent.addRider' },
    });
    const apiParsed = JSON.parse(apiResp.content[0].text);
    assert.equal(apiParsed.found, true);
    assert.equal(apiParsed.experimental, false);
  } finally {
    await client.close();
  }
});

console.log(`\nFinished: ${passed} tests passed.`);
