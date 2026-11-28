# mcp-bedrock-local (JSON UI + Script API)

Servidor **MCP local** por `stdio` en Node.js puro (cero compilación C++, 100% offline) diseñado para que **OpenCode + GLM 5.3 Flash** trabajen con addons de **Minecraft Bedrock** sin inflar el contexto ni inventar propiedades.

## Herramientas que expone (5 en total)

1. **`ui_search_docs`** — Busca propiedades, defaults y tutoriales en `Referencia/json-ui/` y `Referencia/json-ui-documentation.md` devolviendo solo los fragmentos exactos.
2. **`ui_lookup_vanilla`** — Extrae controles exactos de `Referencia/ui/` (soportando comentarios `//` de JSONC), cadena de herencia y propiedades clave efectivas (`offset`, `size`, `anchor`, `bindings`).
3. **`ui_validate`** — Valida archivos o texto JSON UI de forma determinista:
   - Sintaxis JSONC con línea y columna exacta + chequeo UTF-8 de `§` (detecta mojibake `Â§`).
   - Referencias `@namespace.control` rotas (con sugerencias si el control está en el namespace actual).
   - **Herencia por merge con vanilla:** avisa si redefines un control vanilla (ej. `horse.inv_panel`) y omites `offset`/`size`/`bindings`, indicando el valor exacto que heredas.
   - **Trampas clásicas:** `keep_ratio` por defecto `true` en imágenes (con cálculo real contra las dimensiones del PNG), hijos sin `anchor_from`/`anchor_to` (default `center`), `nineslice_size` sin `.json` sidecar, bindings a `#ignored`, propiedades inventadas en `stack_panel`, registro faltante en `_ui_defs.json` y verificación real de canal alfa en PNGs.
4. **`script_lookup_api`** — Consulta clases, miembros y versiones estables de `manifest.json` en `Referencia/ScriptAPI/minecraft/`, filtrando y marcando APIs `beta`/`experimental`.
5. **`script_search_docs`** — Búsqueda rápida en `@minecraft/server`, `@minecraft/server-ui` y `@minecraft/common` (excluye `server-editor` y APIs beta por defecto).

---

## Instalación en Windows (1 minuto)

Requisitos: **Node.js 18+** (ya comprobado en tu PC).

```powershell
cd C:\RUTA\A\addons-bedrock\mcp-bedrock
npm install
```

### Probar que funciona con tu `Referencia\`

```powershell
$env:BEDROCK_REF_DIR="C:\Users\mateo\AppData\Roaming\Minecraft Bedrock\Users\Shared\games\com.mojang\Referencia"
npm test
```

Si salen los **8 `PASS`**, el servidor está leyendo tu `Referencia\` y hablando el protocolo MCP correctamente.

---

## Conectar con OpenCode

### Opción A — Por comando CLI (la más fácil)

```powershell
opencode mcp add bedrock-local --global `
  --env BEDROCK_REF_DIR="C:\Users\mateo\AppData\Roaming\Minecraft Bedrock\Users\Shared\games\com.mojang\Referencia" `
  -- node "C:\RUTA\A\addons-bedrock\mcp-bedrock\src\index.js"
```

Verifica la conexión:

```powershell
opencode mcp list
```

Debería aparecer `bedrock-local` como conectado (también puedes verlo dentro de OpenCode con `/mcps`).

### Opción B — Editando `opencode.json` / `opencode.jsonc` manualmente

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "bedrock-local": {
      "type": "local",
      "command": [
        "node",
        "C:\\RUTA\\A\\addons-bedrock\\mcp-bedrock\\src\\index.js"
      ],
      "environment": {
        "BEDROCK_REF_DIR": "C:\\Users\\mateo\\AppData\\Roaming\\Minecraft Bedrock\\Users\\Shared\\games\\com.mojang\\Referencia"
      }
    }
  }
}
```

*(Nota: si tu versión de OpenCode usa el bloque `"mcp": { "servers": { ... } }`, el comando `opencode mcp add` de la Opción A escribe automáticamente el formato exacto de tu versión).*

---

## Actualizar tu `AGENTS.md`

Copia el contenido de `mcp-bedrock/AGENTS.recommended.md` a tu `C:\Users\mateo\AppData\Roaming\Minecraft Bedrock\Users\Shared\games\com.mojang\AGENTS.md` para obligar a `GLM 5.3 Flash` a consultar el MCP antes de teorizar y a ejecutar `ui_validate` antes de entregarte cambios.
