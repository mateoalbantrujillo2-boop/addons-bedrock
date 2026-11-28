import fs from 'node:fs';
import path from 'node:path';
import { parseJsonc } from './jsonc.js';

function walkFiles(dir, extFilter, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, extFilter, out);
    } else if (entry.isFile() && (!extFilter || entry.name.toLowerCase().endsWith(extFilter))) {
      out.push(full);
    }
  }
  return out;
}

export function splitControlKey(rawKey) {
  const atIdx = rawKey.indexOf('@');
  if (atIdx === -1) {
    return { name: rawKey, inherits: null };
  }
  return {
    name: rawKey.slice(0, atIdx),
    inherits: rawKey.slice(atIdx + 1),
  };
}

function normalizeTokens(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9_#$@./:-]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

function stripMarkdownPipes(cell) {
  return cell
    .replace(/<br\s*\/?>/gi, ' | ')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export class UiIndex {
  constructor(refDir) {
    this.refDir = refDir;
    this.vanillaNamespaces = new Map(); // ns -> Map(controlName -> entry)
    this.vanillaFiles = new Set();      // normalized relative paths like "ui/horse_screen.json"
    this.vanillaParseErrors = [];
    this.docChunks = [];                // { id, kind, source, title, property?, text, lowerText, lowerTitle }
    this.propertyMap = new Map();       // lower property name -> array of property entries
    this.loaded = false;
  }

  ensureLoaded() {
    if (this.loaded) return;
    this.loaded = true;
    this._loadVanillaUi();
    this._loadJsonUiDocs();
  }

  _loadVanillaUi() {
    const uiDir = path.join(this.refDir, 'ui');
    if (!fs.existsSync(uiDir)) return;

    const files = walkFiles(uiDir, '.json');
    for (const fullPath of files) {
      const rel = path.relative(this.refDir, fullPath).replace(/\\/g, '/');
      this.vanillaFiles.add(rel.toLowerCase());

      const base = path.basename(fullPath).toLowerCase();
      if (base === '_ui_defs.json' || base === '_global_variables.json') continue;

      const raw = fs.readFileSync(fullPath, 'utf8');
      const parsed = parseJsonc(raw);
      if (!parsed.ok || !parsed.data || typeof parsed.data !== 'object') {
        this.vanillaParseErrors.push({ file: rel, error: parsed.error, line: parsed.line });
        continue;
      }

      const data = parsed.data;
      const ns = typeof data.namespace === 'string' ? data.namespace : path.basename(fullPath, '.json');
      if (!this.vanillaNamespaces.has(ns)) {
        this.vanillaNamespaces.set(ns, new Map());
      }
      const nsMap = this.vanillaNamespaces.get(ns);

      for (const [rawKey, value] of Object.entries(data)) {
        if (rawKey === 'namespace') continue;
        if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
        const { name, inherits } = splitControlKey(rawKey);
        if (!name) continue;
        nsMap.set(name, {
          namespace: ns,
          name,
          rawKey,
          inherits,
          file: rel,
          def: value,
        });
      }
    }
  }

  _loadJsonUiDocs() {
    // 1. Tutorials / patterns in Referencia/json-ui/*.md
    const tutDir = path.join(this.refDir, 'json-ui');
    if (fs.existsSync(tutDir)) {
      const mdFiles = walkFiles(tutDir, '.md');
      for (const fullPath of mdFiles) {
        const rel = path.relative(this.refDir, fullPath).replace(/\\/g, '/');
        const raw = fs.readFileSync(fullPath, 'utf8');
        const priority =
          rel.includes('best-practices') ||
          rel.includes('modifying-server-forms') ||
          rel.includes('preserve-title-texts')
            ? 1.4
            : 1.1;
        this._chunkMarkdown(raw, rel, 'tutorial', priority);
      }
    }

    // 2. Reference manual Referencia/json-ui-documentation.md
    const docFile = path.join(this.refDir, 'json-ui-documentation.md');
    if (fs.existsSync(docFile)) {
      const raw = fs.readFileSync(docFile, 'utf8');
      this._indexReferenceDoc(raw, 'json-ui-documentation.md');
    }
  }

  _chunkMarkdown(raw, source, kind, priority = 1.0) {
    const lines = raw.split(/\r?\n/);
    let h1 = path.basename(source, '.md');
    let currentTitle = h1;
    let buf = [];

    const flush = () => {
      const body = buf.join('\n').trim();
      if (!body) return;
      this.docChunks.push({
        kind,
        source,
        title: currentTitle,
        priority,
        text: body,
        lowerTitle: currentTitle.toLowerCase(),
        lowerText: body.toLowerCase(),
      });
    };

    for (const line of lines) {
      const m = line.match(/^(#{1,3})\s+(.+?)\s*$/);
      if (m) {
        flush();
        buf = [];
        const level = m[1].length;
        const heading = m[2].replace(/`/g, '').trim();
        if (level === 1) {
          h1 = heading;
          currentTitle = heading;
        } else {
          currentTitle = `${h1} > ${heading}`;
        }
      } else {
        buf.push(line);
      }
    }
    flush();
  }

  _indexReferenceDoc(raw, source) {
    const lines = raw.split(/\r?\n/);
    let h2 = 'Reference';
    let h3 = '';
    let buf = [];

    const flushProse = () => {
      const body = buf.join('\n').trim();
      if (!body) return;
      const title = h3 ? `${h2} > ${h3}` : h2;
      this.docChunks.push({
        kind: 'reference',
        source,
        title,
        priority: 1.0,
        text: body,
        lowerTitle: title.toLowerCase(),
        lowerText: body.toLowerCase(),
      });
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const hm = line.match(/^(#{2,3})\s+(.+?)\s*$/);
      if (hm) {
        flushProse();
        buf = [];
        if (hm[1].length === 2) {
          h2 = hm[2].trim();
          h3 = '';
        } else {
          h3 = hm[2].trim();
        }
        continue;
      }

      // Parse markdown property table rows: | prop | type | default | description |
      if (line.startsWith('|')) {
        const cols = line
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
        const isSeparator = cols.every((c) => /^:?-{2,}:?$/.test(c));
        const isHeader =
          cols.length >= 3 &&
          /property\s*name|type|default/i.test(cols[0] + ' ' + cols[1]);
        if (!isSeparator && !isHeader && cols.length >= 4) {
          const propName = stripMarkdownPipes(cols[0]);
          const propType = stripMarkdownPipes(cols[1]);
          const defaultVal = stripMarkdownPipes(cols[2]) || '(sin valor por defecto declarado)';
          const desc = stripMarkdownPipes(cols.slice(3).join(' | '));
          if (propName && /^[a-z0-9_$#-]+$/i.test(propName)) {
            const section = h3 ? `${h2} > ${h3}` : h2;
            const entry = {
              kind: 'property',
              source,
              title: `Propiedad \`${propName}\` (${section})`,
              property: propName,
              propType,
              defaultVal,
              description: desc,
              priority: 1.5,
              text: `Propiedad: ${propName}\nSección: ${section}\nTipo: ${propType}\nDefault: ${defaultVal}\nDescripción: ${desc}`,
            };
            entry.lowerTitle = entry.title.toLowerCase();
            entry.lowerText = entry.text.toLowerCase();
            this.docChunks.push(entry);

            const key = propName.toLowerCase();
            if (!this.propertyMap.has(key)) this.propertyMap.set(key, []);
            this.propertyMap.get(key).push(entry);
            continue;
          }
        }
      }

      buf.push(line);
    }
    flushProse();
  }

  getVanillaControl(namespace, controlName) {
    this.ensureLoaded();
    return this.vanillaNamespaces.get(namespace)?.get(controlName) ?? null;
  }

  hasVanillaNamespace(namespace) {
    this.ensureLoaded();
    return this.vanillaNamespaces.has(namespace);
  }

  isVanillaUiFile(relPath) {
    this.ensureLoaded();
    return this.vanillaFiles.has(relPath.replace(/\\/g, '/').toLowerCase());
  }

  resolveVanillaInheritanceChain(namespace, controlName, maxDepth = 5) {
    this.ensureLoaded();
    const chain = [];
    const seen = new Set();
    let curNs = namespace;
    let curName = controlName;

    for (let depth = 0; depth < maxDepth; depth++) {
      const id = `${curNs}.${curName}`;
      if (seen.has(id)) break;
      seen.add(id);

      const entry = this.getVanillaControl(curNs, curName);
      if (!entry) break;
      chain.push(entry);

      if (!entry.inherits) break;
      const dotIdx = entry.inherits.indexOf('.');
      if (dotIdx === -1) {
        curName = entry.inherits;
      } else {
        curNs = entry.inherits.slice(0, dotIdx);
        curName = entry.inherits.slice(dotIdx + 1);
      }
    }
    return chain;
  }

  lookupVanilla({ namespace, control, query, max_chars = 3500 }) {
    this.ensureLoaded();

    // Direct lookup if control is given
    if (control) {
      let targetNs = namespace;
      let targetCtrl = control;
      if (!targetNs && control.includes('.')) {
        const idx = control.indexOf('.');
        targetNs = control.slice(0, idx);
        targetCtrl = control.slice(idx + 1);
      }

      // If namespace omitted, search across all namespaces for exact control name
      let matches = [];
      if (targetNs) {
        const found = this.getVanillaControl(targetNs, targetCtrl);
        if (found) matches.push(found);
      } else {
        for (const nsMap of this.vanillaNamespaces.values()) {
          const found = nsMap.get(targetCtrl);
          if (found) matches.push(found);
        }
      }

      if (matches.length === 0) {
        // Suggest close matches
        const suggestions = [];
        const needle = targetCtrl.toLowerCase();
        for (const [ns, nsMap] of this.vanillaNamespaces.entries()) {
          if (targetNs && ns !== targetNs) continue;
          for (const entry of nsMap.values()) {
            if (entry.name.toLowerCase().includes(needle)) {
              suggestions.push(`${ns}.${entry.name} (${entry.file})`);
            }
          }
        }
        return {
          found: false,
          message: `Control "${targetNs ? `${targetNs}.` : ''}${targetCtrl}" no encontrado en Referencia/ui/.`,
          suggestions: suggestions.slice(0, 15),
        };
      }

      const primary = matches[0];
      const chain = this.resolveVanillaInheritanceChain(primary.namespace, primary.name, 4);
      const mergedLayout = {};
      for (let i = chain.length - 1; i >= 0; i--) {
        const d = chain[i].def;
        for (const prop of ['type', 'size', 'offset', 'anchor_from', 'anchor_to', 'layer', 'visible', 'ignored', 'keep_ratio', 'fill', 'bindings']) {
          if (prop in d) mergedLayout[prop] = { value: d[prop], from: `${chain[i].namespace}.${chain[i].name}` };
        }
      }

      let serialized = JSON.stringify({ [primary.rawKey]: primary.def }, null, 2);
      let truncated = false;
      if (serialized.length > max_chars) {
        serialized = serialized.slice(0, max_chars) + '\n... [truncado; pide un sub-control específico si necesitas más]';
        truncated = true;
      }

      return {
        found: true,
        namespace: primary.namespace,
        control: primary.name,
        rawKey: primary.rawKey,
        file: primary.file,
        inherits: primary.inherits,
        inheritanceChain: chain.map((c) => `${c.namespace}.${c.name} (${c.file})`),
        effectiveKeyProperties: mergedLayout,
        otherNamespacesWithSameName: matches.slice(1).map((m) => `${m.namespace}.${m.name} (${m.file})`),
        truncated,
        definition: serialized,
      };
    }

    // Search mode across vanilla controls (by name or inside definition JSON)
    if (query) {
      const qLower = query.toLowerCase();
      const tokens = normalizeTokens(query);
      const hits = [];
      for (const [ns, nsMap] of this.vanillaNamespaces.entries()) {
        if (namespace && ns !== namespace) continue;
        for (const entry of nsMap.values()) {
          const nameLower = entry.name.toLowerCase();
          const rawStr = JSON.stringify(entry.def).toLowerCase();
          let score = 0;
          if (nameLower === qLower) score += 100;
          else if (nameLower.includes(qLower)) score += 45;
          if (rawStr.includes(qLower)) score += 25;
          for (const tok of tokens) {
            if (nameLower.includes(tok)) score += 12;
            if (rawStr.includes(tok)) score += 6;
          }
          if (score > 0) {
            hits.push({
              score,
              id: `${ns}.${entry.name}`,
              rawKey: entry.rawKey,
              file: entry.file,
              type: entry.def.type ?? null,
              size: entry.def.size ?? null,
              offset: entry.def.offset ?? null,
              anchor_from: entry.def.anchor_from ?? null,
              anchor_to: entry.def.anchor_to ?? null,
            });
          }
        }
      }
      hits.sort((a, b) => b.score - a.score);
      return {
        found: hits.length > 0,
        totalMatches: hits.length,
        matches: hits.slice(0, 15).map(({ score, ...rest }) => rest),
      };
    }

    // List namespaces summary
    const namespaces = [...this.vanillaNamespaces.entries()]
      .map(([ns, m]) => ({ namespace: ns, controls: m.size }))
      .sort((a, b) => b.controls - a.controls);
    return {
      found: true,
      totalNamespaces: namespaces.length,
      totalVanillaFiles: this.vanillaFiles.size,
      topNamespaces: namespaces.slice(0, 30),
    };
  }

  searchDocs(query, limit = 6) {
    this.ensureLoaded();
    const qLower = query.trim().toLowerCase();
    const tokens = normalizeTokens(query);
    if (!qLower) return { query, results: [] };

    const scored = [];
    for (const chunk of this.docChunks) {
      let score = 0;
      if (chunk.property && chunk.property.toLowerCase() === qLower) {
        score += 200;
      } else if (chunk.property && chunk.property.toLowerCase().includes(qLower)) {
        score += 80;
      }

      if (chunk.lowerTitle.includes(qLower)) score += 50;
      if (chunk.lowerText.includes(qLower)) score += 30;

      let matchedTokens = 0;
      for (const tok of tokens) {
        let hit = false;
        if (chunk.lowerTitle.includes(tok)) {
          score += 18;
          hit = true;
        }
        if (chunk.lowerText.includes(tok)) {
          score += 8;
          hit = true;
        }
        if (hit) matchedTokens++;
      }

      if (tokens.length > 1 && matchedTokens === tokens.length) {
        score += 25;
      }

      if (score > 0) {
        scored.push({ score: score * chunk.priority, chunk });
      }
    }

    scored.sort((a, b) => b.score - a.score);

    const results = scored.slice(0, Math.min(Math.max(limit, 1), 12)).map(({ chunk }) => {
      let excerpt = chunk.text;
      if (excerpt.length > 1400) {
        // Center excerpt around the first matching occurrence
        const idx = chunk.lowerText.indexOf(qLower !== '' ? qLower : tokens[0] ?? '');
        if (idx > 300) {
          const start = Math.max(0, idx - 250);
          excerpt = '...\n' + excerpt.slice(start, start + 1400) + '\n...';
        } else {
          excerpt = excerpt.slice(0, 1400) + '\n...';
        }
      }
      return {
        kind: chunk.kind,
        source: chunk.source,
        title: chunk.title,
        excerpt,
      };
    });

    return {
      query,
      totalMatches: scored.length,
      results,
    };
  }
}
