# Documentación Organizada de JSON UI (Minecraft Bedrock)

Versión limpia, reorganizada y sin pérdida de contenido técnico de toda la documentación de JSON UI (`Referencia/json-ui-documentation.md` + los 9 archivos de `Referencia/json-ui/`).

### Qué se limpió
- Separada en **3 carpetas lógicas**: `01-general/` (conceptos y reglas), `02-referencia/` (propiedades, bindings, colecciones, IDs y settings) y `03-tutoriales/` (guías paso a paso).
- Tablas Markdown compactadas (~100 KB de espacios muertos eliminados sin perder una sola propiedad).
- Etiquetas propietarias de la wiki (`<CodeHeader>`, `<WikiImage>`, `<FolderView>`, `:::tip`, widget HTML muerto) convertidas a Markdown estándar.
- Todos los enlaces cruzados reescritos a rutas relativas válidas entre los nuevos archivos `.md`.
- Corregido el bloque de código sin cerrar al final de `add-hud-elements.md`.

## 1. General y Fundamentos (`01-general/`)

| Archivo | Contenido | Tamaño | ~Tokens |
| --- | --- | ---: | ---: |
| [`01-general/01-estructura-y-namespaces.md`](01-general/01-estructura-y-namespaces.md) | Archivos del sistema, `_ui_defs.json`, variables globales, namespaces, pantallas, tipos de elementos y animaciones | 7.3 KB | ~1,857 |
| [`01-general/02-variables-y-operadores.md`](01-general/02-variables-y-operadores.md) | Operadores, definir/derivar variables, propiedad `variables` (`requires`) y formato de cadenas Unicode | 5.6 KB | ~1,421 |
| [`01-general/03-bindings-y-render-condicional.md`](01-general/03-bindings-y-render-condicional.md) | Cómo funcionan los bindings y renderizado condicional por variables o bindings | 15.6 KB | ~3,991 |
| [`01-general/04-modificaciones-y-buenas-practicas.md`](01-general/04-modificaciones-y-buenas-practicas.md) | Merge mínimo, sintaxis `/`, `modifications` (insert/move/swap/replace/remove), `button_mappings` y rendimiento | 24.7 KB | ~6,331 |
| [`01-general/05-conversion-de-tipos.md`](01-general/05-conversion-de-tipos.md) | Conversión entre string, number, float y boolean en expresiones JSON UI | 4.8 KB | ~1,234 |
| **Subtotal** | | **58.0 KB** | **~14,834** |

## 2. Documentación de Referencia (`02-referencia/`)

| Archivo | Contenido | Tamaño | ~Tokens |
| --- | --- | ---: | ---: |
| [`02-referencia/01-elementos-y-layout.md`](02-referencia/01-elementos-y-layout.md) | Element Types (+ legacy), Control, Layout, Anchors (`anchor_from`/`anchor_to`), Stack Panel, Grid, Collection y Screen | 16.1 KB | ~4,114 |
| [`02-referencia/02-texto-sprites-y-render.md`](02-referencia/02-texto-sprites-y-render.md) | Text, Sprite, Custom Render (renderers y propiedades), Animations y TTS | 12.4 KB | ~3,181 |
| [`02-referencia/03-controles-interactivos-y-sonido.md`](02-referencia/03-controles-interactivos-y-sonido.md) | Input, Button Mapping, Focus, Button, Toggle (+ hardcoded), Dropdown, Text Edit, Slider, Scroll View, Selection Wheel, Sound y legacy | 14.1 KB | ~3,614 |
| [`02-referencia/04-bindings-y-property-bag.md`](02-referencia/04-bindings-y-property-bag.md) | Data Binding (+ array object), Property Bag y catálogo completo de `#binding_names` hardcoded por pantalla | 16.4 KB | ~4,195 |
| [`02-referencia/05-colecciones-y-aux-items.md`](02-referencia/05-colecciones-y-aux-items.md) | Catálogo completo de `collection_name` hardcoded por pantalla y cálculo de `#item_id_aux` | 7.6 KB | ~1,941 |
| [`02-referencia/06-variables-globales-ids-y-settings.md`](02-referencia/06-variables-globales-ids-y-settings.md) | Variables globales (`$...`), enlaces hardcoded, Hardcoded Button IDs por pantalla y controles de Settings | 20.6 KB | ~5,265 |
| **Subtotal** | | **87.2 KB** | **~22,310** |

## 3. Tutoriales Prácticos (`03-tutoriales/`)

| Archivo | Contenido | Tamaño | ~Tokens |
| --- | --- | ---: | ---: |
| [`03-tutoriales/01-modificar-formularios-servidor.md`](03-tutoriales/01-modificar-formularios-servidor.md) | Personalizar `ActionFormData` y `ModalFormData` en `ui/server_form.json` filtrando por `#title_text` | 14.5 KB | ~3,701 |
| [`03-tutoriales/02-botones-y-toggles.md`](03-tutoriales/02-botones-y-toggles.md) | Crear botones y toggles básicos y avanzados | 5.2 KB | ~1,326 |
| [`03-tutoriales/03-agregar-elementos-hud.md`](03-tutoriales/03-agregar-elementos-hud.md) | Agregar elementos y paneles al HUD con `modifications` | 3.1 KB | ~791 |
| [`03-tutoriales/04-generacion-dinamica.md`](03-tutoriales/04-generacion-dinamica.md) | Factories (`control_name` / `control_ids`) y Grids dinámicos | 11.7 KB | ~2,995 |
| [`03-tutoriales/05-preservar-titulos.md`](03-tutoriales/05-preservar-titulos.md) | Componente reutilizable para preservar `#title_text` al usar prefijos | 4.9 KB | ~1,241 |
| [`03-tutoriales/06-animaciones-aseprite.md`](03-tutoriales/06-animaciones-aseprite.md) | Exportar e integrar animaciones sprite con Aseprite / LibreSprite | 2.4 KB | ~625 |
| **Subtotal** | | **41.7 KB** | **~10,679** |

**Total (17 archivos de documentación):** **186.9 KB (~47,823 tokens)**.
