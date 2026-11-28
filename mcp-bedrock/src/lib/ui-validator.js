import fs from 'node:fs';
import path from 'node:path';
import { parseJsonc, checkUtf8SectionSignIssues } from './jsonc.js';
import { splitControlKey } from './ui-index.js';
import { inspectPng } from './png.js';

const MERGE_SENSITIVE_PROPS = [
  'offset',
  'size',
  'anchor_from',
  'anchor_to',
  'layer',
  'bindings',
  'ignored',
  'visible',
];

const INVALID_STACK_PANEL_PROPS = ['wrap', 'columns', 'rows', 'spacing', 'gap', 'grid_dimensions'];

function findRpRoot(filePath) {
  if (!filePath) return null;
  let dir = path.dirname(path.resolve(filePath));
  for (let i = 0; i < 6; i++) {
    if (fs.existsSync(path.join(dir, 'manifest.json'))) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  // Fallback: if file is inside ".../ui/foo.json", use parent of ui/
  const norm = path.resolve(filePath).replace(/\\/g, '/');
  const idx = norm.toLowerCase().lastIndexOf('/ui/');
  if (idx !== -1) return path.resolve(filePath).slice(0, idx);
  return null;
}

function loadRpNamespaces(rpRoot, excludeFilePath) {
  const map = new Map(); // ns -> Set(controlNames)
  if (!rpRoot) return map;
  const uiDir = path.join(rpRoot, 'ui');
  if (!fs.existsSync(uiDir)) return map;

  const excludeNorm = excludeFilePath ? path.resolve(excludeFilePath).toLowerCase() : null;

  function scan(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scan(full);
        continue;
      }
      if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.json')) continue;
      if (excludeNorm && path.resolve(full).toLowerCase() === excludeNorm) continue;
      const base = entry.name.toLowerCase();
      if (base === '_ui_defs.json' || base === '_global_variables.json') continue;

      try {
        const parsed = parseJsonc(fs.readFileSync(full, 'utf8'));
        if (!parsed.ok || !parsed.data || typeof parsed.data !== 'object') continue;
        const ns = typeof parsed.data.namespace === 'string' ? parsed.data.namespace : path.basename(full, '.json');
        if (!map.has(ns)) map.set(ns, new Set());
        const set = map.get(ns);
        for (const k of Object.keys(parsed.data)) {
          if (k === 'namespace') continue;
          const { name } = splitControlKey(k);
          if (name) set.add(name);
        }
      } catch {
        // Ignore unreadable sibling files.
      }
    }
  }

  scan(uiDir);
  return map;
}

function parseNumericSize(sizeVal) {
  if (!Array.isArray(sizeVal) || sizeVal.length !== 2) return null;
  const parseDim = (v) => {
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    if (typeof v === 'string') {
      const m = v.trim().match(/^(-?\d+(?:\.\d+)?)px$/i);
      if (m) return Number(m[1]);
    }
    return null;
  };
  const w = parseDim(sizeVal[0]);
  const h = parseDim(sizeVal[1]);
  if (w !== null && h !== null && w > 0 && h > 0) return [w, h];
  return null;
}

function resolveRef(refStr, currentNamespace) {
  if (typeof refStr !== 'string') return null;
  let cleaned = refStr.trim();
  if (cleaned.startsWith('@')) cleaned = cleaned.slice(1);
  if (!cleaned || cleaned.includes('$')) return null; // dynamic variable template
  const dotIdx = cleaned.indexOf('.');
  if (dotIdx === -1) {
    return { namespace: currentNamespace, control: cleaned, raw: refStr };
  }
  return {
    namespace: cleaned.slice(0, dotIdx),
    control: cleaned.slice(dotIdx + 1),
    raw: refStr,
  };
}

export function validateJsonUi({ file_path, ui_json, rp_root }, uiIndex) {
  uiIndex.ensureLoaded();

  const issues = [];
  const texturesChecked = [];

  let raw = ui_json;
  let resolvedFilePath = file_path ? path.resolve(file_path) : null;
  if (!raw && resolvedFilePath) {
    if (!fs.existsSync(resolvedFilePath)) {
      return {
        valid: false,
        errors: [{ severity: 'error', code: 'FILE_NOT_FOUND', message: `No existe el archivo: ${resolvedFilePath}` }],
        warnings: [],
        info: [],
      };
    }
    raw = fs.readFileSync(resolvedFilePath, 'utf8');
  }

  if (typeof raw !== 'string' || !raw.trim()) {
    return {
      valid: false,
      errors: [{ severity: 'error', code: 'EMPTY_INPUT', message: 'Debes pasar `file_path` o `ui_json` con contenido.' }],
      warnings: [],
      info: [],
    };
  }

  // 1. UTF-8 / section sign checks
  issues.push(...checkUtf8SectionSignIssues(raw));

  // 2. JSONC parse
  const parsed = parseJsonc(raw);
  if (!parsed.ok) {
    issues.push({
      severity: 'error',
      code: 'JSON_SYNTAX_ERROR',
      message: `Error de sintaxis JSONC${parsed.line ? ` (línea ${parsed.line}, columna ${parsed.column})` : ''}: ${parsed.error}`,
    });
    return formatResult(issues, texturesChecked, { file: resolvedFilePath });
  }

  const root = parsed.data;
  if (!root || typeof root !== 'object' || Array.isArray(root)) {
    issues.push({
      severity: 'error',
      code: 'ROOT_NOT_OBJECT',
      message: 'La raíz del archivo JSON UI debe ser un objeto JSON `{ ... }`.',
    });
    return formatResult(issues, texturesChecked, { file: resolvedFilePath });
  }

  const baseName = resolvedFilePath ? path.basename(resolvedFilePath).toLowerCase() : '';
  if (baseName === '_ui_defs.json' || baseName === '_global_variables.json') {
    return formatResult(issues, texturesChecked, { file: resolvedFilePath, specialFile: baseName });
  }

  // 3. Namespace check
  const namespace = typeof root.namespace === 'string' ? root.namespace.trim() : '';
  if (!namespace) {
    issues.push({
      severity: 'error',
      code: 'MISSING_NAMESPACE',
      message: 'Falta la propiedad raíz `"namespace"`. Todo archivo JSON UI (salvo _ui_defs/_global_variables) la requiere.',
    });
  }

  // 4. RP root & _ui_defs check
  const detectedRpRoot = rp_root ? path.resolve(rp_root) : findRpRoot(resolvedFilePath);
  const rpNamespaces = loadRpNamespaces(detectedRpRoot, resolvedFilePath);

  if (detectedRpRoot && resolvedFilePath) {
    const relFromRp = path.relative(detectedRpRoot, resolvedFilePath).replace(/\\/g, '/');
    const isVanillaOverride = uiIndex.isVanillaUiFile(relFromRp);
    const uiDefsPath = path.join(detectedRpRoot, 'ui', '_ui_defs.json');

    if (!isVanillaOverride && relFromRp.toLowerCase().startsWith('ui/')) {
      if (!fs.existsSync(uiDefsPath)) {
        issues.push({
          severity: 'warning',
          code: 'MISSING_UI_DEFS',
          message: `"${relFromRp}" no es un archivo vanilla; necesitas crear "ui/_ui_defs.json" y registrarlo en "ui_defs" para que Bedrock lo cargue.`,
        });
      } else {
        const defsParsed = parseJsonc(fs.readFileSync(uiDefsPath, 'utf8'));
        const list = Array.isArray(defsParsed.data?.ui_defs) ? defsParsed.data.ui_defs : [];
        const normalizedList = list.map((x) => String(x).replace(/\\/g, '/').toLowerCase());
        if (!normalizedList.includes(relFromRp.toLowerCase())) {
          issues.push({
            severity: 'error',
            code: 'UNREGISTERED_IN_UI_DEFS',
            message: `"${relFromRp}" no sobrescribe ningún archivo vanilla y NO está registrado en ui/_ui_defs.json. Bedrock no lo cargará.`,
          });
        }
      }
    }
  }

  // Collect all local top-level controls in this file
  const localControls = new Set();
  for (const k of Object.keys(root)) {
    if (k === 'namespace') continue;
    const { name } = splitControlKey(k);
    if (name) localControls.add(name);
  }

  const checkReferenceExists = (refStr, jsonPath) => {
    const ref = resolveRef(refStr, namespace);
    if (!ref) return;
    const { namespace: refNs, control: refCtrl } = ref;
    const existsLocally = refNs === namespace && localControls.has(refCtrl);
    const existsInRp = rpNamespaces.get(refNs)?.has(refCtrl) ?? false;
    const existsInVanilla = Boolean(uiIndex.getVanillaControl(refNs, refCtrl));

    if (!existsLocally && !existsInRp && !existsInVanilla) {
      // Suggest if control exists in current namespace!
      let hint = '';
      if (localControls.has(refCtrl)) {
        hint = ` ¿Quisiste decir "${namespace}.${refCtrl}"? El control "${refCtrl}" existe en el namespace actual "${namespace}".`;
      } else if (uiIndex.hasVanillaNamespace(refNs)) {
        hint = ` El namespace vanilla "${refNs}" existe, pero no contiene "${refCtrl}".`;
      } else if (refNs && refNs !== namespace) {
        hint = ` El namespace "${refNs}" no existe en este archivo, en el RP ni en Referencia/ui/.`;
      }
      issues.push({
        severity: 'error',
        code: 'BROKEN_REFERENCE',
        path: jsonPath,
        message: `Referencia rota "${refStr}" (resuelta como "${refNs}.${refCtrl}").${hint}`,
      });
    }
  };

  // 5. Vanilla merge inheritance check on top-level controls
  if (namespace && uiIndex.hasVanillaNamespace(namespace)) {
    for (const [rawKey, def] of Object.entries(root)) {
      if (rawKey === 'namespace' || !def || typeof def !== 'object' || Array.isArray(def)) continue;
      const { name, inherits } = splitControlKey(rawKey);
      const vanillaEntry = uiIndex.getVanillaControl(namespace, name);
      if (!vanillaEntry) continue;

      const inheritedProps = [];
      for (const prop of MERGE_SENSITIVE_PROPS) {
        if (prop in vanillaEntry.def && !(prop in def)) {
          inheritedProps.push({ prop, value: vanillaEntry.def[prop] });
        }
      }

      if (inheritedProps.length > 0) {
        const summary = inheritedProps
          .map((p) => `${p.prop}=${JSON.stringify(p.value)}`)
          .join(', ');
        issues.push({
          severity: 'warning',
          code: 'MERGE_INHERITANCE',
          path: rawKey,
          message: `El control "${namespace}.${name}" redefine un control vanilla (${vanillaEntry.file}). En Bedrock JSON UI las propiedades omitidas SE HEREDAN en la fusión (merge). Estás heredando de vanilla: ${summary}. Decláralas explícitamente si no quieres ese comportamiento.`,
        });
      }

      if (inherits && vanillaEntry.inherits && inherits !== vanillaEntry.inherits) {
        issues.push({
          severity: 'info',
          code: 'MERGE_INHERITS_CHANGED',
          path: rawKey,
          message: `"${namespace}.${name}" hereda de "@${inherits}" (en vanilla heredaba de "@${vanillaEntry.inherits}").`,
        });
      }
    }
  }

  // 6. Recursive control tree walk
  const seenTextures = new Set();

  function walkControl(rawKey, def, jsonPath, parentContext) {
    if (!def || typeof def !== 'object' || Array.isArray(def)) return;
    const { name, inherits } = splitControlKey(rawKey);

    // Check inheritance reference
    if (inherits) {
      checkReferenceExists(`@${inherits}`, jsonPath);
    }

    // Check grid_item_template
    if (typeof def.grid_item_template === 'string') {
      checkReferenceExists(def.grid_item_template, `${jsonPath}.grid_item_template`);
    }

    // Check factory.control_ids
    if (def.factory && typeof def.factory === 'object' && def.factory.control_ids && typeof def.factory.control_ids === 'object') {
      for (const [cidKey, cidVal] of Object.entries(def.factory.control_ids)) {
        if (typeof cidVal === 'string') {
          checkReferenceExists(cidVal, `${jsonPath}.factory.control_ids.${cidKey}`);
        }
      }
    }

    // Check modifications[]
    if (Array.isArray(def.modifications)) {
      def.modifications.forEach((mod, idx) => {
        if (!mod || typeof mod !== 'object') return;
        if (mod.value && typeof mod.value === 'object') {
          for (const [mk, mv] of Object.entries(mod.value)) {
            if (typeof mv === 'object' && mv !== null) {
              walkControl(mk, mv, `${jsonPath}.modifications[${idx}].value.${mk}`, { hasParentTopLeft: false, depth: parentContext.depth + 1 });
            }
          }
        }
      });
    }

    // Check bindings[]
    if (Array.isArray(def.bindings)) {
      def.bindings.forEach((b, idx) => {
        if (!b || typeof b !== 'object') return;
        const target = b.target_property_name || b.binding_name_override;
        if (target === '#ignored') {
          issues.push({
            severity: 'error',
            code: 'BINDING_TO_IGNORED',
            path: `${jsonPath}.bindings[${idx}]`,
            message: 'No puedes enlazar un binding dinámico a "#ignored": `ignored` solo se evalúa al cargar la pantalla (con variables `$`). Usa `"#visible"` en su lugar.',
          });
        }
        if (b.binding_type === 'view' && !b.source_property_name) {
          issues.push({
            severity: 'warning',
            code: 'VIEW_BINDING_NO_SOURCE',
            path: `${jsonPath}.bindings[${idx}]`,
            message: 'Binding de tipo `"view"` sin `"source_property_name"`.',
          });
        }
      });
    }

    // Check stack_panel invalid properties
    if (def.type === 'stack_panel') {
      for (const bad of INVALID_STACK_PANEL_PROPS) {
        if (bad in def) {
          issues.push({
            severity: 'error',
            code: 'INVALID_STACK_PANEL_PROP',
            path: `${jsonPath}.${bad}`,
            message: `La propiedad "${bad}" NO existe en \`stack_panel\` de Bedrock JSON UI. Un stack_panel solo apila en una línea (vertical u horizontal).`,
          });
        }
      }
    }

    // Check nineslice_size inside JSON UI
    if ('nineslice_size' in def) {
      issues.push({
        severity: 'warning',
        code: 'NINESLICE_IN_JSON_UI',
        path: `${jsonPath}.nineslice_size`,
        message: 'Se usó `"nineslice_size"` directamente en JSON UI. En Bedrock es mucho más fiable definir `nineslice_size` y `base_size` en el archivo sidecar `<textura>.json` junto al PNG.',
      });
    }

    // Check anchor default ("center") trap on positioned/sized children
    const hasExplicitSize = 'size' in def;
    const hasExplicitOffset = 'offset' in def;
    const hasAnchor = 'anchor_from' in def || 'anchor_to' in def;
    const isTopLevel = parentContext.depth === 0;
    const inheritsTemplate = Boolean(inherits);
    if (!isTopLevel && !inheritsTemplate && !hasAnchor && (hasExplicitSize || hasExplicitOffset)) {
      // Especially risky when parent uses top_left or when control is a panel/image/grid/label with fixed pixel size
      const controlType = def.type;
      if (controlType === 'panel' || controlType === 'image' || controlType === 'grid' || controlType === 'label') {
        issues.push({
          severity: 'warning',
          code: 'DEFAULT_ANCHOR_CENTER',
          path: jsonPath,
          message: `El control hijo "${name}" (${controlType}) define ${hasExplicitSize ? 'size' : ''}${hasExplicitSize && hasExplicitOffset ? ' y ' : ''}${hasExplicitOffset ? 'offset' : ''} sin \`anchor_from\`/\`anchor_to\`. Recuerda: en Bedrock el ancla por defecto es \`"center"\` (NO \`"top_left"\`), lo que puede centrarlo encima de otros paneles.`,
        });
      }
    }

    // Texture & keep_ratio inspection
    let pngInfo = null;
    if (typeof def.texture === 'string' && !def.texture.includes('$') && !def.texture.startsWith('#')) {
      const texRel = def.texture.replace(/\\/g, '/');
      if (detectedRpRoot) {
        const pngPath = path.join(detectedRpRoot, `${texRel}.png`);
        const sidecarPath = path.join(detectedRpRoot, `${texRel}.json`);
        const tgaPath = path.join(detectedRpRoot, `${texRel}.tga`);
        const jpgPath = path.join(detectedRpRoot, `${texRel}.jpg`);

        if (fs.existsSync(pngPath)) {
          pngInfo = inspectPng(pngPath);
          const hasSidecar = fs.existsSync(sidecarPath);
          if (!seenTextures.has(texRel)) {
            seenTextures.add(texRel);
            texturesChecked.push({
              texture: texRel,
              foundInRp: true,
              width: pngInfo.width,
              height: pngInfo.height,
              colorType: pngInfo.colorType,
              hasTransparentPixels: pngInfo.hasTransparentPixels,
              minAlpha: pngInfo.minAlpha,
              hasNinesliceSidecar: hasSidecar,
            });
          }
          if ('nineslice_size' in def && !hasSidecar) {
            issues.push({
              severity: 'warning',
              code: 'MISSING_NINESLICE_SIDECAR',
              path: jsonPath,
              message: `La textura "${texRel}.png" (${pngInfo.width}x${pngInfo.height}) usa nineslice_size en el JSON UI pero no tiene archivo sidecar "${texRel}.json".`,
            });
          }
        } else if (!fs.existsSync(tgaPath) && !fs.existsSync(jpgPath)) {
          const looksVanilla = texRel.startsWith('textures/ui/') || texRel.startsWith('textures/gui/');
          if (!looksVanilla) {
            issues.push({
              severity: 'error',
              code: 'TEXTURE_NOT_FOUND',
              path: `${jsonPath}.texture`,
              message: `Textura "${texRel}.png" no encontrada dentro del Resource Pack (${detectedRpRoot}).`,
            });
          }
        }
      }
    }

    // keep_ratio default=true trap on images with explicit size
    const isImage = def.type === 'image' || ('texture' in def && !def.type && !inheritsTemplate);
    if (isImage && hasExplicitSize) {
      const explicitlyDisabledKeepRatio = def.keep_ratio === false || def.fill === true;
      const usesTilingOrSlice = Boolean(def.tiled) || 'nineslice_size' in def;
      const sidecarExists =
        detectedRpRoot &&
        typeof def.texture === 'string' &&
        !def.texture.includes('$') &&
        fs.existsSync(path.join(detectedRpRoot, `${def.texture}.json`));

      if (!explicitlyDisabledKeepRatio && !usesTilingOrSlice && !sidecarExists) {
        const numericSize = parseNumericSize(def.size);
        let detail = '';
        if (pngInfo && pngInfo.valid && numericSize) {
          const [cw, ch] = numericSize;
          const imgRatio = pngInfo.width / pngInfo.height;
          const boxRatio = cw / ch;
          if (Math.abs(imgRatio - boxRatio) > 0.03) {
            const fitW = boxRatio > imgRatio ? ch * imgRatio : cw;
            const fitH = boxRatio > imgRatio ? ch : cw / imgRatio;
            detail = ` Tu PNG mide ${pngInfo.width}x${pngInfo.height} (ratio ${imgRatio.toFixed(3)}) y el control pide [${cw}, ${ch}] (ratio ${boxRatio.toFixed(3)}) → con keep_ratio=true se renderizará limitado a ~${fitW.toFixed(1)}x${fitH.toFixed(1)} en vez de estirarse.`;
          }
        }
        issues.push({
          severity: 'warning',
          code: 'IMAGE_KEEP_RATIO_DEFAULT',
          path: jsonPath,
          message: `Imagen "${name}" tiene \`size: ${JSON.stringify(def.size)}\` sin \`"keep_ratio": false\` ni \`"fill": true\`. En Bedrock \`keep_ratio\` vale \`true\` por defecto y bloquea el estirado a la proporción original de la textura.${detail}`,
        });
      }
    }

    // Recurse into controls[]
    if (Array.isArray(def.controls)) {
      const childCtx = {
        hasParentTopLeft: def.anchor_from === 'top_left' || def.anchor_to === 'top_left',
        depth: parentContext.depth + 1,
      };
      def.controls.forEach((childObj, idx) => {
        if (!childObj || typeof childObj !== 'object') return;
        for (const [ck, cv] of Object.entries(childObj)) {
          walkControl(ck, cv, `${jsonPath}.controls[${idx}].${ck}`, childCtx);
        }
      });
    }
  }

  for (const [rawKey, def] of Object.entries(root)) {
    if (rawKey === 'namespace') continue;
    walkControl(rawKey, def, rawKey, { hasParentTopLeft: false, depth: 0 });
  }

  return formatResult(issues, texturesChecked, {
    file: resolvedFilePath,
    namespace,
    rpRoot: detectedRpRoot,
  });
}

function formatResult(issues, texturesChecked, meta) {
  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');
  const info = issues.filter((i) => i.severity === 'info');
  return {
    valid: errors.length === 0,
    summary: {
      errors: errors.length,
      warnings: warnings.length,
      info: info.length,
      ...meta,
    },
    errors,
    warnings,
    info,
    texturesChecked,
  };
}
