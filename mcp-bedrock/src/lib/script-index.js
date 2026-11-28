import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_MODULES = ['server', 'server-ui', 'common'];

function stripFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { frontmatter: '', body: raw };
  return { frontmatter: m[1], body: raw.slice(m[0].length) };
}

function cleanDocMarkdown(text) {
  return text
    .replace(/:::\s*moniker[^\r\n]*/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function parseModuleMeta(raw, modName) {
  const manifestMatch = raw.match(/"module_name":\s*"([^"]+)"[\s\S]*?"version":\s*"([^"]+)"/);
  const availableSection = raw.match(/## Available Versions\s*([\s\S]*?)(?:\n## |\n### |$)/);
  const stableVersions = [];
  const betaVersions = [];
  if (availableSection) {
    for (const line of availableSection[1].split(/\r?\n/)) {
      const vm = line.match(/^\s*-\s*`([^`]+)`/);
      if (!vm) continue;
      if (/beta|preview|rc/i.test(vm[1])) betaVersions.push(vm[1]);
      else stableVersions.push(vm[1]);
    }
  }
  return {
    module: modName,
    packageName: manifestMatch ? manifestMatch[1] : `@minecraft/${modName}`,
    recommendedStableVersion: manifestMatch ? manifestMatch[2] : stableVersions[0] ?? null,
    stableVersions,
    betaVersions,
  };
}

function parseSymbolFile(raw, modName, fileName, relPath) {
  const { frontmatter, body } = stripFrontmatter(raw);
  const symbolName = path.basename(fileName, '.md');
  const fileExperimental =
    /monikerRange:\s*"=minecraft-bedrock-experimental"/i.test(frontmatter) ||
    /> \[!CAUTION\][\s\S]{0,200}(pre-release|beta|experimental)/i.test(body.slice(0, 600));

  const titleMatch = body.match(/^#\s+(.+?)\s*$/m);
  const heading = titleMatch ? titleMatch[1].trim() : symbolName;
  const kindMatch = heading.match(/\b(Class|Interface|Enumeration|Type Alias|Function|Namespace|Object)\b/i);
  const kind = kindMatch ? kindMatch[1] : 'Symbol';

  // Extract description between H1 and first H2
  const firstH2 = body.search(/^##\s+/m);
  const headerSlice = firstH2 === -1 ? body : body.slice(0, firstH2);
  const overview = cleanDocMarkdown(headerSlice.replace(/^#\s+.*$/m, '')).slice(0, 900);

  // Parse members under ### **memberName** while tracking ::: moniker range blocks
  const lines = body.split(/\r?\n/);
  const members = [];
  let inExperimentalBlock = false;
  let currentSection = '';
  let curMember = null;

  const flushMember = () => {
    if (!curMember) return;
    curMember.content = cleanDocMarkdown(curMember.lines.join('\n'));
    // Extract first backtick code signature
    const sigMatch = curMember.content.match(/`([^`]+)`/);
    curMember.signature = sigMatch ? sigMatch[1].replace(/\s+/g, ' ').trim() : '';
    delete curMember.lines;
    members.push(curMember);
    curMember = null;
  };

  for (const line of lines) {
    if (/^:::\s*moniker\s+range="=minecraft-bedrock-experimental"/i.test(line.trim())) {
      inExperimentalBlock = true;
      continue;
    }
    if (/^:::\s*moniker-end/i.test(line.trim())) {
      inExperimentalBlock = false;
      continue;
    }

    const h2m = line.match(/^##\s+(.+?)\s*$/);
    if (h2m) {
      flushMember();
      currentSection = h2m[1].trim();
      continue;
    }

    const h3m = line.match(/^###\s+\*{0,2}([^*`\s][^*`]*?)\*{0,2}\s*$/);
    if (h3m) {
      flushMember();
      curMember = {
        name: h3m[1].trim(),
        lowerName: h3m[1].trim().toLowerCase(),
        section: currentSection,
        experimental: fileExperimental || inExperimentalBlock,
        lines: [],
      };
      continue;
    }

    if (curMember) {
      curMember.lines.push(line);
    }
  }
  flushMember();

  return {
    module: modName,
    packageName: `@minecraft/${modName}`,
    symbol: symbolName,
    lowerSymbol: symbolName.toLowerCase(),
    heading,
    kind,
    file: relPath,
    experimental: fileExperimental,
    overview,
    lowerOverview: overview.toLowerCase(),
    members,
  };
}

function tokenize(q) {
  return q
    .toLowerCase()
    .replace(/[^a-z0-9_@/:.-]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

export class ScriptIndex {
  constructor(refDir) {
    this.refDir = refDir;
    this.modules = new Map();     // modName -> moduleMeta
    this.symbolsByMod = new Map(); // modName -> Map(lowerSymbol -> symbolObj)
    this.allSymbols = [];
    this.loaded = false;
  }

  ensureLoaded() {
    if (this.loaded) return;
    this.loaded = true;
    const baseDir = path.join(this.refDir, 'ScriptAPI', 'minecraft');
    if (!fs.existsSync(baseDir)) return;

    for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const modName = entry.name;
      const modDir = path.join(baseDir, modName);
      const symMap = new Map();
      this.symbolsByMod.set(modName, symMap);

      for (const file of fs.readdirSync(modDir, { withFileTypes: true })) {
        if (!file.isFile() || !file.name.endsWith('.md')) continue;
        const full = path.join(modDir, file.name);
        const rel = path.relative(this.refDir, full).replace(/\\/g, '/');
        const raw = fs.readFileSync(full, 'utf8');

        if (file.name.toLowerCase() === `minecraft-${modName.toLowerCase()}.md`) {
          this.modules.set(modName, parseModuleMeta(raw, modName));
          continue;
        }
        if (file.name.toLowerCase() === 'changelog.md') continue;

        const sym = parseSymbolFile(raw, modName, file.name, rel);
        symMap.set(sym.lowerSymbol, sym);
        this.allSymbols.push(sym);
      }
    }
  }

  _normalizeModuleName(mod) {
    if (!mod) return null;
    return mod.replace(/^@minecraft\//i, '').trim().toLowerCase();
  }

  getModuleVersions() {
    this.ensureLoaded();
    const out = {};
    for (const [k, v] of this.modules.entries()) {
      out[k] = v;
    }
    return out;
  }

  lookupApi({ symbol, module, include_beta = false }) {
    this.ensureLoaded();
    if (!symbol || !symbol.trim()) {
      // Return manifest version overview for default modules
      const summary = {};
      for (const mod of DEFAULT_MODULES) {
        if (this.modules.has(mod)) summary[mod] = this.modules.get(mod);
      }
      return {
        found: true,
        availableModules: [...this.modules.keys()],
        defaultModulesManifest: summary,
      };
    }

    // Parse "Class.member", "@minecraft/server:Player.getComponent", or "world" -> "World"
    let raw = symbol.trim();
    let explicitMod = this._normalizeModuleName(module);
    if (raw.startsWith('@minecraft/')) {
      const m = raw.match(/^@minecraft\/([^:.\s]+)[:.](.+)$/);
      if (m) {
        explicitMod = m[1].toLowerCase();
        raw = m[2].trim();
      }
    }

    const parts = raw.split('.');
    let classQuery = parts[0];
    let memberQuery = parts.length > 1 ? parts[parts.length - 1] : null;
    // Handle runtime aliases like "world.afterEvents.playerSpawn" or "system.beforeEvents.startup"
    if (parts.length >= 2 && parts[0].toLowerCase() === 'world' && parts[1].toLowerCase() === 'afterevents') {
      classQuery = 'WorldAfterEvents';
      memberQuery = parts[2] ?? null;
    } else if (parts.length >= 2 && parts[0].toLowerCase() === 'world' && parts[1].toLowerCase() === 'beforeevents') {
      classQuery = 'WorldBeforeEvents';
      memberQuery = parts[2] ?? null;
    } else if (parts.length >= 2 && parts[0].toLowerCase() === 'system' && parts[1].toLowerCase() === 'afterevents') {
      classQuery = 'SystemAfterEvents';
      memberQuery = parts[2] ?? null;
    } else if (parts.length >= 2 && parts[0].toLowerCase() === 'system' && parts[1].toLowerCase() === 'beforeevents') {
      classQuery = 'SystemBeforeEvents';
      memberQuery = parts[2] ?? null;
    }

    const searchModules = explicitMod ? [explicitMod] : DEFAULT_MODULES;
    const classLower = classQuery.toLowerCase();

    let foundSym = null;
    for (const mod of searchModules) {
      const hit = this.symbolsByMod.get(mod)?.get(classLower);
      if (hit) {
        foundSym = hit;
        break;
      }
    }

    // Fallback: search all modules if not found in default modules
    if (!foundSym && !explicitMod) {
      for (const symMap of this.symbolsByMod.values()) {
        const hit = symMap.get(classLower);
        if (hit) {
          foundSym = hit;
          break;
        }
      }
    }

    if (!foundSym) {
      // Provide close suggestions in allowed modules
      const suggestions = [];
      for (const mod of searchModules) {
        const map = this.symbolsByMod.get(mod);
        if (!map) continue;
        for (const sym of map.values()) {
          if (!include_beta && sym.experimental) continue;
          if (sym.lowerSymbol.includes(classLower)) {
            suggestions.push(`${sym.packageName}:${sym.symbol} (${sym.kind})`);
          }
        }
      }
      return {
        found: false,
        message: `Símbolo "${symbol}" no encontrado en ScriptAPI${explicitMod ? ` (módulo ${explicitMod})` : ''}.`,
        suggestions: suggestions.slice(0, 15),
      };
    }

    const modMeta = this.modules.get(foundSym.module);
    const stabilityWarning = foundSym.experimental
      ? '⚠️ EXPERIMENTAL/BETA: Este símbolo está marcado como `minecraft-bedrock-experimental` (requiere versión `-beta` en manifest.json y experimentos activos).'
      : null;

    // Specific member requested
    if (memberQuery) {
      const mLower = memberQuery.toLowerCase();
      const member = foundSym.members.find((m) => m.lowerName === mLower);
      if (!member) {
        const closeMembers = foundSym.members
          .filter((m) => (include_beta || !m.experimental) && m.lowerName.includes(mLower))
          .map((m) => `${m.name}${m.experimental ? ' [BETA]' : ''}`);
        return {
          found: false,
          symbol: `${foundSym.packageName}:${foundSym.symbol}`,
          message: `Miembro "${memberQuery}" no encontrado en ${foundSym.symbol}.`,
          availableMatches: closeMembers.slice(0, 20),
        };
      }

      const memberWarning = member.experimental
        ? '⚠️ EXPERIMENTAL/BETA: Este miembro solo existe en `minecraft-bedrock-experimental` (NO es API estable).'
        : null;

      return {
        found: true,
        module: foundSym.packageName,
        manifestStableVersion: modMeta?.recommendedStableVersion ?? null,
        symbol: foundSym.symbol,
        member: member.name,
        section: member.section,
        experimental: member.experimental,
        warning: memberWarning || stabilityWarning,
        signature: member.signature,
        file: foundSym.file,
        documentation: member.content.slice(0, 2200),
      };
    }

    // Class/Enum/Interface overview + compact member list
    const visibleMembers = include_beta
      ? foundSym.members
      : foundSym.members.filter((m) => !m.experimental);
    const hiddenBetaCount = foundSym.members.length - visibleMembers.length;

    const grouped = {};
    for (const m of visibleMembers) {
      const sec = m.section || 'Members';
      if (!grouped[sec]) grouped[sec] = [];
      const tag = m.experimental ? ' [BETA]' : '';
      const entry = m.signature ? `${m.name}${tag}: ${m.signature}` : `${m.name}${tag}`;
      grouped[sec].push(entry);
    }

    // If symbol is small (e.g. <= 8 members like EntityEnderInventoryComponent), include short member docs
    const detailedSmall =
      visibleMembers.length <= 8
        ? visibleMembers.map((m) => ({
            name: m.name,
            section: m.section,
            experimental: m.experimental,
            signature: m.signature,
            summary: m.content.slice(0, 400),
          }))
        : undefined;

    return {
      found: true,
      module: foundSym.packageName,
      manifestStableVersion: modMeta?.recommendedStableVersion ?? null,
      symbol: foundSym.symbol,
      kind: foundSym.kind,
      experimental: foundSym.experimental,
      warning: stabilityWarning,
      file: foundSym.file,
      overview: foundSym.overview,
      membersBySection: grouped,
      hiddenExperimentalMembersCount: hiddenBetaCount,
      details: detailedSmall,
      tip:
        visibleMembers.length > 8
          ? `Usa script_lookup_api con "${foundSym.symbol}.<miembro>" para ver parámetros y errores exactos de un método.`
          : undefined,
    };
  }

  searchDocs({ query, module, include_beta = false, limit = 8 }) {
    this.ensureLoaded();
    const qLower = (query || '').trim().toLowerCase();
    const tokens = tokenize(query || '');
    if (!qLower) return { query, results: [] };

    const explicitMod = this._normalizeModuleName(module);
    const allowedMods = new Set(explicitMod ? [explicitMod] : DEFAULT_MODULES);

    const hits = [];
    for (const sym of this.allSymbols) {
      if (!allowedMods.has(sym.module)) continue;
      if (!include_beta && sym.experimental) continue;

      let score = 0;
      if (sym.lowerSymbol === qLower) score += 200;
      else if (sym.lowerSymbol.includes(qLower)) score += 70;
      if (sym.lowerOverview.includes(qLower)) score += 25;

      const matchingMembers = [];
      for (const m of sym.members) {
        if (!include_beta && m.experimental) continue;
        let mScore = 0;
        if (m.lowerName === qLower) mScore += 90;
        else if (m.lowerName.includes(qLower)) mScore += 35;
        const mContentLower = m.content.toLowerCase();
        if (mContentLower.includes(qLower)) mScore += 15;
        for (const t of tokens) {
          if (m.lowerName.includes(t)) mScore += 12;
          if (mContentLower.includes(t)) mScore += 4;
        }
        if (mScore > 0) {
          matchingMembers.push({ mScore, name: m.name, signature: m.signature, experimental: m.experimental });
        }
      }

      for (const t of tokens) {
        if (sym.lowerSymbol.includes(t)) score += 20;
        if (sym.lowerOverview.includes(t)) score += 8;
      }

      if (matchingMembers.length > 0) {
        matchingMembers.sort((a, b) => b.mScore - a.mScore);
        score += matchingMembers[0].mScore;
      }

      if (score > 0) {
        hits.push({
          score,
          module: sym.packageName,
          symbol: sym.symbol,
          kind: sym.kind,
          experimental: sym.experimental,
          file: sym.file,
          overview: sym.overview.slice(0, 260),
          topMatchingMembers: matchingMembers.slice(0, 5).map(({ name, signature, experimental }) => ({
            name,
            signature,
            experimental,
          })),
        });
      }
    }

    hits.sort((a, b) => b.score - a.score);
    const maxHits = Math.min(Math.max(limit, 1), 15);
    return {
      query,
      modulesSearched: [...allowedMods].map((m) => `@minecraft/${m}`),
      includeBeta: include_beta,
      totalMatches: hits.length,
      results: hits.slice(0, maxHits).map(({ score, ...rest }) => rest),
    };
  }
}
