# Referencia: Tipos de Elementos, Control y Layout

> Todos los tipos de elementos JSON UI y las propiedades de `Control`, `Layout`, `Anchor`, `Stack Panel`, `Grid`, `Collection` y `Screen`.

## UI Elements
### Element Types

| Name | Description | Allowed Properties |
| --- | --- | --- |
| panel | A container, like `<div>` in HTML | [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| stack_panel | Similar to `panel` but stacks its children depending on `orientation` property value | [Stack Panel](#stack-panel) <br> [Collection](#collection) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| collection_panel | Similar to `stack_panel`, but does not have the `orientation` property | [Collection](#collection) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| grid | Grid of elements | [Grid](#grid) <br> [Collection](#collection) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| label | Text element | [Text](02-texto-sprites-y-render.md#text) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| image | Sprite element. Draws a texture. | [Sprite](02-texto-sprites-y-render.md#sprite) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| input_panel | A `panel` that accepts input | [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| button | A button and it can have 4 states (default, hover, pressed and locked) | [Button](03-controles-interactivos-y-sonido.md#button) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| toggle | A toggle and it has 2 states (checked or unchecked). Each state has a hover and locked variant | [Toggle](03-controles-interactivos-y-sonido.md#toggle) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| dropdown | A toggle for dropdown purposes | [Dropdown](03-controles-interactivos-y-sonido.md#dropdown) <br> [Toggle](03-controles-interactivos-y-sonido.md#toggle) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| slider | Range input element | [Slider](03-controles-interactivos-y-sonido.md#slider) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| slider_box | The slider button that you use to change the slider value | [Slider Box](03-controles-interactivos-y-sonido.md#slider-box) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| edit_box | Text field element. By default it's single-lined | [Text Edit](03-controles-interactivos-y-sonido.md#text-edit) <br> [Button](03-controles-interactivos-y-sonido.md#button) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| scroll_view | Creates a scrolling panel element | [Scroll View](03-controles-interactivos-y-sonido.md#scroll-view) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| scrollbar_track | The scrollbar track | [Input](03-controles-interactivos-y-sonido.md#input) <br> [Control](#control) <br> [Layout](#layout) |
| scrollbar_box | The scrollbar "thumb"/button. The draggable scrolling handle. By default is oriented vertically | [Input](03-controles-interactivos-y-sonido.md#input) <br> [Control](#control) <br> [Layout](#layout) |
| factory | A element generator | [Control](#control) <br> [Layout](#layout) |
| screen | Screen element | [Screen](#screen) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| custom | Special renderer element that is created in the code because it's too complex for JSON UI | [Custom Render](02-texto-sprites-y-render.md#custom-render) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| selection_wheel |  | [Selection Wheel](03-controles-interactivos-y-sonido.md#selection-wheel) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |

#### Legacy Element Types (No longer work)

| Name | Description | Allowed Properties |
| --- | --- | --- |
| tab | The way tabs were made before the addition of toggles | [Tab](03-controles-interactivos-y-sonido.md#tab-legacy) <br> [Button](03-controles-interactivos-y-sonido.md#button) <br> [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Sound](03-controles-interactivos-y-sonido.md#sound) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| carousel_label |  | [Carousel Text](03-controles-interactivos-y-sonido.md#carousel-text-legacy) <br> [Text](02-texto-sprites-y-render.md#text) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| grid_item | A `panel` but specifically to be an item/child of a grid | [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |
| scrollbar |  | [Input](03-controles-interactivos-y-sonido.md#input) <br> [Focus](03-controles-interactivos-y-sonido.md#focus) <br> [Control](#control) <br> [Layout](#layout) <br> [Data Binding](04-bindings-y-property-bag.md#data-binding) |

## Control

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| visible | boolean | `true` | If the UI element should be visible |
| enabled | boolean | `true` | If true and if the UI element or any of its children have the locked state then they will be in the locked |
| layer | int | `0` | Z-Index/Layer (like z-index in CSS) is relative to the parent element. Higher values render above, while negative values render below the parent element. |
| alpha | float | `1.0` | Alpha/transparency of the element. It will only affect the UI element. Its children will be unaffected. If you want the alpha to apply for both the parent and children also use `propagate_alpha` |
| propagate_alpha | boolean | `false` | If `alpha` should not only apply to the parent if possible but also all its children |
| clips_children | boolean | `false` | Cuts off visually and interactively everything beyond the boundaries of the UI element |
| allow_clipping | boolean | `true` | If `clips_children` works in the UI element. Otherwise, it won't have any effect |
| clip_offset | Vector [x, y] | `[0, 0]` | Offset from the start of the clipping |
| clip_state_change_event | string |  |  |
| enable_scissor_test | boolean |  | [https://www.khronos.org/opengl/wiki/Scissor_Test](https://www.khronos.org/opengl/wiki/Scissor_Test) |
| property_bag | object |  | [Property bag](04-bindings-y-property-bag.md#property-bag) contains properties/variables that are more related with the data than the actually structure and look of the UI element |
| selected | boolean |  | If the text box is selected by default |
| use_child_anchors | boolean | `false` | Use the `anchor_from` and`anchor_to` of the child of the UI element |
| controls | array |  | For adding children to the element |
| anims | string[] |  | Array of the animation names |
| disable_anim_fast_forward | boolean |  |  |
| animation_reset_name | string |  |  |
| ignored | boolean | `false` | If the UI element should be ignored |
| variables | array or object |  | A bunch of conditions that change the variables values |
| modifications | array |  | Allows to modify the UI files of resource packs below (vanilla being the most bottom one) |
| grid_position | Vector [row, column] |  | Position that the control will take inside the grid. This also allows to modify specific grid items of a hardcoded grid |
| collection_index | int |  | Index that the control takes in the collection |

### Legacy (no longer works)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| z_order | int | 0 | First version of the `layer` property |
| scroll_report | string[] |  | Array of the name of the controls to notify when content inside of the scroll panel changes |
| alignment | enum |  | Possible values: <br> `top_left` <br> `top_middle` <br> `top_right` <br> `left_middle` <br> `center` <br> `right_middle` <br> `bottom_left` <br> `bottom_middle` <br> `bottom_right` |

## Layout

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| size | Vector [width, height] | `["default", "default"]` | Size of the UI element. <br> Possible values: <br> `"default"` (Default value which is `"100%"`) <br> `0` (Number of pixels) <br> `"0px"` (Number of pixels. It's the same as 0 but it's put inside a string with px at the end. It's used when you want to sum or subtract a percentage based value with a specific number of pixels. (e.g. `"75% + 12px"`)) <br> `"0%"` (Percentage of relative to the parent element) <br> `"0%c"` (Percentage of the total width/height of the element children) <br> `"0%cm"` (Percentage of the width/height of the biggest visible child of that element) <br> `"0%sm"` (Percentage of the width/height of the sibling element) <br> `"0%y"` (Percentage of the element height) <br> `"0%x"` (Percentage of the element width) <br> `"fill"` (Expands to the remaining width/height of the parent element) |
| max_size | Vector [width, height] | `["default", "default"]` | Maximum size of the UI element can have |
| min_size | Vector [width, height] | `["default", "default"]` | Minimum size of the UI element can have |
| offset | Vector [x, y] | `[0, 0]` | Position of the UI element relative to the parent UI element. It's TopLeft based meaning the coordinates [0, 0] start at the top left of the screen. <br> `10`- pixels <br> `"10px"` - pixels <br> `"50%"` - Width/height of the parent element <br> `"50%x"` - Width of the element <br> `"50%y"` - Height of the element |
| anchor_from | enum | `center` | Anchor point in the parent element. <br> Possible values: <br> `top_left` <br> `top_middle` <br> `top_right` <br> `left_middle` <br> `center` <br> `right_middle` <br> `bottom_left` <br> `bottom_middle` <br> `bottom_right` |
| anchor_to | enum | `center` | Anchor point in the element. <br> Possible values: <br> `top_left` <br> `top_middle` <br> `top_right` <br> `left_middle` <br> `center` <br> `right_middle` <br> `bottom_left` <br> `bottom_middle` <br> `bottom_right` |
| inherit_max_sibling_width | boolean | `false` | Use the maximum width of the sibling element |
| inherit_max_sibling_height | boolean | `false` | Use the maximum height of the sibling element |
| use_anchored_offset | boolean |  |  |
| contained | boolean |  |  |
| draggable | enum |  | Makes the element draggable through cursor. The element should be able to accept input in order to be draggable (`input_panel`, `button`, etc.) and must have the required button mappings. <br> Possible values: `vertical`, `horizontal` and `both` |
| follows_cursor | boolean | `false` | Follows the cursor |

## Anchor Properties

Anchors allows the elements to align to a certain point where position, size, scale, animations, etc will take as the point for transformation.
In JSON UI, there's two properties `anchor_from` and `anchor_to` that together achieve this.

Most people use them by giving them the same value:

**Archivo:** `RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "top_left",
        "anchor_to": "top_left"
    }
}
```

> *(Diagrama de referencia: Anchors with the same value)*

However, what happens when they have different values? Let's look at what happens when `anchor_from: center` and `anchor_to: top_left`. It's the best example to demonstrate what's really happening.

**Archivo:** `RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "center",
        "anchor_to": "top_left"
    }
}
```

> *(Diagrama de referencia: Anchor from center to top left)*

The top left point of the element is in the center point of the parent element.

Another example:

> *(Diagrama de referencia: Anchor from center to right middle and anchor from top middle to top left)*

The blue box top left point is in the top middle point of the parent element. As for the black box, the right middle point is in the center of the parent.

Basically `anchor_to` is the anchor point in the element that will be attached to the `anchor_from` in the parent element.

## Stack Panel

| Property Name | Type | Default Value | Description |
| --- | :--: | :---: | --- |
| orientation | enum | `vertical` | Direction the elements stack inside `stack_panel`. <br> Possible values: <br> `vertical` <br> `horizontal` |

## Grid

| Property Name | Type | Default Value | Description |
| --- | :---: | --- | --- |
| grid_dimensions | Vector [columns, rows] |  | Number of columns and rows the grid has |
| maximum_grid_items | int |  | Maximum number of items the grid will generate |
| grid_dimension_binding | string |  | Binding name for grid dimensions |
| grid_rescaling_type | enum |  | Grid rescaling orientation. <br> Possible values: <br> `vertical` <br> `horizontal` <br> `none` |
| grid_fill_direction | enum |  | Possible values: <br> `vertical` <br> `horizontal` <br> `none` |
| grid_item_template | string |  | An element capable of handling collections <br> (e.g. `"common.container_item"`, `"container_items"`, `"inventory_items"` and etc.) |
| precached_grid_item_count | int |  |  |

## Collection

| Property Name | Type | Description |
| --- | :---: | --- |
| collection_name | string | Name of the collection to be used |

## Screen

| Property Name | Type | Description |
| --- | :---: | --- |
| render_only_when_topmost | boolean | Only render the screen if it's the most top screen in the screen stack |
| screen_not_flushable | boolean |  |
| always_accepts_input | boolean |  |
| render_game_behind | boolean | Doesn't prevent screen below of being able to receive input from the user |
| absorbs_input | boolean |  |
| is_showing_menu | boolean |  |
| is_modal | boolean | It's a screen modal |
| should_steal_mouse | boolean | Captures the cursor and hides it |
| low_frequency_rendering | boolean | Uses less memory to render the screen |
| screen_draws_last | boolean | It's the last screen to be drawn/rendered |
| vr_mode | boolean |  |
| force_render_below | boolean | Renders bottom screens below current screen in the screen stack |
| send_telemetry | boolean |  |
| close_on_player_hurt | boolean | Close the screen is the player takes damage |
| cache_screen | boolean |  |
| load_screen_immediately | boolean |  |
| gamepad_cursor | boolean |  |
| gamepad_cursor_deflection_mode | boolean |  |
| should_be_skipped_during_automation | boolean |  |
