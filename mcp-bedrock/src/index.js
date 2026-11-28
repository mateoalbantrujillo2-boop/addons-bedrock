#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { UiIndex } from './lib/ui-index.js';
import { validateJsonUi } from './lib/ui-validator.js';
import { ScriptIndex } from './lib/script-index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveRefDir() {
  const candidates = [];
  if (process.env.BEDROCK_REF_DIR) {
    candidates.push(process.env.BEDROCK_REF_DIR);
  }
  candidates.push(path.resolve(__dirname, '../../Referencia'));
  candidates.push(path.resolve(process.cwd(), 'Referencia'));

  if (process.env.APPDATA) {
    candidates.push(
      path.join(process.env.APPDATA, 'Minecraft Bedrock', 'Users', 'Shared', 'games', 'com.mojang', 'Referencia')
    );
  }
  if (process.env.LOCALAPPDATA) {
    candidates.push(
      path.join(
        process.env.LOCALAPPDATA,
        'Packages',
        'Microsoft.MinecraftUWP_8wekyb3d8bbwe',
        'LocalState',
        'games',
        'com.mojang',
        'Referencia'
      )
    );
  }

  for (const dir of candidates) {
    if (dir && fs.existsSync(dir)) {
      return path.resolve(dir);
    }
  }
  return path.resolve(candidates[0] || './Referencia');
}

const REF_DIR = resolveRefDir();
const uiIndex = new UiIndex(REF_DIR);
const scriptIndex = new ScriptIndex(REF_DIR);

const server = new McpServer({
  name: 'bedrock-local-mcp',
  version: '1.0.0',
});

function asJsonText(payload) {
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

// 1. ui_search_docs
server.registerTool(
  'ui_search_docs',
  {
    title: 'Buscar documentación JSON UI',
    description:
      'Busca propiedades, valores por defecto y patrones en Referencia/json-ui/ y json-ui-documentation.md sin leer archivos enormes. Úsala SIEMPRE antes de asumir reglas de JSON UI (ej. keep_ratio, anchor_from, size, nineslice_size, modifying server_form, comparación de strings en bindings).',
    inputSchema: {
      query: z.string().min(1).describe('Propiedad o tema a buscar (ej. "keep_ratio", "anchor_from", "server_form", "preserve title", "nineslice").'),
      limit: z.number().int().min(1).max(12).optional().describe('Máximo de resultados (default: 6).'),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ query, limit }) => {
    const res = uiIndex.searchDocs(query, limit ?? 6);
    return asJsonText(res);
  }
);

// 2. ui_lookup_vanilla
server.registerTool(
  'ui_lookup_vanilla',
  {
    title: 'Consultar control JSON UI vanilla',
    description:
      'Extrae un control exacto o busca controles en Referencia/ui/ (archivos vanilla) soportando comentarios JSONC. Devuelve la definición, cadena de herencia y propiedades clave efectivas (size, offset, anchor, bindings) sin abrir ui_common.json entero.',
    inputSchema: {
      namespace: z.string().optional().describe('Namespace vanilla (ej. "horse", "common", "server_form", "chest").'),
      control: z.string().optional().describe('Nombre exacto del control (ej. "inv_panel", "root_panel" o "horse.inv_panel").'),
      query: z.string().optional().describe('Si no sabes el nombre exacto, busca por texto o binding (ej. "#is_chested", "container_title").'),
      max_chars: z.number().int().min(500).max(12000).optional().describe('Límite de caracteres del JSON devuelto (default: 3500).'),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ namespace, control, query, max_chars }) => {
    const res = uiIndex.lookupVanilla({ namespace, control, query, max_chars: max_chars ?? 3500 });
    return asJsonText(res);
  }
);

// 3. ui_validate
server.registerTool(
  'ui_validate',
  {
    title: 'Validar archivo JSON UI de Bedrock',
    description:
      'Valida un archivo o texto JSON UI de forma determinista ANTES de entregar cambios al usuario: sintaxis JSONC, bytes UTF-8 de §, referencias @namespace.control rotas, herencia por merge contra vanilla (ej. offset heredado), trampas de keep_ratio y anchor center por defecto, bindings a #ignored, sidecars 9-slice, registro en _ui_defs.json e inspección real de texturas PNG (dimensiones y alpha).',
    inputSchema: {
      file_path: z.string().optional().describe('Ruta absoluta o relativa al archivo JSON UI del Resource Pack.'),
      ui_json: z.string().optional().describe('Contenido JSONC en texto plano (si quieres validar antes de guardar).'),
      rp_root: z.string().optional().describe('Ruta raíz del Resource Pack (opcional; se auto-detecta desde file_path).'),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ file_path, ui_json, rp_root }) => {
    const res = validateJsonUi({ file_path, ui_json, rp_root }, uiIndex);
    return asJsonText(res);
  }
);

// 4. script_lookup_api
server.registerTool(
  'script_lookup_api',
  {
    title: 'Consultar clase o miembro de Script API',
    description:
      'Consulta exacta de una clase, enum o miembro en Referencia/ScriptAPI/minecraft/ (ej. "Player", "ModalFormData.dropdown", "EntityEnderInventoryComponent", "world.afterEvents.playerSpawn"). Sin símbolo devuelve las versiones estables de manifest.json. Filtra APIs beta/experimentales por defecto.',
    inputSchema: {
      symbol: z.string().optional().describe('Símbolo o Clase.miembro (ej. "ModalFormData.dropdown", "EntityRideableComponent"). Omítelo para ver versiones de manifest.'),
      module: z.string().optional().describe('Módulo opcional (ej. "server", "server-ui", "common", "server-admin"). Por defecto busca en server, server-ui y common.'),
      include_beta: z.boolean().optional().describe('Si es true incluye miembros/clases experimentales/beta (default: false).'),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ symbol, module, include_beta }) => {
    const res = scriptIndex.lookupApi({ symbol, module, include_beta: include_beta ?? false });
    return asJsonText(res);
  }
);

// 5. script_search_docs
server.registerTool(
  'script_search_docs',
  {
    title: 'Buscar en documentación Script API',
    description:
      'Búsqueda por palabras clave en Referencia/ScriptAPI/minecraft/ devolviendo solo coincidencias cortas y relevantes. Excluye server-editor y APIs beta/experimentales por defecto para no inflar el contexto.',
    inputSchema: {
      query: z.string().min(1).describe('Término a buscar (ej. "ender", "rideable", "dynamicProperty", "ActionFormData").'),
      module: z.string().optional().describe('Módulo específico (ej. "server", "server-ui"). Por defecto: server, server-ui, common.'),
      include_beta: z.boolean().optional().describe('Incluir APIs beta/experimentales (default: false).'),
      limit: z.number().int().min(1).max(15).optional().describe('Máximo de resultados (default: 8).'),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ query, module, include_beta, limit }) => {
    const res = scriptIndex.searchDocs({ query, module, include_beta: include_beta ?? false, limit: limit ?? 8 });
    return asJsonText(res);
  }
);

async function main() {
  if (!fs.existsSync(REF_DIR)) {
    console.error(`[bedrock-local-mcp] WARNING: BEDROCK_REF_DIR does not exist: ${REF_DIR}`);
  } else {
    console.error(`[bedrock-local-mcp] Starting stdio MCP server using REF_DIR=${REF_DIR}`);
  }
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('[bedrock-local-mcp] Fatal error:', err);
  process.exit(1);
});
