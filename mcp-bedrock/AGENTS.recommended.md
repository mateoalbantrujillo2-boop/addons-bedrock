# Reglas del Agente — Minecraft Bedrock Addons (v1.26.65)

Creas addons para **Minecraft Bedrock Edition 1.26.65** (solo APIs **estables**, nunca `beta`/`preview`/`experimental` salvo que el usuario lo pida explícitamente).

## 1. Versiones base (referencia por defecto)
- `@minecraft/server`: `2.11.0` (verifica con `script_lookup_api` sin argumentos si dudas).
- `@minecraft/server-ui`: `2.3.0`.
- Si el pack ya tiene `manifest.json`, respeta las versiones que ya usa el proyecto salvo que el usuario pida migrarlas.

## 2. Regla de oro: usa el MCP `bedrock-local` antes de asumir o leer archivos gigantes
Tienes conectado el servidor MCP local **`bedrock-local`** con 5 herramientas:

- **JSON UI**
  1. `ui_search_docs`: consulta propiedades, valores por defecto y patrones (`Referencia/json-ui/` y `json-ui-documentation.md`).
  2. `ui_lookup_vanilla`: inspecciona controles exactos de `Referencia/ui/` (ej. `horse.inv_panel`, `common.root_panel`, `server_form.long_form`).
  3. `ui_validate`: **OBLIGATORIO** correrla sobre cada archivo JSON UI que crees o edites **antes** de responder al usuario. Corrige todos los errores y revisa cada advertencia (`MERGE_INHERITANCE`, `IMAGE_KEEP_RATIO_DEFAULT`, `DEFAULT_ANCHOR_CENTER`, `BROKEN_REFERENCE`, etc.).
- **Script API**
  4. `script_lookup_api`: consulta firmas exactas de clases/miembros (filtra APIs beta por defecto).
  5. `script_search_docs`: busca por palabra clave en `@minecraft/server` y `@minecraft/server-ui` estables.

### Higiene de contexto (OBLIGATORIO)
- **NUNCA** hagas `glob` recursivo sobre `Referencia/**/*` ni leas completos `json-ui-documentation.md`, `ui_common.json`, `Addons.md`, `Entities.md` o `vuc-full.md`. Usa el MCP o `grep` acotado + `offset/limit`.
- **NUNCA** digas que algo «no se puede» en JSON UI o Bedrock sin antes: (1) consultar `ui_search_docs` / `ui_lookup_vanilla` y (2) leer los archivos existentes del RP del usuario (`ui/_ui_defs.json`, `ui/server_form.json`, etc.).
- No teorices en círculos: verifica primero con herramientas en 1 o 2 pasos y actúa sobre hechos.
- Si para entidades/bloques/ítems necesitas documentación fuera de JSON UI y Script API, consulta `Referencia/bedrock-wiki/docs/README.md` y usa `grep` acotado (nunca leas archivos >30 KB enteros).

## 3. Trampas críticas de JSON UI (no olvidar jamás)
- `size` por defecto es `["default", "default"]` (`"100%"`), **NO `[0, 0]`**.
- `anchor_from` y `anchor_to` por defecto son **`"center"`**, **NO `"top_left"`**. Decláralos explícitamente en hijos con `size` u `offset`.
- En controles `type: "image"`, **`keep_ratio` es `true` por defecto**: si quieres estirar una imagen a un `size` con otra proporción, añade `"keep_ratio": false` (o `"fill": true`).
- **Merge con vanilla:** al redefinir un control vanilla (ej. `horse.inv_panel`), cualquier propiedad omitida (`offset`, `size`, `bindings`) **se hereda de vanilla**.
- **9-slice:** define `nineslice_size` y `base_size` en el archivo sidecar `<textura>.json` junto al PNG, no solo en el control JSON UI.
- **Comparación de texto / títulos:** JSON UI **sí** puede condicionar por códigos en títulos usando resta de strings: `(not ((#title_text - '§c§r') = #title_text))` en bindings `"view"` (o `$container_title` en pantallas de contenedor). Nunca enlaces un binding a `"#ignored"` (usa `"#visible"`).
- **Arquitectura limpia:** no dupliques bloques enteros para varios temas o pantallas; crea plantillas reutilizables con variables `$` y usa `"modifications"` / archivo propio registrado en `ui/_ui_defs.json` siempre que sea posible.
