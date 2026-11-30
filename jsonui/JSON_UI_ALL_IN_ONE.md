# Minecraft Bedrock JSON UI — Complete Documentation (All-in-One)

Single-file, non-legacy reference combining the complete JSON UI Documentation (Reference), General Guides, and Tutorials in a clean, table-free Markdown format.

## Contents

- **Part 1: JSON UI Documentation (Reference)** — Element Types, all 23 active Properties categories (including TTS and HardCoded Toggles), Anchor Properties, Variables Property, Property Bag, Animations, Global Variables, Hardcoded Hyperlinks / Button IDs / Collection Names / Binding Names, Settings (Sliders, Toggles, Text Boxes), and Item ID Aux.
- **Part 2: General Guides** — Structure & UI Defs, Elements & Animations, Variables & Operators, Bindings, Conditional Rendering, String Formatting, Button Mappings, Modifications, Best Practices (Compatibility & Performance), and Type Conversion.
- **Part 3: Tutorials** — Adding HUD Elements, Aseprite Animations, Buttons and Toggles, Dynamic Content Generation, Modifying Server Forms, and Preserving Title Texts.

---

## Part 1: JSON UI Documentation (Reference)

### Element Types

#### panel

**Definition:** A container, like `<div>` in HTML.

**Documentation:**
- Control
- TTS
- Layout
- Data Binding

#### stack_panel

**Definition:** Similar to `panel`, but stacks its children depending on the `orientation` property value.

**Documentation:**
- Stack Panel
- Collection
- Control
- TTS
- Layout
- Data Binding

#### collection_panel

**Definition:** Similar to `stack_panel`, but does not have the `orientation` property.

**Documentation:**
- Collection
- Control
- TTS
- Layout
- Data Binding

#### grid

**Definition:** A grid of elements.

**Documentation:**
- Grid
- Collection
- Control
- TTS
- Layout
- Data Binding

#### label

**Definition:** A text element.

**Documentation:**
- Text
- Control
- TTS
- Layout
- Data Binding

#### image

**Definition:** A sprite element that draws a texture.

**Documentation:**
- Sprite
- Control
- TTS
- Layout
- Data Binding

#### input_panel

**Definition:** A `panel` that accepts input.

**Documentation:**
- Input
- Focus
- Sound
- Control
- TTS
- Layout
- Data Binding

#### button

**Definition:** A button with four states: default, hover, pressed, and locked.

**Documentation:**
- Button
- Input
- Focus
- Sound
- Control
- TTS
- Layout
- Data Binding

#### toggle

**Definition:** A toggle with two states (checked or unchecked). Each state has a hover and locked variant.

**Documentation:**
- Toggle
- HardCoded Toggles
- Input
- Focus
- Sound
- Control
- TTS
- Layout
- Data Binding

#### dropdown

**Definition:** A toggle for dropdown purposes.

**Documentation:**
- Dropdown
- Toggle
- HardCoded Toggles
- Input
- Focus
- Sound
- Control
- TTS
- Layout
- Data Binding

#### slider

**Definition:** A range input element.

**Documentation:**
- Slider
- Input
- Focus
- Sound
- Control
- TTS
- Layout
- Data Binding

#### slider_box

**Definition:** The slider button used to change the slider value.

**Documentation:**
- Slider Box
- Input
- Control
- TTS
- Layout
- Data Binding

#### edit_box

**Definition:** A text field element. By default, it is single-lined.

**Documentation:**
- Text Edit
- Button
- Input
- Focus
- Control
- TTS
- Layout
- Data Binding

#### scroll_view

**Definition:** Creates a scrolling panel element.

**Documentation:**
- Scroll View
- Input
- Control
- TTS
- Layout
- Data Binding

#### scrollbar_track

**Definition:** The scrollbar track.

**Documentation:**
- Input
- Control
- TTS
- Layout

#### scrollbar_box

**Definition:** The scrollbar "thumb" or button; the draggable scrolling handle. By default, it is oriented vertically.

**Documentation:**
- Input
- Control
- TTS
- Layout

#### factory

**Definition:** An element generator.

**Documentation:**
- Control
- TTS
- Layout

#### screen

**Definition:** A screen element.

**Documentation:**
- Screen
- Control
- TTS
- Layout
- Data Binding

#### custom

**Definition:** A special renderer element created in code because it is too complex for JSON UI.

**Documentation:**
- Custom Render
- Control
- TTS
- Layout
- Data Binding

#### selection_wheel

**Definition:** An element for displaying a selection wheel.

**Documentation:**
- Selection Wheel
- Input
- Focus
- Sound
- Control
- TTS
- Layout
- Data Binding

### Control

#### visible

**Type:** `boolean`

**Default Value:** `true`

**Description:** If the UI element should be visible.

#### enabled

**Type:** `boolean`

**Default Value:** `true`

**Description:** If true and if the UI element or any of its children have the locked state then they will be in the locked.

#### layer

**Type:** `int`

**Default Value:** `0`

**Description:** Z-Index/Layer (like z-index in CSS) is relative to the parent element. Higher values render above, while negative values render below the parent element.

#### alpha

**Type:** `float`

**Default Value:** `1.0`

**Description:** Alpha/transparency of the element. It will only affect the UI element. Its children will be unaffected. If you want the alpha to apply for both the parent and children also use `propagate_alpha`.

#### propagate_alpha

**Type:** `boolean`

**Default Value:** `false`

**Description:** If `alpha` should not only apply to the parent if possible but also all its children.

#### clips_children

**Type:** `boolean`

**Default Value:** `false`

**Description:** Cuts off visually and interactively everything beyond the boundaries of the UI element.

#### allow_clipping

**Type:** `boolean`

**Default Value:** `true`

**Description:** If `clips_children` works in the UI element. Otherwise, it won't have any effect.

#### clip_offset

**Type:** `Vector [x, y]`

**Default Value:** `[0, 0]`

**Description:** Offset from the start of the clipping.

#### clip_state_change_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### enable_scissor_test

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** [https://www.khronos.org/opengl/wiki/Scissor_Test](https://www.khronos.org/opengl/wiki/Scissor_Test)

#### property_bag

**Type:** `object`

**Default Value:** Not specified.

**Description:** Property Bag contains properties/variables that are more related with the data than the actual structure and look of the UI element.

#### selected

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the text box is selected by default.

#### use_child_anchors

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the `anchor_from` and `anchor_to` of the child of the UI element. See Layout and Anchor Properties.

#### controls

**Type:** `array`

**Default Value:** Not specified.

**Description:** For adding children to the element.

#### anims

**Type:** `string[]`

**Default Value:** Not specified.

**Description:** Array of the animation names. See Animations.

#### disable_anim_fast_forward

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### animation_reset_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### ignored

**Type:** `boolean`

**Default Value:** `false`

**Description:** If the UI element should be ignored.

#### variables

**Type:** `array or object`

**Default Value:** Not specified.

**Description:** A bunch of conditions that change the variable values. See Variables Property and Global Variables.

#### modifications

**Type:** `array`

**Default Value:** Not specified.

**Description:** Allows to modify the UI files of resource packs below (vanilla being the most bottom one).

#### grid_position

**Type:** `Vector [row, column]`

**Default Value:** Not specified.

**Description:** Position that the control will take inside the grid. This also allows to modify specific grid items of a hardcoded grid.

#### collection_index

**Type:** `int`

**Default Value:** Not specified.

**Description:** Index that the control takes in the collection.

### Layout

#### size

**Type:** `Vector [width, height]`

**Default Value:** `["default", "default"]`

**Description:** Size of the UI element. Possible values:
- `"default"`: Defaults to `"100%"`.
- `0`: Number of pixels.
- `"0px"`: Number of pixels; useful for adding or subtracting a fixed pixel value from a percentage (for example, `"75% + 12px"`).
- `"0%"`: Percentage relative to the parent element.
- `"0%c"`: Percentage of the total width or height of the element's children.
- `"0%cm"`: Percentage of the width or height of the biggest visible child.
- `"0%sm"`: Percentage of the width or height of a sibling element.
- `"0%y"`: Percentage of the element height.
- `"0%x"`: Percentage of the element width.
- `"fill"`: Expands to the remaining width or height of the parent element.

#### max_size

**Type:** `Vector [width, height]`

**Default Value:** `["default", "default"]`

**Description:** Maximum size the UI element can have.

#### min_size

**Type:** `Vector [width, height]`

**Default Value:** `["default", "default"]`

**Description:** Minimum size the UI element can have.

#### offset

**Type:** `Vector [x, y]`

**Default Value:** `[0, 0]`

**Description:** Position of the UI element relative to the parent UI element. It is top-left based, meaning coordinates `[0, 0]` start at the top left of the screen.
- `10` or `"10px"`: Pixels.
- `"50%"`: Width or height of the parent element.
- `"50%x"`: Width of the element.
- `"50%y"`: Height of the element.

#### anchor_from

**Type:** `enum`

**Default Value:** `center`

**Description:** Anchor point in the parent element. Possible values: `top_left`, `top_middle`, `top_right`, `left_middle`, `center`, `right_middle`, `bottom_left`, `bottom_middle`, `bottom_right`. See Anchor Properties.

#### anchor_to

**Type:** `enum`

**Default Value:** `center`

**Description:** Anchor point in the element. Possible values: `top_left`, `top_middle`, `top_right`, `left_middle`, `center`, `right_middle`, `bottom_left`, `bottom_middle`, `bottom_right`. See Anchor Properties.

#### inherit_max_sibling_width

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the maximum width of the sibling element.

#### inherit_max_sibling_height

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the maximum height of the sibling element.

#### use_anchored_offset

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### contained

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### draggable

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Makes the element draggable through the cursor. The element must accept input (such as `input_panel` or `button`) and have the required button mappings. Possible values: `vertical`, `horizontal`, `both`.

#### follows_cursor

**Type:** `boolean`

**Default Value:** `false`

**Description:** Follows the cursor.

### Data Binding

#### bindings

**Type:** Vector of binding objects.

**Default Value:** Not specified.

**Description:** Bind and work with hardcoded values in the element.

##### Binding Object

###### ignored

**Type:** `boolean`

**Default Value:** `false`

**Description:** If the binding should be ignored.

###### binding_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `global`, `view`, `collection`, `collection_details`, `none`.

###### binding_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Stores the value of the data binding name or condition. See Hardcoded Binding Names.

###### binding_name_override

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the UI element property that will apply the stored value in `binding_name`.

###### binding_collection_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the collection of items to be used. See Hardcoded Collection Names.

###### binding_collection_prefix

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

###### binding_condition

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Condition for the data binding to happen. Possible values: `always`, `always_when_visible`, `visible`, `once`, `none`, `visibility_changed`.

###### source_control_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the UI element to observe for its property values.

###### source_property_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Stores the value of the property of the UI element referred to by `source_control_name`.

###### target_property_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** The UI element property that the stored value in `source_property_name` will be applied to.

###### resolve_sibling_scope

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If `true`, only allows selecting a sibling element in the same control and blocks control names outside the sibling scope for `source_control_name`. If both a sibling and parent have the same name, the parent takes priority even when this is `true`.

### Stack Panel

#### orientation

**Type:** `enum`

**Default Value:** `vertical`

**Description:** Direction the elements stack inside `stack_panel`. Possible values: `vertical`, `horizontal`.

### Grid

#### grid_dimensions

**Type:** `Vector [columns, rows]`

**Default Value:** Not specified.

**Description:** Number of columns and rows the grid has.

#### maximum_grid_items

**Type:** `int`

**Default Value:** Not specified.

**Description:** Maximum number of items the grid will generate.

#### grid_dimension_binding

**Type:** `string`

**Default Value:** Not specified.

**Description:** Binding name for grid dimensions.

#### grid_rescaling_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Grid rescaling orientation. Possible values: `vertical`, `horizontal`, `none`.

#### grid_fill_direction

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `vertical`, `horizontal`, `none`.

#### grid_item_template

**Type:** `string`

**Default Value:** Not specified.

**Description:** An element capable of handling collections (for example, `"common.container_item"`, `"container_items"`, or `"inventory_items"`).

#### precached_grid_item_count

**Type:** `int`

**Default Value:** Not specified.

**Description:** Not provided.

### Text

#### text

**Type:** `string`

**Default Value:** Not specified.

**Description:** Text content.

#### color

**Type:** `Vector [r, g, b]`

**Default Value:** `[1.0, 1.0, 1.0]`

**Description:** Text color. RGB values range from 0.0 to 1.0.

#### locked_color

**Type:** `Vector [r, g, b]`

**Default Value:** Not specified.

**Description:** Text color when a parent has `enabled: false`.

#### shadow

**Type:** `boolean`

**Default Value:** `false`

**Description:** Text shadow.

#### hide_hyphen

**Type:** `boolean`

**Default Value:** `false`

**Description:** Hide hyphens caused by word breaking.

#### notify_on_ellipses

**Type:** `string[]`

**Default Value:** Not specified.

**Description:** Array of names of the controls to notify when text gets or loses ellipses.

##### Example: Using `notify_on_ellipses`

Mostly used with hardcoded texts.

**File:** `RP/ui/example_file.json`

```json
{
  "label": {
    "type": "label",
    "notify_on_ellipses": [
      "my_button"
    ]
  },

  "my_button": {
    "type": "button",
    "bindings": [
      {
        "binding_type": "view",
        "source_property_name": "#using_ellipses",
        "target_property_name": "#visible"
      }
    ]
  }
}
```

#### enable_profanity_filter

**Type:** `boolean`

**Default Value:** `false`

**Description:** If "bad" words should be censored.

#### locked_alpha

**Type:** `float`

**Default Value:** Not specified.

**Description:** Alpha/transparency of the label when a parent has `enabled: false`.

#### font_size

**Type:** `enum`

**Default Value:** `normal`

**Description:** Size of the text. Possible values: `small`, `normal`, `large`, `extra_large`.

#### font_scale_factor

**Type:** `float`

**Default Value:** `1.0`

**Description:** Scale of the text.

#### localize

**Type:** `boolean`

**Default Value:** `false`

**Description:** If `text` should be able to be translated.

#### line_padding

**Type:** `number`

**Default Value:** Not specified.

**Description:** Space between lines.

#### font_type

**Type:** `enum`

**Default Value:** `default`

**Description:** Font of the text. Possible values: `default`, `rune`, `unicode`, `smooth`, `MinecraftTen`, or any other custom font.

#### backup_font_type

**Type:** `enum`

**Default Value:** `default`

**Description:** Font used if `font_type` does not work.

#### text_alignment

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Text alignment direction. If it is not defined, alignment adjusts automatically based on `anchor_from` and `anchor_to`. See Anchor Properties.

### Sprite

#### texture

**Type:** `string`

**Default Value:** Not specified.

**Description:** Image path starting from the pack root (for example, `"textures/ui/White"`).

#### allow_debug_missing_texture

**Type:** `boolean`

**Default Value:** `true`

**Description:** Display `missing_texture` if the texture is not found.

#### uv

**Type:** `Vector [u, v]`

**Default Value:** Not specified.

**Description:** Start position of the texture mapping.

#### uv_size

**Type:** `Vector [width, height]`

**Default Value:** Not specified.

**Description:** Size of the texture mapping.

#### texture_file_system

**Type:** `string`

**Default Value:** `InUserPackage`

**Description:** Source to get the texture. Possible values: `InUserPackage`, `InAppPackage`, `RawPath`, `RawPersistent`, `InSettingsDir`, `InExternalDir`, `InServerPackage`, `InDataDir`, `InUserDir`, `InWorldDir`, `StoreCache`. Usage is unknown.

#### nineslice_size

**Type:** `int or Vector [x0, y0, x1, y1]`

**Default Value:** Not specified.

**Description:** 9-slice divides a texture into 9 pieces. When resized, the corners stay in place and the rest stretches.

#### tiled

**Type:** `boolean or enum`

**Default Value:** Not specified.

**Description:** If the texture tiles when the UI element is bigger than the texture. Possible values: `true`, `false`, `x`, `y`.

#### tiled_scale

**Type:** `Vector [sX, sY]`

**Default Value:** `false`

**Description:** Scale of the tile textures.

#### clip_direction

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Start point position for `clip_ratio`. If `down`, the image begins to appear from the bottom. Possible values: `left`, `right`, `up`, `down`, `center`.

#### clip_ratio

**Type:** `float`

**Default Value:** Not specified.

**Description:** How much to clip, from 0.0 to 1.0.

#### clip_pixelperfect

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the clip should try to be as pixel-accurate as possible.

#### keep_ratio

**Type:** `boolean`

**Default Value:** `true`

**Description:** Keep the ratio when resizing the image.

#### bilinear

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the bilinear function when resizing the image.

#### fill

**Type:** `boolean`

**Default Value:** `false`

**Description:** Stretch the image to the size.

#### $fit_to_width

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### zip_folder

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### grayscale

**Type:** `boolean`

**Default Value:** `false`

**Description:** Render the image in black and white.

#### force_texture_reload

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Reload the image when the texture path changes.

#### base_size

**Type:** `Vector [width, height]`

**Default Value:** Not specified.

**Description:** Not provided.

To use clipping, bind a `#*_ratio` binding name to the `#clip-ratio` property with binding condition `"always"`. Progress arrow and fuel images in the furnace UI work this way.

### Input

#### button_mappings

**Type:** Vector of mapping objects.

**Default Value:** Not specified.

**Description:** Button mappings used to map an input action to an action to execute.

##### Button Mapping Object

###### ignored

**Type:** `boolean`

**Default Value:** `false`

**Description:** If the mapping should be ignored.

###### from_button_id

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action that fires the event. See Hardcoded Button IDs.

###### to_button_id

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action to execute when the event is fired. See Hardcoded Button IDs.

###### mapping_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `global`, `pressed`, `double_pressed`, `focused`.

###### scope

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `view`, `controller`.

###### input_mode_condition

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `not_gaze`, `not_gamepad`, `gamepad_and_not_gaze`.

###### ignore_input_scope

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

###### consume_event

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

###### handle_select

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

###### handle_deselect

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

###### button_up_right_of_first_refusal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### modal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### inline_modal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### always_listen_to_input

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### always_handle_pointer

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### always_handle_controller_direction

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### hover_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### prevent_touch_input

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### consume_event

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### consume_hover_events

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** When set to `false`, it prevents the element from being hovered.

#### gesture_tracking_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

### Focus

#### default_focus_precedence

**Type:** `int`

**Default Value:** Not specified.

**Description:** Precedence over the other inputs on screen for being selected once the screen is opened.

#### focus_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the arrow keys or controller can focus the element.

#### focus_wrap_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### focus_magnet_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### focus_identifier

**Type:** `string`

**Default Value:** Not specified.

**Description:** Focus identifier for this element.

#### focus_change_down

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_down`. To prevent focus from escaping from the bottom, use `FOCUS_OVERRIDE_STOP`.

#### focus_change_up

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_up`. To prevent focus from escaping from the top, use `FOCUS_OVERRIDE_STOP`.

#### focus_change_left

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_left`. To prevent focus from escaping from the left, use `FOCUS_OVERRIDE_STOP`.

#### focus_change_right

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_right`. To prevent focus from escaping from the right, use `FOCUS_OVERRIDE_STOP`.

#### focus_mapping

**Type:** `array`

**Default Value:** Not specified.

**Description:** Not provided.

#### focus_container

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### use_last_focus

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### focus_navigation_mode_left

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

#### focus_navigation_mode_right

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

#### focus_navigation_mode_down

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

#### focus_navigation_mode_up

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

#### focus_container_custom_left

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the left direction. See [Focus Container Custom Object](#focus-container-custom-object).

#### focus_container_custom_right

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the right direction. See [Focus Container Custom Object](#focus-container-custom-object).

#### focus_container_custom_down

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the down direction. See [Focus Container Custom Object](#focus-container-custom-object).

#### focus_container_custom_up

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the up direction. See [Focus Container Custom Object](#focus-container-custom-object).

##### Focus Container Custom Object

###### other_focus_container_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the UI control that receives focus when using `button.menu_left`, `button.menu_right`, `button.menu_up`, or `button.menu_down`.

###### focus_id_inside

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable child control of `other_focus_container_name` that receives focus.

##### Example: Using `focus_container_custom_up`

**File:** `RP/ui/example_file.json`

```json
{
  "other_panel": {
    "type": "panel",
    "focus_container": true,
    "controls": []
  },
  "input_panel": {
    "type": "input_panel",
    "focus_container_custom_up": [
      {
        "other_focus_container_name": "other_panel" // name of the object that will receive focus when the focus of this container ends on `button.menu_up`
      }
    ]
  }
}
```

### Button

#### default_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that is displayed only in the default state.

#### hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that is displayed only in the hover state.

#### pressed_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that is displayed only in the pressed state.

#### locked_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that is displayed only in the locked state.

### Toggle

#### radio_toggle_group

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### toggle_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier for the toggle group it belongs to. It can be a custom one.

#### toggle_default_state

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### toggle_group_forced_index

**Type:** `int`

**Default Value:** Not specified.

**Description:** Index of the toggle in its group.

#### toggle_group_default_selected

**Type:** `int`

**Default Value:** Not specified.

**Description:** Index of the default toggle in its group.

#### reset_on_focus_lost

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### toggle_on_hover

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### toggle_on_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### toggle_off_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### enable_directional_toggling

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### toggle_grid_collection_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the collection the toggle belongs to.

#### checked_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the checked state.

#### unchecked_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the unchecked state.

#### checked_hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the checked hover state.

#### unchecked_hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the unchecked hover state.

#### checked_locked_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the checked locked state.

#### unchecked_locked_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the unchecked locked state.

#### checked_locked_hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the checked locked hover state.

#### unchecked_locked_hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed only in the unchecked locked hover state.

### HardCoded Toggles

In some screens, navigation tab groups have mapped default selected tabs, such as settings or inventory.

```json
$search_index - $construction_index
$survival_layout_index - $construction_index
$recipe_book_layout_index - $equipment_index
$creative_layout_index - $items_index
```

There are also required toggles in settings and inventory. Even though you do not get a warning without a dev build and assert diagnostics enabled, they exist and are controlled internally by `_ScreenView::_passViewCommand::<lambda_6d65fd272578d43f1becb6eada4ff32c>::()::<lambda_2ab071547c9a470558c54e4d3cddb5f2>::operator()`. When you completely modify these screens, you may hit this assertion.

For example:

- In settings, the `accessibility` toggle is required.
- In inventory, the `construction`, `equipment`, `items`, and `nature` tabs are required.

### Dropdown

#### dropdown_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier for the dropdown.

#### dropdown_content_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the root content panel.

#### dropdown_area

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the inside content.

### Sound

#### sound_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the sound defined in the `RP/sounds/sound_definitions.json` file that plays when the pressed event is fired.

#### sound_volume

**Type:** `float`

**Default Value:** Not specified.

**Description:** Volume of the sound.

#### sound_pitch

**Type:** `float`

**Default Value:** Not specified.

**Description:** Pitch of the sound.

#### sounds

**Type:** Vector of sound objects.

**Default Value:** Not specified.

**Description:** Array of the sounds to play when the pressed event is fired.

##### Sound Object

###### sound_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the sound defined in the `RP/sounds/sound_definitions.json` file that plays when the pressed event is fired.

###### sound_volume

**Type:** `float`

**Default Value:** Not specified.

**Description:** Volume of the sound.

###### sound_pitch

**Type:** `float`

**Default Value:** Not specified.

**Description:** Pitch of the sound.

###### min_seconds_between_plays

**Type:** `float`

**Default Value:** Not specified.

**Description:** Seconds to wait before the sound can be played again.

### Collection

#### collection_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the collection to be used. See Hardcoded Collection Names.

### Text Edit

#### text_box_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier for the text box.

#### text_edit_box_grid_collection_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the collection the `edit_box` belongs to.

#### constrain_to_rect

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### enabled_newline

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Allows multiline text.

#### text_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Type of characters the user is allowed to type in the text field. Possible values: `ExtendedASCII`, `IdentifierChars`, `NumberChars`.

#### max_length

**Type:** `int`

**Default Value:** Not specified.

**Description:** Maximum number of characters allowed in the text field.

#### text_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control used to display the text.

#### place_holder_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control used to display the placeholder text.

#### can_be_deselected

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### always_listening

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### virtual_keyboard_buffer_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

### Slider

#### slider_track_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for the slider track.

#### slider_small_decrease_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for decreasing the slider.

#### slider_small_increase_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for increasing the slider.

#### slider_steps

**Type:** `int`

**Default Value:** Not specified.

**Description:** How many steps (or values) the slider has.

#### slider_direction

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Orientation of the slider movement. Possible values: `vertical`, `horizontal`.

#### slider_timeout

**Type:** `number`

**Default Value:** Not specified.

**Description:** Not provided.

#### slider_collection_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the collection the slider belongs to.

#### slider_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier for the slider.

#### slider_select_on_hover

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Focus the slider when it is hovered.

#### slider_selected_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for when the slider is selected.

#### slider_deselected_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for when the slider is deselected.

#### slider_box_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the slider thumb.

#### background_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the slider background.

#### background_hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the slider background on hover.

#### progress_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the slider background overlay for slider progress.

#### progress_hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control that behaves as the slider background overlay for slider progress on hover.

### Slider Box

#### default_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed in the default state.

#### hover_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed in the hover state.

#### locked_control

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child control displayed in the locked state.

### Scroll View

#### scrollbar_track_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for the track button.

#### scrollbar_touch_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action for touch input.

#### scroll_speed

**Type:** `number`

**Default Value:** Not specified.

**Description:** Scrolling speed.

#### gesture_control_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### always_handle_scrolling

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### touch_mode

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### scrollbar_box

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child UI element or nested UI element that behaves as the scrollbar thumb.

#### scrollbar_track

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child UI element or nested UI element that behaves as the scrollbar track.

#### scroll_view_port

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child UI element that behaves as the view port.

#### scroll_content

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child UI element that behaves as the content root parent.

#### scroll_box_and_track_panel

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the child UI element that contains the scrolling and track controls.

#### jump_to_bottom_on_update

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Jump to the bottom when the scrolling panel has an update, for example when more children are added.

### Custom Render

#### renderer

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Renderer to use. Possible values:
- `hover_text_renderer`
- `3d_structure_renderer`
- `splash_text_renderer`
- `ui_holo_cursor`
- `trial_time_renderer`
- `panorama_renderer`
- `actor_portrait_renderer`
- `banner_pattern_renderer`
- `live_player_renderer`
- `web_view_renderer`
- `hunger_renderer`
- `bubbles_renderer`
- `mob_effects_renderer`
- `cursor_renderer`
- `progress_indicator_renderer`
- `camera_renderer`
- `horse_jump_renderer`
- `armor_renderer`
- `horse_heart_renderer`
- `heart_renderer`
- `hotbar_cooldown_renderer`
- `hotbar_renderer`
- `hud_player_renderer`
- `live_horse_renderer`
- `holographic_postrenderer`
- `enchanting_book_renderer`
- `debug_screen_renderer`
- `gradient_renderer`
- `paper_doll_renderer`
- `name_tag_renderer`
- `flying_item_renderer`
- `inventory_item_renderer`
- `credits_renderer`
- `vignette_renderer`
- `progress_bar_renderer`
- `debug_overlay_renderer`
- `background_renderer`
- `bohr_model_renderer`
- `equipment_preview_renderer`

##### Renderer Descriptions

###### flying_item_renderer

**Description:** The flying item when moving an item from one slot to another.

###### inventory_item_renderer

**Description:** Renders an item icon. It only works in in-game screens.

###### credits_renderer

**Description:** The credits and end poem.

###### vignette_renderer

**Description:** A vignette.

###### name_tag_renderer

**Description:** Displays a name above a player or an animal when a name tag is used on it.

###### paper_doll_renderer

**Description:** A skin model.

###### debug_screen_renderer

**Description:** Debug text shown in beta/preview versions.

###### enchanting_book_renderer

**Description:** The enchantment table book. It opens when there is an item to enchant.

###### gradient_renderer

**Description:** Draws a gradient.

###### live_horse_renderer

**Description:** The horse, donkey, llama, or similar model.

###### live_player_renderer

**Description:** The player model.

###### hud_player_renderer

**Description:** The player model that imitates what the player is doing.

###### hotbar_renderer

**Description:** Gets the hotbar slot image for each slot.

###### hotbar_cooldown_renderer

**Description:** Draws the item cooldown.

###### heart_renderer

**Description:** Draws the player's health.

###### horse_heart_renderer

**Description:** Draws the horse, donkey, or similar animal's health.

###### armor_renderer

**Description:** Draws the player's armor.

###### horse_jump_renderer

**Description:** Draws the horse jumping progress bar.

###### hunger_renderer

**Description:** Draws the player's hunger.

###### bubbles_renderer

**Description:** Draws the respiration bubbles.

###### mob_effects_renderer

**Description:** Draws the effects applied to the player.

###### cursor_renderer

**Description:** Draws the crosshair in the center of the screen.

###### equipment_preview_renderer

**Description:** Draws an armor stand.

###### progress_indicator_renderer

**Description:** Draws the touch circle on mobile controls.

###### camera_renderer

**Description:** Used for the camera item.

###### web_view_renderer

**Description:** Shows a website view.

###### banner_pattern_renderer

**Description:** Renders a banner.

###### actor_portrait_renderer

**Description:** Draws an actor portrait.

###### trial_time_renderer

**Description:** In the trial version, renders the time left to use the world.

###### progress_bar_renderer

**Description:** Draws a progress bar. It has more than one type.

###### 3d_structure_renderer

**Description:** Renders the structure block structure.

###### splash_text_renderer

**Description:** Gets and renders a random splash text from the `splashes.json` file.

###### hover_text_renderer

**Description:** Draws a tooltip.

###### ui_holo_cursor

**Description:** Not provided.

###### panorama_renderer

**Description:** Renders the panorama of worlds in the store, not the panoramas behind menus.

##### Renderer-Specific Properties

###### gradient_direction

**Type:** `enum`

**Renderer:** `gradient_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `vertical`, `horizontal`.

###### color1

**Type:** `Vector [r, g, b, a]`

**Renderer:** `gradient_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### color2

**Type:** `Vector [r, g, b, a]`

**Renderer:** `gradient_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### text_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `name_tag_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### background_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `name_tag_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### primary_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `progress_bar_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### secondary_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `progress_bar_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### camera_tilt_degrees

**Type:** `number`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### starting_rotation

**Type:** `number`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### use_selected_skin

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### use_uuid

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### use_skin_gui_scale

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### use_player_paperdoll

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### rotation

**Type:** `enum`

**Renderer:** `paper_doll_renderer` and `panorama_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `auto`, `gesture_x`, `custom_y`.

###### end_event

**Type:** `string`

**Renderer:** `credits_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

###### item_id_aux

**Type:** `number`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Item ID aux of the equipment to display. See Item ID Aux.

###### item_custom_color

**Type:** `number`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Dyed leather armor colors ID.

###### armor_trim_material

**Type:** `enum`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `amethyst`, `copper`, `diamond`, `emerald`, `gold`, `iron`, `lapis`, `netherite`, `quartz`, `redstone`, `resin`.

###### armor_trim_pattern

**Type:** `enum`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `coast`, `dune`, `eye`, `host`, `raiser`, `rib`, `sentry`, `shaper`, `silence`, `snout`, `spire`, `tide`, `vex`, `ward`, `wayfinder`, `wild`, `bolt`, `flow`.

### Screen

#### render_only_when_topmost

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Only render the screen if it is the topmost screen in the screen stack.

#### screen_not_flushable

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### always_accepts_input

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### render_game_behind

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Does not prevent the screen below from receiving input from the user.

#### absorbs_input

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### is_showing_menu

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### is_modal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** The screen is modal.

#### should_steal_mouse

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Captures the cursor and hides it.

#### low_frequency_rendering

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Uses less memory to render the screen.

#### screen_draws_last

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** The screen is the last to be drawn/rendered.

#### vr_mode

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### force_render_below

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Renders bottom screens below the current screen in the screen stack.

#### send_telemetry

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### close_on_player_hurt

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Close the screen if the player takes damage.

#### cache_screen

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### load_screen_immediately

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### gamepad_cursor

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### gamepad_cursor_deflection_mode

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### should_be_skipped_during_automation

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

### Selection Wheel

#### inner_radius

**Type:** `number`

**Default Value:** Not specified.

**Description:** Not provided.

#### outer_radius

**Type:** `number`

**Default Value:** Not specified.

**Description:** Not provided.

#### state_controls

**Type:** `string[]`

**Default Value:** Not specified.

**Description:** Not provided.

#### slice_count

**Type:** `integer`

**Default Value:** Not specified.

**Description:** Not provided.

#### button_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### iterate_left_button_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### iterate_right_button_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### initial_button_slice

**Type:** `integer`

**Default Value:** Not specified.

**Description:** Not provided.

### TTS

#### tts_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_control_header

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_section_header

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_control_type_order_priority

**Type:** `integer`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_index_priority

**Type:** `integer`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_toggle_on

**Type:** `string`

**Default Value:** Not specified.

**Description:** Used by the `toggle` element type. See Toggle.

#### tts_toggle_off

**Type:** `string`

**Default Value:** Not specified.

**Description:** Used by the `toggle` element type. See Toggle.

#### tts_override_control_value

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_inherit_siblings

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_value_changed

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### ttsSectionContainer

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_ignore_count

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_skip_message

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_value_order_priority

**Type:** `integer`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_play_on_unchanged_focus_control

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### tts_ignore_subsections

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### text_tts

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### use_priority

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the `priority` property will be used to determine the TTS priority of each child control.

#### priority

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Order/index of priority that the element has on TTS.

### Anchor Properties

Anchors allow elements to align to a certain point where position, size, scale, animations, etc. take that point as the origin for transformation.

In JSON UI, two properties work together to achieve this: `anchor_from` and `anchor_to` (see Layout).

Most people use them by giving both properties the same value:

**File:** `RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "top_left",
        "anchor_to": "top_left"
    }
}
```

However, what happens when they have different values? Consider `anchor_from: "center"` and `anchor_to: "top_left"`:

**File:** `RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "center",
        "anchor_to": "top_left"
    }
}
```

In this case, the top-left point of the element is placed at the center point of the parent element.

Other examples:

- With `anchor_from: "top_middle"` and `anchor_to: "top_left"`, the top-left point of the element is attached to the top-middle point of the parent element.
- With `anchor_from: "center"` and `anchor_to: "right_middle"`, the right-middle point of the element is attached to the center point of the parent element.

Basically, `anchor_to` is the anchor point on the element itself that will be attached to the `anchor_from` point on the parent element.

### Variables Property

Additional information for the `variables` property defined in Control.

#### requires

**Type:** `string`

**Default Value:** Not specified.

**Description:** Condition which determines whether the following variable values are applied. Accepts `$variables` (including Global Variables), but not `#bindings`.

#### Single Variable Block

If you only have one condition block to use, you can use `"variables": {}`:

**File:** `RP/ui/example_file.json`

```json
{
  "element": {
    "size": "$el_size",
    "$el_size|default": ["100%", 20],
    "variables": {
      "requires": "$var_condition",
      "$el_size": ["100%", 30]
    }
  }
}
```

#### Multiple Variable Blocks

If you have multiple condition blocks, use an array `"variables": [{}]`:

**File:** `RP/ui/example_file.json`

```json
{
  "element": {
    "size": "$el_size",
    "offset": "$el_offset",
    "$el_offset|default": [0, 40],
    "$el_size|default": ["100%", 20],
    "variables": [
      {
        "requires": "$var_condition",
        "$el_size": ["100%", 30]
      },
      {
        "requires": "$other_var_condition",
        "$el_offset": [0, 15],
        "$el_size": ["90%", 35]
      }
    ]
  }
}
```

### Property Bag

Properties and variables used inside the `property_bag` object (see Control).

#### #filtered_light_multiplier

**Type:** `float`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** Not provided.

#### #banner_patterns

**Type:** `string`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** Not provided.

#### #banner_colors

**Type:** `string`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** Not provided.

#### #item_id_aux

**Type:** `int`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** See Item ID Aux.

#### #item_custom_color

**Type:** `int`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** Not provided.

#### #disabled_filter_visible

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** Not provided.

#### #item_pickup_time

**Type:** `float`

**Requirements:** `type: custom`, `renderer: inventory_item_renderer`

**Description:** Not provided.

#### #look_at_cursor

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: hud_player_renderer`

**Description:** Not provided.

#### entity_type

**Type:** `enum`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Possible values: `player`, `npc`.

#### #skin_idx

**Type:** `int`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #player_uuid

**Type:** `string`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #skin_rotation

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #custom_rot_y

**Type:** `float`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #gesture_delta_source

**Type:** `string`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #gesture_mouse_delta_x

**Type:** `string`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #pack_id

**Type:** `int`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #force_skin_update

**Type:** `string`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #progress_bar_visible

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: paper_doll_renderer`

**Description:** Not provided.

#### #progress_bar_total_amount

**Type:** `float`

**Requirements:** `type: custom`, `renderer: progress_bar_renderer`

**Description:** Not provided.

#### #progress_bar_current_amount

**Type:** `float`

**Requirements:** `type: custom`, `renderer: progress_bar_renderer`

**Description:** Not provided.

#### is_durability

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: progress_bar_renderer`

**Description:** Not provided.

#### round_value

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: progress_bar_renderer`

**Description:** Not provided.

#### #hover_text

**Type:** `string`

**Requirements:** `type: custom`, `renderer: hover_text_renderer`

**Description:** Not provided.

#### #open

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: enchanting_book_renderer`

**Description:** Not provided.

#### flying_item_count

**Type:** `int`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_id_aux

**Type:** `int`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** See Item ID Aux.

#### flying_item_custom_color

**Type:** `int`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_origin_position_x

**Type:** `float`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_origin_position_y

**Type:** `float`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_origin_scale

**Type:** `float`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_destination_position_x

**Type:** `float`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_destination_position_y

**Type:** `float`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_destination_scale

**Type:** `float`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_banner_patterns

**Type:** `string`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### flying_item_banner_colors

**Type:** `string`

**Requirements:** `type: custom`, `renderer: flying_item_renderer`

**Description:** Not provided.

#### #use_heart_offset

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: armor_renderer`

**Description:** Not provided.

#### opacity_override

**Type:** `float`

**Requirements:** `type: custom`, `renderer: vignette_renderer`

**Description:** Not provided.

#### #playername

**Type:** `string`

**Requirements:** `type: custom`, `renderer: name_tag_renderer`

**Description:** Not provided.

#### #x_padding

**Type:** `number`

**Requirements:** `type: custom`, `renderer: name_tag_renderer`

**Description:** Not provided.

#### #entity_id

**Type:** `string or int`

**Requirements:** `type: custom`, `renderer: live_horse_renderer`

**Description:** Not provided.

#### #hyperlink

**Type:** `string`

**Requirements:** `type: button`

**Description:** See Hardcoded Hyperlinks.

#### #anchored_offset_value_x

**Type:** `number`

**Requirements:** `use_anchored_offset` property

**Description:** Not provided.

#### #anchored_offset_value_y

**Type:** `number`

**Requirements:** `use_anchored_offset` property

**Description:** Not provided.

#### #size_binding_x

**Type:** `number`

**Requirements:** `use_anchored_offset` property

**Description:** Not provided.

#### #size_binding_y

**Type:** `number`

**Requirements:** `use_anchored_offset` property

**Description:** Not provided.

#### #has_focus

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #block_position

**Type:** `Vector [x, y, z]`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #top_right_block

**Type:** `Vector [x, y, z]`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #bottom_left_block

**Type:** `Vector [x, y, z]`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #include_entities

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #remove_blocks

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #include_players

**Type:** `boolean`

**Requirements:** `type: custom`, `renderer: 3d_structure_renderer`

**Description:** Not provided.

#### #slider_steps

**Type:** `number`

**Requirements:** `type: slider`

**Description:** Not provided.

#### #slider_value

**Type:** `number`

**Requirements:** `type: slider`

**Description:** Not provided.

#### #property_field

**Type:** `string`

**Requirements:** `type: edit_box`

**Description:** Not provided.

#### #hover_slice

**Type:** `int`

**Requirements:** `type: selection_wheel`

**Description:** Not provided.

#### #toggle_state

**Type:** `boolean`

**Requirements:** `type: toggle`

**Description:** Not provided.

#### #start_selected

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #tts_dialog_title

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #tts_dialog_body

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### force_update

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #sub_command

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #panel_title

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #index

**Type:** `int`

**Requirements:** Not specified.

**Description:** Not provided.

#### #collection_prefix

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #collection_name

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #visible

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #common

**Type:** `Vector [r, g, b, a]`

**Requirements:** Not specified.

**Description:** Not provided.

#### #uncommon

**Type:** `Vector [r, g, b, a]`

**Requirements:** Not specified.

**Description:** Not provided.

#### #rare

**Type:** `Vector [r, g, b, a]`

**Requirements:** Not specified.

**Description:** Not provided.

#### #epic

**Type:** `Vector [r, g, b, a]`

**Requirements:** Not specified.

**Description:** Not provided.

#### #legendary

**Type:** `Vector [r, g, b, a]`

**Requirements:** Not specified.

**Description:** Not provided.

#### reset_group

**Type:** `enum`

**Requirements:** Not specified.

**Description:** Possible values: `video`, `audio`, `accessibility`.

#### #text

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### timer_duration

**Type:** `number`

**Requirements:** Not specified.

**Description:** Not provided.

#### #should_host

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### is_local

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #is_left

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #is_skins

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #is_featured

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #image_name

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #is_dropdown

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #timer_field_count_to_show

**Type:** `number`

**Requirements:** Not specified.

**Description:** Not provided.

#### #owned_incompatible_prompt_color

**Type:** `Vector [r, g, b]`

**Requirements:** Not specified.

**Description:** Not provided.

#### #modal_title_text

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #modal_label_text

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### #buttons_visible

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #no_buttons_visible

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #single_button_visible

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### #two_buttons_visible

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### is_fixed_inventory

**Type:** `boolean`

**Requirements:** Not specified.

**Description:** Not provided.

#### experimental_radio_button_state

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

#### classic_radio_button_state

**Type:** `string`

**Requirements:** Not specified.

**Description:** Not provided.

### Animations

Properties used to define UI animations referenced by `anims` in Control.

#### anim_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `alpha`, `clip`, `color`, `flip_book`, `offset`, `size`, `uv`, `wait`, `aseprite_flip_book`. For `aseprite_flip_book`, see Aseprite Animations.

#### duration

**Type:** `number`

**Default Value:** Not specified.

**Description:** Time in seconds this animation takes to finish.

#### next

**Type:** `string`

**Default Value:** Not specified.

**Description:** The name of the next animation to play once this one is finished.

#### destroy_at_end

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### play_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### end_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### start_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### reset_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### easing

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `linear`, `spring`, `in_quad`, `out_quad`, `in_out_quad`, `in_cubic`, `out_cubic`, `in_out_cubic`, `in_quart`, `out_quart`, `in_out_quart`, `in_quint`, `out_quint`, `in_out_quint`, `in_sine`, `out_sine`, `in_out_sine`, `in_expo`, `out_expo`, `in_out_expo`, `in_circ`, `out_circ`, `in_out_circ`, `in_bounce`, `out_bounce`, `in_out_bounce`, `in_back`, `out_back`, `in_out_back`, `in_elastic`, `out_elastic`, `in_out_elastic`.

#### from

**Type:** Not specified.

**Default Value:** Not specified.

**Description:** The initial value of the property affected by anim_type.

#### to

**Type:** Not specified.

**Default Value:** Not specified.

**Description:** The final value of the property affected by this animation.

#### initial_uv

**Type:** `Vector [u, v]`

**Default Value:** Not specified.

**Description:** Not provided.

#### fps

**Type:** `int`

**Default Value:** Not specified.

**Description:** Frames per second.

#### frame_count

**Type:** `int`

**Default Value:** Not specified.

**Description:** Not provided.

#### frame_step

**Type:** `number`

**Default Value:** Not specified.

**Description:** Not provided.

#### reversible

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Run the animation in reverse after completion.

#### resettable

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### scale_from_starting_alpha

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### activated

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

### Global Variables

Hardcoded global variables available for use in conditions such as `variables` (see Variables Property) and `ignored` (see Control).

#### `$store_disabled`

**Note:** Not provided.

#### `$game_pad`

**Note:** There's a controller connected to the device.

#### `$mouse`

**Note:** There's a mouse connected to the device.

#### `$touch`

**Note:** Not provided.

#### `$trial`

**Note:** It's in the trial version of the game.

#### `$build_platform_UWP`

**Note:** Not provided.

#### `$win10_edition`

**Note:** Not provided.

#### `$ignore_add_servers`

**Note:** Not provided.

#### `$disable_gamertag_controls`

**Note:** Not provided.

#### `$console_edition`

**Note:** Not provided.

#### `$osx_edition`

**Note:** Not provided.

#### `$pocket_edition`

**Note:** Not provided.

#### `$education_edition`

**Note:** Not provided.

#### `$world_archive_support`

**Note:** Not provided.

#### `$file_picking_supported`

**Note:** Not provided.

#### `$desktop_screen`

**Note:** If the classic UI is selected.

#### `$pocket_screen`

**Note:** If the pocket UI is selected.

#### `$is_holographic`

**Note:** Not provided.

#### `$gear_vr`

**Note:** Not provided.

#### `$oculus_rift`

**Note:** Not provided.

#### `$is_living_room_mode`

**Note:** Not provided.

#### `$is_reality_mode`

**Note:** Not provided.

#### `$realms_beta`

**Note:** Not provided.

#### `$fire_tv`

**Note:** Not provided.

#### `$is_ios`

**Note:** Not provided.

#### `$apple_tv`

**Note:** Not provided.

#### `$is_windows_10_mobile`

**Note:** Not provided.

#### `$image_picking_not_supported`

**Note:** Not provided.

#### `$pre_release`

**Note:** Not provided.

#### `$ios`

**Note:** Not provided.

#### `$is_console`

**Note:** Not provided.

#### `$can_quit`

**Note:** Not provided.

#### `$is_settopbox`

**Note:** Not provided.

#### `$microsoft_os`

**Note:** Not provided.

#### `$apple_os`

**Note:** Not provided.

#### `$google_os`

**Note:** Not provided.

#### `$nx_os`

**Note:** Not provided.

#### `$horizontal_safezone_size`

**Note:** Not provided.

#### `$vertical_safezone_size`

**Note:** Not provided.

#### `$can_splitscreen`

**Note:** Not provided.

#### `$is_secondary_client`

**Note:** Not provided.

#### `$multiplayer_requires_live_gold`

**Note:** Not provided.

#### `$xbox_one`

**Note:** Not provided.

#### `$is_pregame`

**Note:** If it's a out-game screen. It's in-game when you are playing in a world, server or realms.

#### `$is_win10_arm`

**Note:** Not provided.

#### `$vibration_supported`

**Note:** Not provided.

#### `$is_mobile_vr`

**Note:** Not provided.

#### `$is_xboxlive_enabled`

**Note:** Not provided.

#### `$device_must_be_removed_for_xbl_signin`

**Note:** Not provided.

#### `$is_publish`

**Note:** It's public and not a developer version.

#### `$is_desktop`

**Note:** Not provided.

#### `$is_ps4`

**Note:** Not provided.

#### `$is_on_3p_server`

**Note:** Not provided.

#### `$ignore_3rd_party_servers`

**Note:** Not provided.

#### `$is_berwick`

**Note:** Not provided.

### Hardcoded Hyperlinks

`#hyperlink` (in Property Bag) does not allow custom URLs. These are the allowed URLs:

- `http://education.minecraft.net/eula`
- `http://pocketbeta.minecraft.net/p/how-to-join-and-leave-beta.html`
- `http://aka.ms/minecraftrealmsfb`
- `http://aka.ms/minecraftrealmsterms`
- `http://aka.ms/minecraftfb`
- `http://aka.ms/minecraftedusupport`
- `https://aka.ms/blockxboxmessages`
- `http://aka.ms/minecraftfbbeta`
- `https://minecraft.net/attribution`
- `http://aka.ms/mcedulogs`
- `https://minecraft.net/licensed-content/`
- `https://education.minecraft.net/eula`
- `https://aka.ms/mcedulogs`
- `https://aka.ms/minecraftrealmsterms`
- `https://aka.ms/minecraftfb`
- `https://aka.ms/minecraftfbbeta`
- `https://aka.ms/minecraftedusupport`
- `https://itunes.apple.com/us/app/minecraft/id479516143?mt=8`
- `https://account.xbox.com/Settings`
- `https://aka.ms/meeterms`
- `https://aka.ms/privacy`
- `https://aka.ms/MCBanned`
- `https://aka.ms/MCMultiplayerHelp`
- `https://aka.ms/meeeula`
- `https://aka.ms/mee_privacy`
- `https://www.minecraft.net/attribution/?hideChrome`
- `https://aka.ms/switchattribution`
- `https://www.minecraft.net/licensed-content/?hideChrome`
- `https://aka.ms/switchcontent`
- `https://social.xbox.com/changegamertag`

### Hardcoded Button IDs

Used with `from_button_id` and `to_button_id` in Input.

Some of them only work in specific screens.

#### Buttons IDs

- `button.menu_exit`
- `button.menu_cancel` (`Escape` key or Controller `B`)
- `button.menu_inventory_cancel` (`Open Inventory` keybinding)
- `button.menu_ok` (`Enter` key)
- `button.menu_select` (Mouse click)
- `button.controller_select` (Controller `X`)
- `button.menu_secondary_select`
- `button.controller_secondary_select`
- `button.controller_secondary_select_left`
- `button.controller_secondary_select_right` (Controller `R3`)
- `button.controller_start`
- `button.menu_up` (`Arrow Up` key)
- `button.menu_down` (`Arrow Down` key)
- `button.menu_left` (`Arrow Left` key)
- `button.menu_right` (`Arrow Right` key)
- `button.menu_tab_left` (`Menu Tab Left` keybinding or Controller `Left Bumper`)
- `button.menu_tab_right` (`Menu Tab Right` keybinding or Controller `Right Bumper`)
- `button.menu_alternate_tab_left`
- `button.menu_alternate_tab_right`
- `button.menu_autocomplete` (Uses `Tab` key)
- `button.menu_autocomplete_back`
- `button.controller_autocomplete`
- `button.controller_autocomplete_back`
- `button.menu_textedit_up` (Uses `Arrow Up` key)
- `button.menu_textedit_down` (Uses `Arrow Down` key)
- `button.controller_textedit_up`
- `button.controller_textedit_down`
- `button.menu_auto_place`
- `button.menu_inventory_drop` (`Drop Item` keybinding)
- `button.menu_inventory_drop_all` (`Drop Item` + `Control` key)
- `button.menu_clear`
- `button.chat` (`Open Chat` keybinding)
- `button.mobeffects` (`Mob Effects` keybinding)
- `key.emote` (`Emote` keybinding)
- `button.slot1` (Emote Wheel) (`1` key)
- `button.slot2` (Emote Wheel) (`2` key)
- `button.slot3` (Emote Wheel) (`3` key)
- `button.slot4` (Emote Wheel) (`4` key)
- `button.slot5` (Emote Wheel) (`5` key)
- `button.slot6` (Emote Wheel) (`6` key)
- `button.inventory_right` (`Mouse Wheel Up`)
- `button.inventory_left` (`Mouse Wheel Down`)
- `button.scoreboard`
- `button.hide_gui` (`F1` key)
- `button.hide_tooltips`
- `button.hide_paperdoll`
- `button.slot0`
- `button.slot1` (`1` key)
- `button.slot2` (`2` key)
- `button.slot3` (`3` key)
- `button.slot4` (`4` key)
- `button.slot5` (`5` key)
- `button.slot6` (`6` key)
- `button.slot7` (`7` key)
- `button.slot8` (`8` key)
- `button.slot9` (`9` key)
- `button.menu_vr_realign`
- `any` (literally the name of it)

#### Specific Screen Button IDs

##### Settings (`ui/settings_screen.json`)

- `button.open_content_log_history`
- `button.clear_content_log_files`
- `button.clear_msa_token_button`
- `button.terms_and_conditions_popup`
- `button.credits`
- `button.unlink_msa`
- `button.attribute_popup`
- `button.licensed_content`
- `button.font_license`
- `button.tos_hyperlink`
- `button.privpol_hyperlink`
- `button.tos_popup`
- `button.privpol_popup`
- `button.binding_button`
- `button.reset_binding`
- `button.reset_keyboard_bindings`
- `button.view_account_errors`

##### Book (`ui/book_screen.json`)

- `button.prev_page`
- `button.next_page`
- `button.book_exit`

##### Chat (`ui/chat_screen.json`)

- `button.send`
- `button.chat_autocomplete`
- `button.chat_autocomplete_back`
- `button.chat_previous_message`
- `button.chat_next_message`
- `button.chat_menu_cancel`

##### Command Block (`ui/command_block_screen.json`)

- `command_block.input_minimize`
- `button.chat_autocomplete`
- `button.chat_autocomplete_back`

##### Comment (`ui/comment_screen.json`)

- `button.comment_options_close`
- `button.comment_feed_options_close`
- `button.close_comments`
- `button.comment_next_button`
- `button.comment_prev_button`

##### Credits (`ui/credits_screen.json`)

- `button.show_skip`

##### Death Menu (`ui/death_screen.json`)

- `button.respawn_button`
- `button.main_menu_button`

##### Emote Wheel (`ui/emote_screen_wheel.json`)

- `button.rebind_mode`
- `button.dressing_room`
- `button.emote_selected`
- `button.select_emote_slot_0`
- `button.select_emote_slot_1`
- `button.select_emote_slot_2`
- `button.select_emote_slot_3`
- `button.select_emote_slot_4`
- `button.select_emote_slot_5`
- `button.iterate_selection_left`
- `button.iterate_selection_right`

##### Feed (`ui/feed_screen.json`)

- `button.feed_image`
- `button.newpost`
- `button.add_screenshot`
- `button.feed_comment`
- `button.feed_prev_button`
- `button.feed_next_button`
- `button.feed_new_post_close`
- `button.feed_options_close`
- `button.close_feed`

##### Game Menu (`ui/pause_screen.json`)

- `button.to_profile_or_skins_screen`
- `button.player_profile_card`
- `button.menu_continue`
- `button.menu_server_store`
- `button.screenshot`
- `button.menu_how_to_play`
- `button.menu_feedback`
- `button.menu_permission`
- `button.menu_invite_players`
- `button.menu_quit`
- `button.menu_feed`
- `button.pause_focus_filler`

##### In Bed (`ui/in_bed_screen.json`)

- `button.wake_up_button`

##### Invite (`ui/invite_screen.json`)

- `button.add_friend`
- `button.add_member`
- `button.send_invites`

##### Manage Feed (`ui/manage_feed_screen.json`)

- `button.manage_feed_prev_button`
- `button.manage_feed_next_button`
- `button.manage_feed_ignore`
- `button.manage_feed_delete`
- `button.close_manage_feed`

##### Anvil (`ui/anvil_screen.json`)

- `button.anvil_take_all_place_all`
- `button.anvil_coalesce_stack`

##### Cartography Table (`ui/cartography_screen.json`)

- `button.cartography_result_take_all_place_all`

##### Enchanting Table (`ui/enchanting_table_screen.json`)

- `button.enchant`

##### Grindstone (`ui/grindstone_screen.json`)

- `button.grindstone_take_all_place_all`
- `button.grindstone_coalesce_stack`

##### Loom (`ui/loom_screen.json`)

- `button.loom_result_take_all_place_all`
- `button.pattern_select`

##### Villager Trade (`ui/trade_screen.json`)

- `button.cycle_recipe_left`
- `button.cycle_recipe_right`
- `button.trade_take_all_place_all`
- `button.trade_take_half_place_one`
- `button.trade_coalesce_stack`

##### Play (`ui/play_screen.json`)

- `button.menu_sign_in_to_view_realms`
- `button.menu_realms_world_item_edit`
- `button.menu_realms_feed`
- `button.menu_realms_world_item_remove`
- `button.menu_network_world_item`
- `button.menu_network_server_world_edit`
- `button.connect_to_third_party_server`
- `button.view_third_party_server_offers`
- `button.description_read_toggle`
- `button.news_read_toggle`
- `button.local_world_upload`
- `button.menu_start_local_world`
- `button.convert_legacy_world`
- `button.menu_local_world_item_edit`
- `button.menu_legacy_world_item_delete`
- `button.import_beta_retail_local_world`
- `button.import_beta_retail_legacy_world`
- `button.menu_network_add_friend`
- `button.menu_network_join_by_code`
- `button.menu_quick_play`
- `button.new_world_upload`
- `button.menu_local_world_create`
- `button.create_on_realms_button`
- `button.archived_world_upload`
- `button.menu_import_level`
- `button.menu_sync_legacy_worlds`
- `button.realms_warning_more_info`
- `button.menu_realm_world_trial`
- `button.menu_realm_nintendo_first_realm_purchase_button`
- `button.no_local_worlds_launch_help`
- `button.menu_network_join_by_code_popup_join`
- `button.join_server_anyway`
- `button.cancel_join_server`

#### Others

- `button.try_menu_exit`
- `button.close_dialog`
- `button.menu_play`
- `$play_button_target` (**hardcoded**)
- `button.menu_store`
- `button.menu_achievements`
- `button.menu_settings`
- `button.signin`
- `button.menu_skins`
- `button.to_profile_screen`
- `button.menu_courses`
- `button.menu_tutorial`
- `button.featured_world`
- `button.switch_accounts`
- `button.launch_editions`
- `button.edu_feedback`
- `button.edu_resources`
- `button.menu_buy_game`
- `button.menu_invite_notification`
- `button.search`
- `button.hotbar_inventory_button`
- `button.select_offer`
- `button.action_button`
- `button.create_realm`
- `button.switch_accounts`
- `button.hotbar_select`
- `button.hotbar_ok`
- `button.slot_pressed`
- `button.hotbar_inventory_left`
- `button.hotbar_inventory_right`
- `button.hide_gui_all`
- `button.hide_tooltips_hud`
- `button.hide_paperdoll_hud`
- `button.slot_1`
- `button.slot_2`
- `button.slot_3`
- `button.slot_4`
- `button.slot_5`
- `button.slot_6`
- `button.slot_7`
- `button.slot_8`
- `button.slot_9`
- `button.slot_0`
- `button.chat`
- `button.menu_continue`
- `user_confirm_dialog.escape`
- `user_confirm_dialog.left_button`
- `user_confirm_dialog.middle_button`
- `user_confirm_dialog.rightcancel_button`
- `button.view_skin`
- `button.delete_action`
- `button.exit_student`
- `button.play_video`
- `button.menu_store_error`
- `button.left_panel_tab_increment`
- `button.left_panel_tab_decrement`
- `button.right_panel_tab_increment`
- `button.right_panel_tab_decrement`
- `button.layout_increment`
- `button.layout_decrement`
- `button.is_hovered`
- `button.container_take_all_place_all`
- `button.container_take_half_place_one`
- `button.container_auto_place`
- `button.coalesce_stack`
- `button.shape_drawing`
- `button.destroy_selection`
- `button.clear_selected_recipe`
- `button.clear_hotbar_or_remove_one`
- `button.clear_hotbar_or_drop`
- `button.container_reset_held`
- `button.container_auto_place`
- `button.container_slot_hovered`
- `button.button_hovered`
- `button.shift_pane_focus`
- `button.focus_left`
- `button.focus_right`
- `button.filter_toggle_hovered`
- `button.drop_one`
- `button.cursor_drop_one`
- `button.drop_all`
- `button.cursor_drop_all`
- `button.search_bar_clear`
- `button.search_bar_selected`
- `button.search_bar_deselected`
- `button.menu_leave_screen`
- `button.turn_doll`
- `button.select_skin`
- `button.skin_hovered`
- `button.skin_unhovered`
- `button.leave`
- `button.leave_on_device`
- `button.text_edit_box_selected`
- `button.text_edit_box_deselected`
- `button.text_edit_box_hovered`
- `button.text_edit_box_clear`
- `button.help`
- `button.menu_open_uri`
- `button.no_interaction`
- `button.copy_to_clipboard`
- ...

### Hardcoded Collection Names

Used with `collection_name` in Collection and `binding_collection_name` in Data Binding.

All of them only in specific screens.

#### Screen specific

##### Book (`ui/book_screen.json`)

- `book_pages`
- `pick_collection`

##### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)

- `owned_list`
- `unowned_list`

##### Chat (`ui/chat_screen.json`)

- `auto_complete`
- `font_colors`
- `host_main_collection`
- `players_collection`
- `host_teleport_collection`
- `host_time_collection`
- `host_weather_collection`

##### Choose Realm (`ui/choose_realm_screen.json`)

- `realms_collection`

##### Coin Purchase (`ui/coin_purchase_screen.json`)

- `coin_purchase_grid`

##### Comment (`ui/comment_screen.json`)

- `comment_collection`

##### Content Log History (`ui/content_log_history_screen.json`)

- `content_log_message`

##### Create World Upsell (`ui/create_world_upsell_screen.json`)

- `world_list`
- `realm_list`

##### Custom Templates (`ui/custom_templates_screen.json`)

- `templates_collection`

##### Feed (`ui/feed_screen.json`)

- `feed_collection`

##### HUD (`ui/hud_screen.json`)

- `boss_bars`
- `chat_text_grid`
- `hotbar_items`
- `scoreboard_players`
- `scoreboard_scores`
- `left_helper_collection`
- `right_helper_collection`

##### Invite (`ui/invite_screen.json`)

- `online_platform_friends`
- `online_linked_account_friends`
- `online_xbox_live_friends`
- `offline_platform_friends`
- `offline_linked_account_friends`
- `offline_xbox_live_friends`

##### Manage Feed (`ui/manage_feed_screen.json`)

- `manage_feed_collection`

##### Manifest Validation (`manifest_validation_screen.json`)

- `pack_errors`

##### Mob Effects (`ui/mob_effects_screen.json`)

- `mob_effects_collection`

##### Game Menu (`ui/pause_screen.json`)

- `players_collection`

##### PDP (`ui/pdp_screen.json`)

- `factory_collection`
- `ratings_star_collection`

##### Permissions (`ui/permissions_screen.json`)

- `players_collection` - it's also used in `pause_screen.json`
- `permissions_collection`

##### Persona (`ui/persona_screen.json`)

- `color_collection`
- `skin_pack_in_grid_item`
- `persona_featured_skin_pack_collection`
- `body_size_collection`
- `arm_size_collection`
- `category_featured_collection`
- `main_featured_collection`
- `profile_featured_collection`
- `custom_section_collection`
- `featured_collection`
- `foobar_collection`
- `emote_collection`

##### Play (`ui/play_screen.json`)

- `friends_network_worlds`
- `cross_platform_friends_network_worlds`
- `lan_network_worlds`
- `personal_realms`
- `friends_realms`
- `servers_network_worlds`
- `third_party_server_network_worlds`
- `server_screenshot_collection`
- `server_games_collection`
- `local_worlds`
- `legacy_worlds`
- `beta_retail_local_worlds`
- `personal_realms`
- `loading_personal_realms`
- `friends_realms`
- `loading_friends_realms`

##### Portfolio (`ui/portfolio_screen.json`)

- `photos`

##### Progress (`ui/progress_screen.json`)

- `required_resourcepacks`
- `optional_resourcepacks`

##### Realms Pending Invitations (`ui/realms_pending_invitations_screen.json`)

- `pending_invites_collection`

##### Realms Settings (`ui/realms_settings_screen.json`)

- `additional_realms_subscriptions_collection`
- `realms_branch_collection`
- `realms_backup_collection`
- `members_collection`
- `invited_friends_collection`
- `uninvited_friends_collection`
- `blocked_players_collection`

##### Screenshot Picker (`ui/screenshot_picker_screen.json`)

- `screenshotpicker_collection`

##### Server Form (`ui/server_form.json`)

- `custom_form`
- `form_buttons`
- `custom_dropdown`

##### Settings (`ui/settings_screen.json`)

- `keyboard_standard_collection`
- `keyboard_full_collection`
- `gamepad_collection`
- `languages`
- `realms_plus_subscriptions_collection`
- `additional_realms_subscriptions_collection`
- `#selected_pack_items_global`
- `#available_pack_items_global`
- `#realms_pack_items_global`
- `#unowned_pack_items_global`
- `#invalid_pack_items_global`
- `#selected_pack_items_level`
- `#available_pack_items_level`
- `#realms_pack_items_level`
- `#unowned_pack_items_level`
- `#invalid_pack_items_level`
- `#selected_pack_items_addon`
- `#available_pack_items_addon`
- `#realms_pack_items_addon`
- `#unowned_pack_items_addon`
- `#invalid_pack_items_addon`
- `experimental_toggles`
- `world_panel`
- `world_template_panel`
- `resource_panel`
- `behavior_panel`
- `skin_panel`
- `cache_panel`
- `dependent_packs_panel`
- `dependency_panel`

##### Structure Block (`ui/structure_editor_screen.json`)

- `save_size_grid`
- `save_offset_grid`
- `load_offset_grid`
- `export_size_grid`
- `export_offset_grid`

##### Seed Picker (`ui/ugc_viewer_screen.json`)

- `ugc_items`

##### World Templates (`ui/world_templates_screen.json`)

- `world_templates`
- `realms_plus_templates`
- `custom_world_templates`
- `#suggested_offers_collection`

##### Anvil (`ui/anvil_screen.json`)

- `anvil_input_items`
- `anvil_material_items`
- `anvil_result_items`

##### Beacon (`ui/beacon_screen.json`)

- `beacon_payment_items`
- `speed`
- `haste`
- `resist`
- `jump`
- `strength`
- `regen`
- `extra`
- `confirm`
- `cancel`

##### Brewing Stand (`ui/brewing_stand_screen.json`)

- `brewing_fuel_item`
- `brewing_input_item`
- `brewing_result_items`

##### Cartography Table (`ui/cartography_screen.json`)

- `cartography_input_items`
- `cartography_additional_items`
- `cartography_result_items`

##### Enchanting Table (`ui/enchanting_table_screen.json`)

- `enchanting_input_items`
- `enchanting_lapis_items`
- `#enchant_buttons`

##### Furnace (`ui/furnace_screen.json`)

- `furnace_ingredient_items`
- `furnace_fuel_items`
- `furnace_output_items`

##### Gridstone (`ui/grindstone_screen.json`)

- `grindstone_input_items`
- `grindstone_additional_items`
- `grindstone_result_items`

##### Horse (`ui/horse_screen.json`)

- `horse_equip_items`

##### Inventory (`ui/inventory_screen.json` and `ui/inventory_screen_pocket.json`)

- `armor_items`
- `offhand_items`
- `crafting_input_items`
- `crafting_output_items`
- `recipe_book`

##### Loom (`ui/loom_screen.json`)

- `loom_input_items`
- `loom_dye_items`
- `loom_material_items`
- `loom_result_items`
- `patterns`

##### Smithing Table (`ui/smithing_table_screen.json`)

- `smithing_table_input_items`
- `smithing_table_material_items`
- `smithing_table_result_items`

##### Stonecutter (`ui/stonecutter_screen.json`)

- `stonecutter_input_items`
- `stonecutter_result_items`
- `stones`

##### Villager Trade 2 (`ui/trade_2_screen.json`)

- `trade2_ingredient1_item`
- `trade2_ingredient2_item`
- `trade2_result_item`
- `trade_item_1`
- `trade_item_2`
- `sell_item`
- `trades`
- `trade_tiers`

### Hardcoded Binding Names

Used with `binding_name` and `source_property_name` in Data Binding.

Some of them only work in specific screens.

#### Screen specific

##### Account Transfer Error (`ui/account_transfer_error_screen.json`)

- `#error_title_text`
- `#error_number_label`
- `#error_number`
- `#correlation_id_label`
- `#correlation_id`

##### Add External Server (`ui/add_external_server_screen.json`)

- `#play_button_enabled`
- `#play_button_disabled`
- `#save_button_enabled`
- `#save_button_disabled`

##### Adhoc in Progress (`ui/adhoc_in_progress_screen.json`)

- `#adhoc_title`

##### Authentication (`ui/authentication_screen.json`)

- `#sign_in_visible`
- `#sign_in_ios_visible`
- `#sign_in_button_visible`
- `#sign_in_ios_buttons_visible`
- `#authentication_message`
- `#confirm_button_enabled`
- `#edu_store_visible`
- `#edu_store_purchase_info`
- `#asking_to_buy_visible`
- `#confirming_purchase_visible`
- `#demo_choice_visible`
- `#eula_visible`
- `#popup_text`
- `#popup_message_student_text`
- `#popup_message_student_visible`
- `#generic_popup_link_visible`
- `#trial_purchase_link_visible`
- `#show_popup_dismiss_button`

##### Book (`ui/book_screen.json`)

- `#screenshot_path`
- `#is_photo_page`
- `#is_text_page`
- `#pick_grid_dimensions`
- `#page_number`
- `#title_text_box_item_name`
- `#author_editable`
- `#author_text_box_item_name`
- `#editable`
- `#viewing`
- `#signing`
- `#picking`
- `#exporting`
- `#page_visible`
- `#pick_item_visible`
- `#close_button_visible`
- `#edit_controls_active`
- `#finalize_button_enabled`

##### Braze (`ui/braze_screen.json`)

- `#image_texture`

##### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)

- `#banner_visible`
- `#offer_title`
- `#keyart_path`
- `#keyart_texture_file_system`

##### Chat (`ui/chat_screen.json`)

- `#keyboard_being_use`
- `#keyboard_button_focus_override_up`
- `#keyboard_button_focus_override_down`
- `#keyboard_button_visible`
- `#send_button_visible`
- `#send_button_accessibility_text`
- `#chat_visible`
- `#message_text_box_content`
- `#text_edit_box_focus_override_up`
- `#text_edit_box_focus_override_down`
- `#auto_complete_item`
- `#auto_complete_text`
- `#get_grid_size`
- `#chat_title_text`
- `#chat_typeface_visible`

##### Choose Realm (`ui/choose_realm_screen.json`)

- `#realms_grid_dimension`
- `#world_button_focus_identifier`
- `#ten_player_button_visible`
- `#two_player_button_visible`
- `#realms_world_player_count`
- `#realms_game_online`
- `#realms_game_unavailable`
- `#realms_game_offline`

##### Coin Purchase (`ui/coin_purchase_screen.json`)

- `#bonus_coins`
- `#coins_without_bonus`
- `#coin_offer_texture_name`
- `#coin_offer_texture_file_system`
- `#bonus_coins_visible`
- `#price_text`
- `#coins_required_for_purchase`
- `#show_missing_coins`
- `#coin_offer_size`
- `#has_coin_offers`
- `#coin_loading_visible`

##### Command Block (`ui/command_block_screen.json`)

- `#maximized_input_visible`
- `#block_type_icon_texture`
- `#close_button_visible_binding_name`
- `#command_impulse_mode`
- `#command_chain_mode`
- `#command_repeat_mode`
- `#block_type_dropdown_toggle_label`
- `#block_type_dropdown_label_color_binding`
- `#block_type_dropdown_enabled`
- `#command_conditional_mode`
- `#command_unconditional_mode`
- `#condition_dropdown_toggle_label`
- `#condition_dropdown_enabled`
- `#command_always_on_mode`
- `#command_needs_redstone_mode`
- `#redstone_dropdown_enabled`
- `#command_hover_note`
- `#execute_on_first_tick_enabled`
- `#command_tick_delay`
- `#command_text_edit`
- `#command_output_text`
- `#previous_block_type_text`
- `#previous_block_type_text_color`
- `#previous_condition_mode_text`
- `#previous_redstone_mode_text`
- `#minimize_button_visible_binding_name`

##### Comment (`ui/comment_screen.json`)

- `#report_to_club_button_visible_feeditem`
- `#report_to_enforcement_button_visible_feeditem`
- `#delete_button_visible_feeditem`
- `#report_to_club_button_visible_comment`
- `#report_to_enforcement_button_visible_comment`
- `#delete_button_visible_comment`
- `#comment_buttons_visible`
- `#feed_comment_page_collection_length`
- `#comment_content`
- `#is_author_linked_account`
- `#content`
- `#text_visible`
- `#likes_and_comments`
- `#screenshot_texture`
- `#screenshot_texture_source`
- `#textpost_content`
- `#textpost_visible`
- `#comment_text_box`
- `#comment_platform_tag`
- `#comment_gamertag`
- `#likes_and_time_since_comment_post`
- `#author_gamertag`
- `#time_since_feed_post`
- `#author_platform_tag`
- `#author_gamertag`

##### Confirm MSA Unlink (`ui/confirm_msa_unlink_screen.json`)

- `#unlink_warning_text`
- `#unlink_consequences_acknowledged`
- `#confirm_0`
- `#confirm_0_enabled`
- `#confirm_1`
- `#confirm_1_enabled`
- `#confirm_2`
- `#confirm_2_enabled`
- `#confirm_3`
- `#confirm_3_enabled`

##### Content Log History (`ui/content_log_history_screen.json`)

- `#content_log_text`
- `#messages_size`

##### Create World Upsell (`ui/create_world_upsell.json`)

- `#realm_button_text`
- `#realm_trial_available`

##### Anvil (`ui/anvil_screen.json`)

- `#cost_text`
- `#cost_text_green`
- `#cost_text_red`

##### Beacon (`ui/beacon_screen.json`)

- `#supports_netherite`
- `#extra_image_selection`

##### Brewing Stand (`ui/brewing_stand_screen.json`)

- `#empty_bottle_image_visible`
- `#empty_fuel_image_visible`
- `#brewing_bubbles_ratio`
- `#brewing_fuel_ratio`
- `#brewing_arrow_ratio`

##### Cartography Table (`ui/cartography_screen.json`)

- `#is_none_mode`
- `#is_clone_mode`
- `#is_rename_mode`
- `#is_basic_map_mode`
- `#is_locator_map_mode`
- `#is_extend_mode`
- `#is_locked_mode`
- `#output_description`

##### Enchanting Table (`ui/enchanting_table_screen.json`)

- `#selectable_dust_is_visible`
- `#unselectable_dust_is_visible`
- `#runes`
- `#cost`
- `#unselectable_button_visibility`
- `#selectable_button_visibility`
- `#show_selected_button_highlight`
- `#active_enchant`
- `#inactive_enchant`
- `#input_item_id`
- `#output_item_id`
- `#enchant_hint`
- `#player_level_color`
- `#player_level_info`
- `#enchant_error`

##### Furnace (`ui/furnace_screen.json`)

- `#furnace_arrow_ratio`
- `#furnace_flame_ratio`
- `#output_name`

##### Horse (`ui/horse_screen.json`)

- `#entity_id`
- `#equip_grid_dimensions`
- `#inv_grid_dimensions`
- `#sadle_slot_centered`
- `#has_saddle_slot`
- `#has_armor_slot`
- `#has_only_armor_slot`
- `#has_only_carpet_slot`
- `#has_armor_and_saddle_slot`
- `#has_carpet_and_saddle_slot`
- `#is_chested`
- `#renderer_tab_toggle`
- `#chest_tab_toggle`

##### Loom (`ui/loom_screen.json`)

- `#pattern_cell_background_texture`
- `#container_cell_background_texture`
- `#empty_image_visible`
- `#banner_patterns`
- `#banner_colors`
- `#pattern_selector_total_items`
- `#result_patterns`
- `#result_colors`
- `#is_right_tab_loom`
- `#is_left_tab_patterns`

##### Stonecutter (`ui/stonecutter_screen.json`)

- `#stone_cell_background_texture`
- `#container_cell_background_texture`
- `#item_stack_count`
- `#stone_selector_total_items`
- `#has_input_item`
- `#is_right_tab_stonecutter`
- `#is_left_tab_stones`

##### Death (`ui/death_screen.json`)

- `#death_reason_text`
- `#respawn_visible`
- `#quit_enabled`
- `#quit_visible`
- `#buttons_and_deathmessage_visible`

##### Villager Trade2 (`ui/trade2_screen.json`)

- `#name_label`
- `#trade_cell_background_texture`
- `#trade_item_count`
- `#single_slash_visible`
- `#double_slash_visible`
- `#second_trade_item_count`
- `#trade_price_different`
- `#trade_cross_out_visible`
- `#padding_around_sell_item`
- `#trade_possible`
- `#trade_toggle_state`
- `#trade_toggle_enabled`
- `#trade_tier_total`
- `#tier_name`
- `#is_tier_unlocked`
- `#is_left_tab_trade`
- `#show_level`
- `#tier_visible`
- `#trade_selector_total`
- `#has_second_buy_item`
- `#exp_bar_visible`
- `#exp_progress`
- `#exp_possible_progress`
- `#trade_details_button_1_visible`
- `#trade_details_button_2_visible`
- `#enchantment_details_button_visible`
- `#item_valid`

#### Value depends on the screen it is in

- `#title_text`
- `#body_text`
- `#hover_text`
- `#cross_out_icon`
- `#is_left_tab_inventory`
- `#selected_hover_text`

#### Others

- `#tts_dialog_body`
- `#button_enabled`
- `#using_touch`
- `#close_button_visible`

### Settings - Sliders

Hardcoded sliders in `ui/settings_screen.json`. See Slider and TTS.

#### Brightness

**Slider Name:** `gamma`

**Value Binding Name:** `#gamma`

**TTS Value (`tts_value_changed`):** `#gamma_text_value`

**Slider Text:** `#gamma_slider_label`

**Enabled Binding Name:** `#gamma_enabled`

#### Brightness (VR)

**Slider Name:** `vr_gamma`

**Value Binding Name:** `#vr_gamma`

**TTS Value (`tts_value_changed`):** `#vr_gamma_text_value`

**Slider Text:** `#vr_gamma_slider_label`

**Enabled Binding Name:** `#vr_gamma_enabled`

#### HUD Opacity

**Slider Name:** `interface_opacity`

**Value Binding Name:** `#interface_opacity`

**TTS Value (`tts_value_changed`):** `#interface_opacity_text_value`

**Slider Text:** `#interface_opacity_slider_label`

**Enabled Binding Name:** `#interface_opacity_enabled`

#### HUD Opacity (Splitscreen)

**Slider Name:** `splitscreen_interface_opacity`

**Value Binding Name:** `#splitscreen_interface_opacity`

**TTS Value (`tts_value_changed`):** `#interface_opacity_text_value`

**Slider Text:** `#splitscreen_interface_opacity_slider_label`

**Enabled Binding Name:** `#splitscreen_interface_opacity_enabled`

#### Field of View

**Slider Name:** `field_of_view`

**Value Binding Name:** `#field_of_view`

**TTS Value (`tts_value_changed`):** `#field_of_view_text_value`

**Slider Text:** `#field_of_view_slider_label`

**Enabled Binding Name:** `#field_of_view_enabled`

### Settings - Toggles

Hardcoded toggles in `ui/settings_screen.json`. See Toggle and HardCoded Toggles.

#### Invert Y Axis (Mouse)

**Toggle Name:** `keyboard_mouse_invert_y_axis`

**State Binding Name:** `#keyboard_mouse_invert_y_axis`

**Enabled Binding Name:** `#keyboard_mouse_invert_y_axis_enabled`

#### Auto Jump (Mouse)

**Toggle Name:** `keyboard_mouse_autojump`

**State Binding Name:** `#keyboard_mouse_autojump`

**Enabled Binding Name:** `#keyboard_mouse_autojump_enabled`

#### Show Full Keyboard Options

**Toggle Name:** `keyboard_show_full_keyboard_options`

**State Binding Name:** `#keyboard_show_full_keyboard_options`

**Enabled Binding Name:** `#keyboard_show_full_keyboard_options_enabled`

#### Hide Keyboard Tooltips

**Toggle Name:** `hide_keyboard_tooltips`

**State Binding Name:** `#hide_keyboard_tooltips`

**Enabled Binding Name:** `#hide_keyboard_tooltips_enabled`

#### Content File Log

**Toggle Name:** `content_log_file`

**State Binding Name:** `#content_log_file`

**Enabled Binding Name:** `#content_log_file_enabled`

#### Content Gui Log

**Toggle Name:** `content_log_gui`

**State Binding Name:** `#content_log_gui`

**Enabled Binding Name:** `#content_log_gui_enabled`

#### Use SSO

**Toggle Name:** `ad_use_single_sign_on`

**State Binding Name:** `#ad_use_single_sign_on`

**Enabled Binding Name:** Not specified.

#### Auto Update OFF

**Toggle Name:** `#auto_update_mode_off`

**State Binding Name:** `#auto_update_mode_off`

**Enabled Binding Name:** Not specified.

#### Auto Update ON with Cellular

**Toggle Name:** `#auto_update_mode_on_with_cellular`

**State Binding Name:** `#auto_update_mode_on_with_cellular`

**Enabled Binding Name:** Not specified.

#### Auto Update on WiFi Only

**Toggle Name:** `#auto_update_mode_on_wifi_only`

**State Binding Name:** `#auto_update_mode_on_wifi_only`

**Enabled Binding Name:** Not specified.

#### Auto Update Enabled

**Toggle Name:** `auto_update_enabled`

**State Binding Name:** `#auto_update_enabled`

**Enabled Binding Name:** Not specified.

#### Cross Platform Enabled

**Toggle Name:** `crossplatform_toggle`

**State Binding Name:** `#crossplatform_toggle`

**Enabled Binding Name:** `#crossplatform_toggle_enabled`

#### Allow Cellular Data

**Toggle Name:** `allow_cellular_data`

**State Binding Name:** `#allow_cellular_data`

**Enabled Binding Name:** `#allow_cellular_data_enabled`

#### Websocket Encryption

**Toggle Name:** `websocket_encryption`

**State Binding Name:** `#websocket_encryption`

**Enabled Binding Name:** `#websocket_encryption_enabled`

#### Only Trusted Skins Allowed

**Toggle Name:** `only_trusted_skins_allowed`

**State Binding Name:** `#only_trusted_skins_allowed`

**Enabled Binding Name:** `#only_trusted_skins_allowed_enabled`

#### Storage Location External

**Toggle Name:** `#storage_location_radio_external`

**State Binding Name:** `#storage_location_radio_external`

**Enabled Binding Name:** `#file_storage_location_enabled`

#### Storage Location App

**Toggle Name:** `#storage_location_radio_package`

**State Binding Name:** `#storage_location_radio_package`

**Enabled Binding Name:** `#file_storage_location_enabled`

#### First Person Perspective

**Toggle Name:** `#thirdperson_radio_first`

**State Binding Name:** `#thirdperson_radio_first`

**Enabled Binding Name:** `#third_person_dropdown_enabled`

#### Third Person Back Perspective

**Toggle Name:** `#thirdperson_radio_third_back`

**State Binding Name:** `#thirdperson_radio_third_back`

**Enabled Binding Name:** `#third_person_dropdown_enabled`

#### Third Person Front Perspective

**Toggle Name:** `#thirdperson_radio_third_front`

**State Binding Name:** `#thirdperson_radio_third_front`

**Enabled Binding Name:** `#third_person_dropdown_enabled`

#### Fullscreen

**Toggle Name:** `full_screen`

**State Binding Name:** `#full_screen`

**Enabled Binding Name:** `#full_screen_enabled`

#### Hide Hand

**Toggle Name:** `hide_hand`

**State Binding Name:** `#hide_hand`

**Enabled Binding Name:** `#hide_hand_enabled`

#### Hide Hand (VR)

**Toggle Name:** `vr_hide_hand`

**State Binding Name:** `#vr_hide_hand`

**Enabled Binding Name:** `#vr_hide_hand_enabled`

#### Hide Paperdoll

**Toggle Name:** `hide_paperdoll`

**State Binding Name:** `#hide_paperdoll`

**Enabled Binding Name:** `#hide_paperdoll_enabled`

#### Hide HUD

**Toggle Name:** `hide_hud`

**State Binding Name:** `#hide_hud`

**Enabled Binding Name:** `#hide_hud_enabled`

#### Hide HUD (VR)

**Toggle Name:** `vr_hide_hud`

**State Binding Name:** `#vr_hide_hud`

**Enabled Binding Name:** `#vr_hide_hud_enabled`

#### Screen Animations

**Toggle Name:** `screen_animations`

**State Binding Name:** `#screen_animations`

**Enabled Binding Name:** `#screen_animations_enabled`

#### Split Screen Horizontally

**Toggle Name:** `#split_screen_radio_horizontal`

**State Binding Name:** `#split_screen_radio_horizontal`

**Enabled Binding Name:** `#split_screen_dropdown_enabled`

#### Split Screen Vertically

**Toggle Name:** `#split_screen_radio_vertical`

**State Binding Name:** `#split_screen_radio_vertical`

**Enabled Binding Name:** `#split_screen_dropdown_enabled`

#### Show Auto Save Icon

**Toggle Name:** `show_auto_save_icon`

**State Binding Name:** `#show_auto_save_icon`

**Enabled Binding Name:** `#show_auto_save_icon_enabled`

#### Outline Selection

**Toggle Name:** `classic_box_selection`

**State Binding Name:** `#classic_box_selection`

**Enabled Binding Name:** `#classic_box_selection_enabled`

#### Outline Selection (VR)

**Toggle Name:** `vr_classic_box_selection`

**State Binding Name:** `#vr_classic_box_selection`

**Enabled Binding Name:** `#vr_classic_box_selection_enabled`

#### Show Players Names Ingame

**Toggle Name:** `ingame_player_names`

**State Binding Name:** `#ingame_player_names`

**Enabled Binding Name:** `#ingame_player_names_enabled`

#### Show Players Names Ingame (Splitscreen)

**Toggle Name:** `splitscreen_ingame_player_names`

**State Binding Name:** `#splitscreen_ingame_player_names`

**Enabled Binding Name:** `#splitscreen_ingame_player_names_enabled`

#### View Bobbing

**Toggle Name:** `view_bobbing`

**State Binding Name:** `#view_bobbing`

**Enabled Binding Name:** `#view_bobbing_enabled`

#### Camera Shake

**Toggle Name:** `camera_shake`

**State Binding Name:** `#camera_shake`

**Enabled Binding Name:** `#camera_shake_enabled`

#### Fancy Leaves

**Toggle Name:** `transparent_leaves`

**State Binding Name:** `#transparent_leaves`

**Enabled Binding Name:** `#transparent_leaves_enabled`

#### Fancy Leaves (VR)

**Toggle Name:** `vr_transparent_leaves`

**State Binding Name:** `#vr_transparent_leaves`

**Enabled Binding Name:** `#vr_transparent_leaves_enabled`

#### Fancy Bubbles

**Toggle Name:** `bubble_particles`

**State Binding Name:** `#bubble_particles`

**Enabled Binding Name:** `#bubble_particles_enabled`

#### Render Clouds

**Toggle Name:** `render_clouds`

**State Binding Name:** `#render_clouds`

**Enabled Binding Name:** `#render_clouds_enabled`

#### Fancy Clouds

**Toggle Name:** `fancy_skies`

**State Binding Name:** `#fancy_skies`

**Enabled Binding Name:** `#fancy_skies_enabled`

#### Smooth Lighting

**Toggle Name:** `smooth_lighting`

**State Binding Name:** `#smooth_lighting`

**Enabled Binding Name:** `#smooth_lighting_enabled`

#### Smooth Lighting (VR)

**Toggle Name:** `graphics_toggle`

**State Binding Name:** `#graphics_toggle`

**Enabled Binding Name:** `#graphics_toggle_enabled`

#### Graphics

**Toggle Name:** `graphics_toggle`

**State Binding Name:** `#graphics_toggle`

**Enabled Binding Name:** `#graphics_toggle_enabled`

#### Field of View

**Toggle Name:** `field_of_view_toggle`

**State Binding Name:** `#field_of_view_toggle`

**Enabled Binding Name:** `#field_of_view_toggle_enabled`

#### Classic UI Profile

**Toggle Name:** `#ui_profile_radio_classic`

**State Binding Name:** `#ui_profile_radio_classic`

**Enabled Binding Name:** `#ui_profile_dropdown_enabled`

#### Pocket UI Profile

**Toggle Name:** `#ui_profile_radio_pocket`

**State Binding Name:** `#ui_profile_radio_pocket`

**Enabled Binding Name:** `#ui_profile_dropdown_enabled`

#### Texel Anti-Aliasing

**Toggle Name:** `texel_aa`

**State Binding Name:** `#texel_aa`

**Enabled Binding Name:** `#texel_aa_enabled`

#### 3D Rendering (VR)

**Toggle Name:** `vr_3d_rendering`

**State Binding Name:** `#vr_3d_rendering`

**Enabled Binding Name:** `#vr_3d_rendering_enabled`

#### Mirror Texture (VR)

**Toggle Name:** `vr_mirror_texture`

**State Binding Name:** `#vr_mirror_texture`

**Enabled Binding Name:** `#vr_mirror_texture_enabled`

#### Hand Pointer Visible (VR)

**Toggle Name:** `vr_hand_pointer`

**State Binding Name:** `#vr_hand_pointer`

**Enabled Binding Name:** `#vr_hand_pointer_enabled`

#### Hands Visible (VR)

**Toggle Name:** `vr_hands_visible`

**State Binding Name:** `#vr_hands_visible`

**Enabled Binding Name:** `#vr_hands_visible_enabled`

#### Enable Auto TTS

**Toggle Name:** `enable_auto_text_to_speech`

**State Binding Name:** `#enable_auto_text_to_speech`

**Enabled Binding Name:** `#enable_auto_text_to_speech_enabled`

#### Enable UI TTS

**Toggle Name:** `enable_ui_text_to_speech`

**State Binding Name:** `#enable_ui_text_to_speech`

**Enabled Binding Name:** `#enable_ui_text_to_speech_enabled`

#### Enable Chat TTS

**Toggle Name:** `enable_chat_text_to_speech`

**State Binding Name:** `#enable_chat_text_to_speech`

**Enabled Binding Name:** `#enable_chat_text_to_speech_enabled`

#### Enable Open Chat Message

**Toggle Name:** `enable_open_chat_message`

**State Binding Name:** `#enable_open_chat_message`

**Enabled Binding Name:** `#enable_open_chat_message_enabled`

#### Camera Shake

**Toggle Name:** `camera_shake`

**State Binding Name:** `#camera_shake`

**Enabled Binding Name:** `#camera_shake_enabled`

#### Languages (Collection)

**Toggle Name:** `languages`

**State Binding Name:** `#language_initial_selected`

**Enabled Binding Name:** Not specified.

### Settings - Text Boxes

Hardcoded text boxes in `ui/settings_screen.json`. See Text Edit.

#### Name

**Text Box Name:** `player_name_text_box`

**State Binding Name:** `#player_name`

**Enabled Binding Name:** `#player_name_enabled`

**Visible Binding Name:** Not specified.

#### Passcode

**Text Box Name:** `script_debugger_passcode`

**State Binding Name:** `#script_debugger_passcode`

**Enabled Binding Name:** Not specified.

**Visible Binding Name:** `#script_debugger_passcode_visible`

#### Host

**Text Box Name:** `script_debugger_host`

**State Binding Name:** `#script_debugger_host`

**Enabled Binding Name:** `#script_debugger_attach_mode_connect`

**Visible Binding Name:** Not specified.

#### Port

**Text Box Name:** `script_debugger_port`

**State Binding Name:** `#script_debugger_port`

**Enabled Binding Name:** Not specified.

**Visible Binding Name:** Not specified.

### Item ID Aux (`#item_id_aux`)

Auxiliary item ID values used with `#item_id_aux` in Property Bag and `item_id_aux` in Custom Render.

#### Example Values

##### `diamond`

**ID:** `306`

**Aux Value:** `20054016`

##### `emerald`

**ID:** `519`

**Aux Value:** `34013184`

##### `gold_ingot`

**ID:** `308`

**Aux Value:** `20185088`

##### `iron_ingot`

**ID:** `307`

**Aux Value:** `20119552`

##### `netherite_ingot`

**ID:** `616`

**Aux Value:** `40370176`

##### `banner`

**ID:** `574`

**Aux Value:** `37617664`

##### `saddle`

**ID:** `373`

**Aux Value:** `24444928`

##### `cartography_table`

**ID:** `-200`

**Aux Value:** `-13107200`

##### `chest`

**ID:** `54`

**Aux Value:** `3538944`

##### `crafting_table`

**ID:** `58`

**Aux Value:** `3801088`

##### `loom`

**ID:** `-204`

**Aux Value:** `-13369344`

##### `stonecutter_block`

**ID:** `-197`

**Aux Value:** `-12910592`

#### How to Calculate Block/Item Aux Value

```text
Aux = ID * 65536
ID = Aux / 65536
65536 = Aux / ID
```

Get all vanilla Item IDs at [Microsoft Learn - Vanilla Item Listings](https://learn.microsoft.com/minecraft/creator/reference/content/vanillalistingsreference/items).

---

## Part 2: General Guides

### Structure, UI Defs, Global Variables, Namespaces, and Screens

#### Introduction

> **Tip:** This page is outlined with information containing the basics of JSON UI. For a more detailed documentation, you may check the JSON UI Documentation page instead.

The game's user interface is data-driven and can be modified. It allows us to modify how certain user interfaces would render and, to some extent, behave. To get started, all vanilla UI files are stored in `RP/ui/...` folder.

JSON UI may contain the following files:

##### System files

These are built-in files used in JSON UI:

- `_global_variables.json` - used for denoting default variables for later use
- `_ui_defs.json` - for referencing the files used on the UI

##### Screens

These are files which contains elements that are called to render a screen:

- `hud_screen.json` - shows the main gameplay screen where in-game features such as the hotbar is rendered
- `inventory_screen.json` - shows the player's inventory screen
- etc.

##### Templates

These are files which stores JSON UI elements to be used by other namespaces, such as screens:

- `ui_common.json` - contains elements such as the button which is referenced on most other namespaces such buttons for the settings screen
- `ui_template_*.json` - contains elements that are neatly organized to be used by other namespaces

#### UI Defs

The `_ui_defs.json` file references all JSON UI files in an array.

You can make new files, for example we'll add `RP/ui/button.json` and `RP/my_ui/main_menu.json`. In the file, we would list them as such:

**File:** `RP/ui/_ui_defs.json`

```json
{
    "ui_defs": ["ui/button.json", "my_ui/main_menu.json"]
}
```

- Make sure to append the full filepath of the UI you are referencing - including the file extension (e.g. `*.json`), from the resource pack root folder!
- Only reference new UI files you have added in your pack. You don't need to reference vanilla files nor other third-party JSON UI files, as it automatically gets merged with other packs.
- You may use custom file paths outside the `RP/ui/...` folder, or reference files in a sub-folder within the `RP/ui/...` folder.
- You may append custom file extensions other than `*.json` - so long as the file contents are valid and written in JSON.

#### Global Variables

We can denote a variable `"$info_text_color"` and its value of `[0.8, 0.8, 0.8]` within the `_global_variables.json` file as such:

**File:** `RP/ui/_global_variables.json`

```json
{
    "$info_text_color": [0.8, 0.8, 0.8]
}
```

Other elements in different JSON UI files can then reference this variable to be used for later:

**File:** `vanilla/my_ui/file1.json`

```json
{
  "some_info": {
    ...
    "text": "Hey",
    "color": "$info_text_color"
  }
}
```

**File:** `vanilla/my_ui/file2.json`

```json
{
  "info": {
    ...
    "text": "Information",
    "color": "$info_text_color"
  }
}
```

- You can add more variables with their values in place, separated in a comma, within the `_global_variables.json` file.
- Variables stored in this file are constant and _one-sided_. And therefore, you cannot modify the default variable in one namespace to be then used by the other.

#### Namespaces

Namespaces are identifiers for the UI files. They are used to access elements in some files across all other files. When adding a new namespace, it must have a unique name.

For instance, we have an element `foobar` in the namespace `one`:

**File:** `vanilla/ui/file_a.json`

```json
{
  "namespace": "one",

  "foobar": {...}
}
```

We can then reference the same element above into a different namespace `two`:

**File:** `vanilla/ui/file_b.json`

```json
{
  "namespace": "two",

  "fizzbuzz@one.foobar": {...}
}
```

When referencing elements from different namespaces, it must have the following format:

```json
"[element_name]@[namespace_reference].[element_name_reference]"
```

#### Screens

Screen files contain user interfaces which are called upon in appropriate situations, such as for instance the `inventory_screen.json` file for rendering the player's inventory screen. Within these files contains a root element which the game directly accesses data from.

Screens are special in that it can only access data, where other screens may not.

### Elements and Animations

#### Elements

A JSON UI element is the basic form of data within JSON UI. Elements must have a unique name for each namespace so as to not have a conflict with other elements of the same name yet may have different functions.

Here the element `type` is `label` so it will render a text of `Hello World` when called:

**File:** `vanilla/ui/example_file.json`

```json
{
    "test_element": {
        "type": "label",
        "text": "Hello World"
    }
}
```

##### Types

The following are some of the element types, which are possible values for the `type` property:

- `label` - for creating text objects
- `image` - for rendering images from a filepath provided
- `button` - for creating interactive and clickable elements
- `panel` - an empty container where you can store all other elements that may overlap to each other
- `stack_panel` - an empty container where you can store all other elements in a stack that doesn't overlap to each other
- `grid` - uses another element as a template, and then renders it repeatedly in multiple rows and columns
- `factory` - renders an element based off of another element, is capable of calling hardcoded values and variables
- `custom` - is paired with another property `renderer` which renders hardcoded JSON UI elements
- `screen` - elements that are called by the game directly, usually root panel elements

#### Animations

When using the `anim_type` property in place of the `type` property, you can create animations to animate other elements.

Animation elements can then be referenced on other non-animation element types, such as `label` and `panel`.

**File:** `vanilla/ui/example_file.json`

```json
{
  "namespace": "example_nm",

  "anim_size": {
    "anim_type": "size",
    "easing": "linear",
    "from": [ "100%", 27 ],
    "to": [ "100% + 3px", 30 ],
    "duration": 1.25
  },

  "anim_alpha": {
    "anim_type": "alpha",
    "easing": "linear",
    "from": 1,
    "to": 0.5,
    "duration": 2
  },

  "test_animated_element": {
    ...
    "anims": [
      "@example_nm.anim_size",
      "@example_nm.anim_alpha"
    ]
  }
}
```

##### Types

The following are the list of element types, which are possible values for the `anim_type` property:

- `alpha` - accepts float values, animates the opacity of the element
- `offset` - accepts an array, animates the position of the element relative to its anchor
- `size` - accepts an array, animates the size in ( width, height )
- `flip_book` - accepts integer values, animates the image in flipbook texture or frame by frame
- `uv` - accepts an array, animates the image depending on the UV texture
- `color` - accepts float RGB values from 0.0 to 1.0, animates the color of the element
- `wait` - accepts number values, used for waiting/staying purposes
- `aseprite_flip_book` - like a `flip_book` animation, uses sprite sheets. More info Aseprite Animations
- `clip`

### Variables and Operators

#### Using Operators

You can use operators in JSON UI, along with `$variables` and `#bindings`, in common properties such as `size` and `offset`.

##### Addition

**Operator:** `+`

**Examples:** `"100% + 420px"` `($text + ' my')` `($index + 2)` `('#' + $bdg_nm + '_name')`

##### Subtraction

**Operator:** `-`

**Examples:** `"100% - 69px"` `($text - ' my')` `($index - 13)`

##### Multiplication

**Operator:** `*`

**Examples:** `($var * 9)` `(#value * 5)`

##### Division

**Operator:** `/`

**Examples:** `($var / 12)` `(#value / 2)`

##### Equal to

**Operator:** `=`

**Examples:** `($var = 12)` `($var = 'this_text')` `(#name = 'Wither')`

##### Greater than

**Operator:** `>`

**Examples:** `(#value > 13)`

##### Less than

**Operator:** `<`

**Examples:** `($var < 4)`

##### Greater or equal than

**Operator:** `> or =`

**Examples:** `(#value > 2 or #value = 2)`

##### Less or equal than

**Operator:** `< or =`

**Examples:** `(#value < 2 or #value = 2)`

##### Logical AND

**Operator:** `and`

**Examples:** `($is_school and $is_open)`

##### Logical OR

**Operator:** `or`

**Examples:** `($is_cool or $is_awesome)`

##### Logical NOT

**Operator:** `not`

**Examples:** `(not #name)` `(not (#name = 'text'))` `(not $name)`

#### Variables

Variables are not only limited to the `_global_variables.json` file. Instead, it can be used and denoted directly within other namespaces as well to carry data from one element to the other.

##### Defining variables

The symbol `$` is added at the beginning of each string to denote it as a variable. Variables can store integers, floats, booleans, strings, and arrays.

**File:** `vanilla/ui/example_file.json`

```json
{
  "test_element": {
    ...
    // Define variables
    "$array_variable": [ 10, 10 ],
    "$string_variable": "foobar",
    "$float_variable": 1.0,
    "$string_variable2": "my_button.template_button",

    // Use variables
    "size": "$array_variable",
    "text": "$string_variable",
    "alpha": "$float_variable",

    // You can also use variables to reference another element as a child element
    "controls": [
      { "foobar@$string_variable2": {} }
    ]
  }
}
```

##### Deriving variables

You can also derive variables from another element as such:

**File:** `vanilla/ui/example_file.json`

```json
{
  "foobar": {
    ...
    "$cool_variable": 1,
    "$rad_variable": false
  },

  // Element "fizzbuzz" extends "foobar"
  // and replaces the `$cool_variable` value with 2
  // while `$rad_variable` remains unchanged.
  "fizzbuzz@foobar": {
    "$cool_variable": 2
  }
}
```

Any property to the derived element will be completely overwritten when changed.

### Bindings

Bindings are used to bind hardcoded values to the element and use it for processing elements. Here's an example of a label using a hardcoded text:

The `text` property value is `#hardtext`. By using `bindings`, I can get the value of the hardcoded variable `#hardtext` so the `text` property can use it.
Here it's directly assigning the `#hardtext` value to the `text` property.

**File:** `vanilla/ui/example_file.json`

```json
{
    "label": {
        "type": "label",
        "text": "#hardtext",
        "bindings": [
            {
                "binding_name": "#hardtext"
            }
        ]
    }
}
```

Or alternatively, it may sometimes look like as follows:

**File:** `vanilla/ui/example_file.json`

```json
{
    "label": {
        "type": "label",
        "text": "#text",
        "bindings": [
            {
                "binding_name": "#hardtext",
                "binding_name_override": "#text"
            }
        ]
    }
}
```

In this case, the `#hardtext` value is assigned to the `#text` binding property name that will then be assigned to the `text` property.

This happens a lot with the `visible` and `enabled` properties. Here's an example with both of them:

```json
{
    "send_button": {
        "bindings": [
            {
                "binding_name": "#using_touch",
                "binding_name_override": "#visible"
            }
        ]
    },

    "play_button": {
        "bindings": [
            {
                "binding_name": "#play_button_enabled",
                "binding_name_override": "#enabled"
            }
        ]
    }
}
```

`#using_touch` and `#play_button_enabled` in this case store boolean values. If you're playing on a touch device, `#using_touch` will be `true` else `false.` `#play_button_enabled` is used in the `Add External Server` screen. So, in this case, it will be `true` if all text fields (`server name`, `server ip` and `server_port`) have text inside them.

So the `#using_touch` value will override the `#visible` binding property value, which, in this case, is also a property (`#visible` is used inside `property_bag`, which would be the same as setting `visible` to something).
And `#play_button_enabled` will override the `#enabled` binding property value, which will then set its value to `enabled` property.

Let's say you want to show a panel with some content when a specific toggle is selected/checked. You'll need a different type of binding structure.
We have to tell the source element where the value will come from, tell which property of that source element we want to get the value from and which property we want to override its value.

```json
{
  "panel": {
    ...
    "bindings": [
      {
        "binding_type": "view",
        "source_control_name": "my_toggle", // the name of the source element
        "source_property_name": "#toggle_state", // We want this property value which tells in which state the toggle is in
        "target_property_name": "#visible" // the target property to be overridden
      }
    ]
  },

  "my_toggle": {
    ...
  }
}
```

When the toggle is checked, the `#toggle_state` will be checked (`1` or `true`), and it will override the `visible` property value of the element to true. When you uncheck, it will be unchecked (`0` or `false`) and once again override the `visible` value.

### Conditional Rendering

It is challenging to manipulate Bedrock's current UI system when things are visible on-screen using standard properties. However, variables and bindings are exceptional in JSON UI because they contain data coming directly from the Bedrock Engine. Using a couple of clever UI techniques, it is possible to have complete control over the conditions in which a UI control is rendered. The methods are split into two categories: conditional rendering with variables and conditional rendering with bindings.

##### Conditional Rendering with Variables

Variables can be used to render UI controls conditionally. Recall that UI variables are properties with `$` in front of them. An example of a variable that carries engine data in `hud_screen.json` is `$actionbar_text`. Looking at `hud_actionbar_text`, we can see that `$actionbar_text` is used to display the actionbar text.

**File:** `vanilla/ui/hud_screen.json`

```json
{
...
  "hud_actionbar_text": {
    "type": "image",
    "size": [ "100%c + 12px", "100%c + 5px" ],
    "offset": [ 0, "50%-68px" ],
    "texture": "textures/ui/hud_tip_text_background",
    "alpha": "@hud.anim_actionbar_text_background_alpha_out",
    "controls": [
      {
        "actionbar_message": {
          "type": "label",
          "anchor_from": "center",
          "anchor_to": "center",
          "color": "$tool_tip_text",
          "layer": 1,
          "text": "$actionbar_text",
          "localize": false,
          "alpha": "@hud.anim_actionbar_text_alpha_out"
        }
      }
    ]
  }
...
}
```

The `visible` property is used to conditionally render a UI control when working with variables that carry bedrock engine data. Consider the below example. A copy is made of the `$actionbar_text` variable to allow us to modify and perform comparisons on it (cannot be done with the hardcoded variable directly). The copy variable `$atext` is then used in the added `visible` property, which says "make the text label visible if the actionbar text is **not** equal to `hello world`".

**File:** `vanilla/ui/hud_screen.json`

```json
{
...
  "hud_actionbar_text": {
    "type": "image",
    "size": ["100%c + 12px", "100%c + 5px"],
    "offset": [0, "50%-68px"],
    "texture": "textures/ui/hud_tip_text_background",
    "alpha": "@hud.anim_actionbar_text_background_alpha_out",
    "controls": [
      {
        "actionbar_message": {
          "type": "label",
          "anchor_from": "center",
          "anchor_to": "center",
          "color": "$tool_tip_text",
          "layer": 1,
          "text": "$actionbar_text",
          "localize": false,
          "alpha": "@hud.anim_actionbar_text_alpha_out",
          // Ignore the text label if the actionbar text is equal to "hello world"
          "$atext": "$actionbar_text",
          "visible": "(not ($atext = 'hello world'))"
        }
      }
    ]
  }
...
}
```

Modifying the above JSON into an unobtrusive UI file used in a resource pack should look identical to this:

**File:** `vanilla/ui/hud_screen.json`

```json
{
    "hud_actionbar_text/actionbar_message": {
        "$atext": "$actionbar_text",
        "visible": "(not ($atext = 'hello world'))"
    }
}
```

When you log into a world with the resource pack enabled, try executing `/title @s actionbar hello world`. You should notice that no message appears! Running any other actionbar title should show the other messages. You can also remove `/actionbar_message` in the code above if you wish for the actionbar text and its background to disappear. The background is contained in `hud_actionbar_text`, and making it invisible also makes its child elements (`actionbar_message`) invisible.

Here's a more complicated example of conditional rendering with variables. In this case, it is necessary to use the actionbar factory. Factories are element generators, and there are some with specific names such as `hud_actionbar_text_factory` which have hardcoded properties. This factory generates/resets the element inside its `control_id` whenever the actionbar command is run in addition to passing us some useful variables such as `$actionbar_text`, `$tool_tip_text`, etc., data which is only accessible through the factory.

**File:** `vanilla/ui/hud_screen.json`

```json
{
    "black_conditional_image": {
        "type": "image",
        "texture": "textures/ui/Black",
        "size": [16, 16],
        "layer": 10,
        "$atext": "$actionbar_text",
        "visible": "($atext = 'hello world')"
    },

    "black_conditional_image_factory": {
        "type": "panel",
        "factory": {
            "name": "hud_actionbar_text_factory",
            "control_ids": {
                "hud_actionbar_text": "black_conditional_image@hud.black_conditional_image"
            }
        }
    },

    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": {
                    "black_conditional_image_factory@hud.black_conditional_image_factory": {}
                }
            }
        ]
    }
}
```

The above example shows a 16x16 black square on the HUD screen when the actionbar text string is equal to `hello world`. You may also apply animations to your image to make it more dynamic. Conditional rendering with variables is not limited to images and labels. You may use any object type in conditional rendering with variables. You can imagine pairing your UI code with the actionbar text allows for a high degree of manipulation of JSON UI (at least in `hud_screen.json`). The `visible` property has support for UI operators, so you have even more control. Anywhere where there is a variable that carries bedrock engine data allows for conditional rendering with variables.

##### Conditional Rendering with Bindings

Following the above example with the actionbar, you might logically assume that the title also uses variables. This is not the case. The title uses bindings for its data, as shown below.

**File:** `vanilla/ui/hud_screen.json`

```json
{
...
  "hud_title_text": {
    "type": "stack_panel",
    "orientation": "vertical",
    "offset": [ 0, -19 ],
    "layer": 1,
    "alpha": "@hud.anim_title_text_alpha_in",
    "propagate_alpha": true,
    "controls": [
      {
        "title_frame": {
          "type": "panel",
          "size": [ "100%", "100%cm" ],
          "controls": [
            {
              "title_background": {
                "type": "image",
                "size": [ "100%sm + 30px", "100%sm + 6px" ],
                "texture": "textures/ui/hud_tip_text_background",
                "alpha": "@hud.anim_title_background_alpha_in"
              }
            },
            {
              "title": {
                "type": "label",
                "anchor_from": "top_middle",
                "anchor_to": "top_middle",
                "color": "$title_command_text_color",
                "text": "#text",
                "layer": 1,
                "localize": false,
                "font_size": "extra_large",
                "variables": [
                  {
                    "requires": "(not $title_shadow)",
                    "$show_shadow": false
                  },
                  {
                    "requires": "$title_shadow",
                    "$show_shadow": true
                  }
                ],
                "shadow": "$show_shadow",
                "text_alignment": "center",
                "offset": [ 0, 6 ],
                "bindings": [
                  {
                    "binding_name": "#hud_title_text_string",
                    "binding_name_override": "#text",
                    "binding_type": "global"
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  }
...
}
```

You will need to add another binding object to the text to control its visibility. Recall that `#visible` contains the visibility of the thing directly through bindings. The following example will not render the title string `hello world` but will render all other strings. Try typing `/title @s title hello world` to see it in-game.

**File:** `vanilla/ui/hud_screen.json`

```json
{
...
  "hud_title_text": {
    "type": "stack_panel",
    "orientation": "vertical",
    "offset": [ 0, -19 ],
    "layer": 1,
    "alpha": "@hud.anim_title_text_alpha_in",
    "propagate_alpha": true,
    "controls": [
      {
        "title_frame": {
          "type": "panel",
          "size": [ "100%", "100%cm" ],
          "controls": [
            {
              "title_background": {
                "type": "image",
                "size": [ "100%sm + 30px", "100%sm + 6px" ],
                "texture": "textures/ui/hud_tip_text_background",
                "alpha": "@hud.anim_title_background_alpha_in"
              }
            },
            {
              "title": {
                "type": "label",
                "anchor_from": "top_middle",
                "anchor_to": "top_middle",
                "color": "$title_command_text_color",
                "text": "#text",
                "layer": 1,
                "localize": false,
                "font_size": "extra_large",
                "variables": [
                  {
                    "requires": "(not $title_shadow)",
                    "$show_shadow": false
                  },
                  {
                    "requires": "$title_shadow",
                    "$show_shadow": true
                  }
                ],
                "shadow": "$show_shadow",
                "text_alignment": "center",
                "offset": [ 0, 6 ],
                "bindings": [
                  {
                    "binding_name": "#hud_title_text_string",
                    "binding_name_override": "#text",
                    "binding_type": "global"
                  },
                  {
                    "binding_type": "view", // make this a viewing binding
                    "source_property_name": "(not (#text = 'hello world'))", // detect when the title text string is not equal to "hello world"
                    "target_property_name": "#visible" // override the #visibility property depending on if "source_property_name" is true or false
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  }
...
}
```

Modifying the above JSON into an unobtrusive UI file used in a resource pack should look identical to this:

**File:** `RP/ui/hud_screen.json`

```json
{
    "hud_title_text/title_frame/title": {
        "modifications": [
            {
                "array_name": "bindings",
                "operation": "insert_back",
                "value": {
                    "binding_type": "view",
                    "source_property_name": "(not (#text = 'hello world'))",
                    "target_property_name": "#visible"
                }
            }
        ]
    }
}
```

Like before, here's a more complicated example of conditional rendering with bindings below. In this case, the 16x16 black image will only render when the title text string equals `hello world`. While you don't need to use the title factory in this case, you should if you are going to use UI animations.

**File:** `RP/ui/hud_screen.json`

```json
{
    "black_conditional_image": {
        "type": "image",
        "texture": "textures/ui/Black",
        "size": [16, 16],
        "layer": 10,
        "bindings": [
            {
                "binding_name": "#hud_title_text_string"
            },
            {
                "binding_type": "view",
                "source_property_name": "(#hud_title_text_string = 'hello world')",
                "target_property_name": "#visible"
            }
        ]
    },

    "black_conditional_image_factory": {
        "type": "panel",
        "factory": {
            "name": "hud_title_text_factory",
            "control_ids": {
                "hud_title_text": "black_conditional_image@hud.black_conditional_image"
            }
        }
    },

    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": {
                    "black_conditional_image_factory@hud.black_conditional_image_factory": {}
                }
            }
        ]
    }
}
```

### String Formatting

String formatting is used in JSON UI to access or manipulate parts of a string using format specifiers. Format specifiers are multiplied with strings in variables or bindings to return a transformed result.

##### Unicode Character Width

String length in format specifiers is measured in **bytes**, not character count. Each character takes up a number of bytes depending on its Unicode code point:

- Characters `U+0000`-`U+007F` (e.g., letters, numbers, basic symbols) use **1 byte**
- Characters `U+0080`-`U+07FF` (e.g., `§`, Latin-1 accents) use **2 bytes**
- Characters above `U+07FF` (e.g., emojis, non-Latin scripts, custom glyphs) use **3 bytes**

If a string is read incorrectly (i.e., cutting off a multi-byte character in the middle), the last character may fail to render. For example, if a 3 bytes character is sliced at **2 bytes** with `%.2s`, it will not display at all.

##### Format Specifiers

Assuming the variable **$var** is defined as:

```json
"$var": "abcdefghijklmn"
```

The following format specifiers can be used:

- `%.ns`
    Truncates the string to the first **n byte**.
    Example: `('%.7s' * $var)` returns `abcdefg`.

- `%0ns`
    Returns the full string if its length is **n or more byte**, otherwise returns `0`.
    Example:
    `('%04s' * $var)` returns `abcdefghijklmn`
    `('%015s' * $var)` returns `0`

- `%n.xs`
    Returns **x byte** from the start, padded with **leading spaces** to reach **n byte** in total.
    Example: `('%7.4s' * $var)` returns `   abcd`.

- `%-n.xs`
    Returns **x byte** from the start, padded with **trailing spaces** to reach **n byte** in total.
    Example: `('%-7.4s' * $var)` returns `abcd   `.

- `%ns`
    Adds **spaces to the start** to make the total length **n byte**, if needed.
    Example: `('%15s' * $var)` returns ` abcdefghijklmn`.

- `%-ns`
    Adds **spaces to the end** to make the total length **n byte**, if needed.
    Example: `('%-15s' * $var)` returns `abcdefghijklmn `.

Remember that the usage of this format is limited.

### Button Mappings

`button_mappings` allows you to modify what would be pressed when a certain control is inputted. This control can either be from a keyboard and mouse, touch, or controller.

Here's an example of a button element with the `button_mappings` property:

```json
{
    "sample_button@common.button": {
        "$pressed_button_name": "button_id",
        "button_mappings": [
            {
                "to_button_id": "$pressed_button_name",
                "mapping_type": "pressed"
            },
            {
                "from_button_id": "button.menu_ok",
                "to_button_id": "$pressed_button_name",
                "mapping_type": "focused"
            },
            {
                "from_button_id": "button.menu_select",
                "to_button_id": "$pressed_button_name",
                "mapping_type": "pressed"
            },
            {
                "from_button_id": "button.menu_up",
                "to_button_id": "$pressed_button_name",
                "mapping_type": "global"
            }
        ]
    }
}
```

##### Mapping types

Defines the scope of the specified button mapping:

- `focused` - means when the button is hovered onto first
- `pressed` - means when the button is clicked or pressed
- `global` - means when the button exists and is called on the screen

As long as the `from_button_id` is inputted with it's appropriate `mapping_type`, it will meet the conditions and therefore trigger the `to_button_id` property:

```json
{
    "sample_button@common.button": {
        "$pressed_button_name": "button_id",
        "button_mappings": [
            // Trigger this button only if you're hovering the mouse into it first
            {
                "from_button_id": "button.menu_ok",
                "to_button_id": "$pressed_button_name",
                "mapping_type": "focused"
            },
            // Trigger this button if it's clicked or pressed
            {
                "from_button_id": "button.menu_select",
                "to_button_id": "$pressed_button_name",
                "mapping_type": "pressed"
            },
            // Trigger this button if the `button.menu_up` KEY is pressed from anywhere
            {
                "from_button_id": "button.menu_up",
                "to_button_id": "$pressed_button_name",
                "mapping_type": "global"
            }
        ]
    }
}
```

##### Common button IDs

These are the list of common button IDs you can use in `from_button_id` property.

###### Mouse and Keyboard

- `button.menu_select` — Mouse left click
- `button.menu_secondary_select` — Mouse right click
- `button.menu_ok` — ENTER key
- `button.menu_exit` — ESC key
- `button.menu_cancel` — ESC key
- `button.menu_up` — UP ARROW key
- `button.menu_down` — DOWN ARROW key
- `button.menu_left` — LEFT ARROW key
- `button.menu_right` — RIGHT ARROW key
- `button.menu_autocomplete` — TAB key

###### Controllers

- `button.controller_select` — X/A button
- `button.menu_secondary_select` — Y button
- `button.menu_exit` — B button
- `button.menu_cancel` — B button
- `button.menu_up` — UP DPAD key
- `button.menu_down` — DOWN DPAD key
- `button.menu_left` — LEFT DPAD key
- `button.menu_right` — RIGHT DPAD key

It's a good practice in creating UIs to also add support for various different controls across different platforms with different control methods.

### Modifications

To modify JSON UI in a non-intrusive way, you can use the `modifications` property to modify previously existing JSON UI elements from other packs (usually vanilla JSON UI files). Doing this makes sure only necessary parts are modified unless otherwise intended, to improve compatibility with other packs that modify the JSON UI.

#### Modification Operations

- `insert_back` — **insert** at end of array
- `insert_front` — **insert** at start of array
- `insert_after` — **insert** after target in array
- `insert_before` — **insert** before target in array
- `move_back` — **move** target to end of array
- `move_front` — **move** target to start of array
- `move_after` — **move** target after second target
- `move_before` — **move** target before second target
- `swap` — **swap** first target with second target
- `replace` — **replace** first target with second target
- `remove` — **remove** target

##### Examples

###### Front/Back

Modify anchored from the top (start) or to the bottom (end) of the list.

Prefix the new `foo` control from the top of the list:

```json
{
    "array_name": "controls",
    "operation": "insert_front",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Append the new `foo` control to the bottom of the list:

```json
{
    "array_name": "controls",
    "operation": "insert_back",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `foo` control to the top of the list:

```json
{
    "array_name": "controls",
    "operation": "move_front",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `foo` control to the bottom of the list:

```json
{
    "array_name": "controls",
    "operation": "move_back",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `#example_binding_2` binding to the top of the list:

```json
{
    "array_name": "bindings",
    "operation": "move_front",
    "where": {
        "binding_name": "#example_binding_2"
    }
}
```

Move the existing `#example_binding_2` binding to the bottom of the list:

```json
{
    "array_name": "bindings",
    "operation": "move_back",
    "where": {
        "binding_name": "#example_binding_1"
    }
}
```

###### After/Before

Modify anchored below (after) or above (before) an existing control or binding from the list.

Add the new `foo` control below the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "insert_after",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Add the new `foo` control above the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "insert_before",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Add the new `#my_binding_1` binding below the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "insert_after",
    "where": {
        "binding_name": "#example_binding_2"
    },
    "value": [
        {
            "binding_name": "#my_binding_1"
        }
    ]
}
```

Add the new `#my_binding_1` binding above the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "insert_before",
    "where": {
        "binding_name": "#example_binding_2"
    },
    "value": [
        {
            "binding_name": "#my_binding_1"
        }
    ]
}
```

Move the existing `foo` control below the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "move_after",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `foo` control above the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "move_before",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `#example_binding_1` binding below the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "move_after",
    "where": {
        "binding_name": "#example_binding_2"
    },
    "target": {
        "binding_name": "#example_binding_1"
    }
}
```

Move the existing `#example_binding_1` binding above the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "move_before",
    "where": {
        "binding_name": "#example_binding_1"
    },
    "target": {
        "binding_name": "#example_binding_2"
    }
}
```

###### Swap/Replace/Remove

Modify anchored to at least one existing controls or bindings:

Swap the position of the existing `#example_binding_1` and `#example_binding_2` bindings:

```json
{
    "array_name": "bindings",
    "operation": "swap",
    "where": {
        "binding_name": "#example_binding_1"
    },
    "target": {
        "binding_name": "#example_binding_2"
    }
}
```

Replace the existing `#example_binding_1` binding to the new `#replacement_binding` binding:

```json
{
    "array_name": "bindings",
    "operation": "replace",
    "where": {
        "binding_name": "#example_binding_1"
    },
    "value": {
        "binding_name": "#replacement_binding"
    }
}
```

Remove the existing `#example_binding_1` binding:

```json
{
    "array_name": "bindings",
    "operation": "remove",
    "where": {
        "binding_name": "#example_binding_1"
    }
}
```

### Best Practices - Maximizing Compatibility

> **Info:** This content of this article assumes that you are somewhat familiar with the JSON-UI system. If you are new to JSON-UI, be sure to familiarize yourself by reading the JSON-UI Intro and the JSON-UI Documentation.

#### Maximizing Compatibility and Minimizing the Likelihood of the UI Breaking

JSON-UI is different than all other add-on systems, as **JSON-UI is unversioned**. Any changes that you make to the UI are subject to become broken as Mojang updates and fixes the JSON-UI system. Fortunately, there are several things that you can do to prevent your UI from breaking as Mojang makes changes to the vanilla UI.

##### Only Modify What is Necessary

The most effective way to minimize the risk of your UI from breaking is to only make the changes that you are wanting to make. For example, if you only want to disable the XP bar shadow, you may think you should add this to the `hud_screen.json` file in your pack.

```json
{
    "progress_text_label": {
        "type": "label",
        "shadow": false,
        "text": "#level_number",
        "color": "$experience_text_color",
        "anchor_from": "top_middle",
        "anchor_to": "bottom_middle",
        "bindings": [
            {
                "binding_name": "#level_number",
                "binding_type": "global"
            },
            {
                "binding_name": "#level_number_visible",
                "binding_type": "global",
                "binding_name_override": "#visible"
            }
        ]
    }
}
```

This is technically correct, but this is prone to breaking for several reasons: What if Mojang changes the name of the bindings? What if they change the anchors? What if Mojang adds an offset to the element? The changes you make are strategically merged with the vanilla UI, so including the extra details are redundant and are likely to lead to your custom UI breaking. This can simply be avoided by only including the shadow property in the element:

```json
{
    "progress_text_label": {
        "shadow": false
    }
}
```

Not only is this less prone to breaking in the future, but it is also cleaner to look at and drastically reduces the file size.

By only modifying what is necessary, you are reducing the number of potential points of failure in the UI which drastically helps to prevent breaking your custom UI as the vanilla UI gets updated. As a final point, **if you are including all the contents of a vanilla UI file in your pack with your changes, you are doing JSON-UI wrong**.

##### Utilize the Modification Strategies

Using the modification strategies documented on the wiki are another great way to reduce the chance of breaking changes when Mojang updates the UI. For example, many add-on creators add elements to the HUD to display gameplay related information. A common tactic is to merge custom UI (`custom_ui@namespace.custom_ui`) into the root panel of `hud_screen.json`.

```json
{
    "root_panel": {
        "type": "panel",
        "$xp_control_offset|default": [ 0, -13 ],
        "variables": [
            {
                "requires": "$education_edition",
                "$left_helpers": "hud.left_helpers_edu"
            },
            {
                "requires": "(not $education_edition)",
                "$left_helpers": "hud.left_helpers"
            }
        ],
        "controls": [
            {
                "custom_ui@namespace.custom_ui": {} // <--- people tend to add custom UI here!
            },
            { "left_helpers@$left_helpers": {} },
            { "right_helpers@hud.right_helpers": {} },
            { "emote_helpers@hud.emote_helpers": {} },
            { "centered_gui_elements@centered_gui_elements": {} },
            { "centered_gui_elements_at_bottom_middle@centered_gui_elements_at_bottom_middle": {} }
            ... // the rest of the controls are continued here.
        ]
    }
}
```

By directly merging your custom controls with the vanilla root panel, you are drastically increasing the odds that the UI breaks in the future. For example, if Mojang changes the control names in the root panel in the future, your UI could reference UI elements that do not exist or are significantly changed, which _can_ cause errors and/or crashing.

To avoid this, utilize the modification strategies.

```json
{
    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui@namespace.custom_ui": {}
                    }
                ]
            }
        ]
    }
}
```

Modifications using the modifications array are strategically merged with the vanilla UI, and any other packs you are using without altering the sibling controls in the root panel. This increases compatibility with other resource packs and decreases the chance of your UI breaking.

##### Avoid Modifying Controls in Nested Trees

Another common point of failure is modifying deeply nested controls. Here is an example UI element with nested controls.

```json
{
    "label": {
        "type": "label",
        "text": "hello world",
        "color": [1, 1, 1]
    },

    "bg_image": {
        "type": "image",
        "texture": "textures/ui/Black",
        "alpha": 0.7
    },

    "panel_with_label_and_bg": {
        "type": "panel",
        "size": ["100%c", "100%c"],
        "controls": [
            {
                "bg_image@bg_image": {
                    "size": ["100%c + 2px", "100%c + 2px"],
                    "controls": [
                        {
                            "label@label": {
                                "layer": 5
                            }
                        }
                    ]
                }
            }
        ]
    }
}
```

To best modify this UI, you should avoid nested trees where possible. For example, if you wanted to modify the label color to be grey instead of white and the bg image to be transparent, modify the color and opacity on the element definition rather than in the tree (remember to modify only what is needed!):

```json
{
    "label": {
        "color": [0.5, 0.5, 0.5]
    },

    "bg_image": {
        "alpha": 0
    }
}
```

However, sometimes it is not feasible to avoid modifying trees. In this case, you should use the following syntax to target specific controls in nested trees. For example, to modify the bg image size and label layer, use the following syntax.

```json
{
    "panel_with_label_and_bg/bg_image": {
        "size": ["100%c", "100%c"]
    },

    "panel_with_label_and_bg/bg_image/label": {
        "layer": -5
    }
}
```

The `/` will target a child control of the specified element. Do note that if the specified target child control name does not exist, it will cause a resource pack error. Your UI will function as normal without issue, but it is preferred to avoid targeting controls in nested trees where possible due to that.

##### Utilize a Single Entry Point

In order to add custom UI to a particular screen, the UI needs to be merged with the vanilla UI at some point. This is called the entry point, and it is best practice to have your custom UI merged with the vanilla UI in a single point where possible to reduce the likelihood of the UI breaking. Here is an example that uses 2 entry points in `hud_screen.json`:

```json
{
    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui_control_1@namespace_1.custom_ui_control_1": {}
                    }
                ]
            }
        ]
    },

    "hud_content": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui_control_2@namespace_2.custom_ui_control_2": {}
                    }
                ]
            }
        ]
    }
}
```

We can reduce the number of entry points to one and consolidate `custom_ui_control_1` and `custom_ui_control_2` into either the `hud_content` or `root_panel` control by doing the following:

```json
{
    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui_control_1@namespace_1.custom_ui_control_1": {}
                    },
                    {
                        "custom_ui_control_2@namespace_1.custom_ui_control_2": {}
                    }
                ]
            }
        ]
    }
}
```

Using a single entry point reduces the likelihood of UI breaking because if Mojang updated the `hud_content` control name, some custom UI may have broken. Using a single entry point also makes your UI easier to debug since you only need to account for one entry point.

##### Avoid Working in Vanilla Namespaces

If you are modifying large parts of the UI or are adding a large amount of custom UI, you should avoid working in the vanilla namespaced files where possible. You can do this by adding your custom UI file with a unique namespace to the UI Definition File. Remember, you can reference other elements in other namespaces by using the `element@namespace.element` syntax in the control definition when you need to merge your UI into an entry point. By adding your custom UI in a custom namespace, you are reducing the likelihood of a vanilla control name collision, which can cause issues. Additionally, like most other add-on systems, a namespace can support a prefix, such as `wiki:namespace` that can be referenced as `element@wiki:namespace.element`. A prefix can also help to avoid collisions with vanilla namespaces.

### Best Practices - Maximizing Performance

#### Maximizing Performance

In terms of FPS, JSON-UI is the second most costly add-on subsystem behind entities. Have you ever wondered why the opening the inventory can cut your FPS in half? The short answer is that JSON-UI is incredibly unoptimized, leading to lower FPS. Adding a lot custom UI can have the potential to add **significant overhead**, leading to persistent reduced in-game frame rates, long screen loading times, and general poor user experience.

##### Minimize the Number of Operators in the UI

Operators are used in the UI to evaluate conditions, perform math, and modify strings. These operators are useful for techniques such as conditional rendering, but using these **add a lot of overhead**. For example, if you have a variable `"$var": "(2 * (-1 * $number))"`, it is significantly more performant to simplify to `"$var": "(-2 * $number)"`. It is best to simplify expressions as much as possible, and remove unneeded expressions in order to speed up evaluation times as much as possible.

##### Minimize the Number of Bindings in the UI

Similar to operators, using many bindings **can also add significant overhead**. Part of the reason why the settings screen takes so long to open is because all of the toggles and options are linked to specific bindings, in which there are many. Removing bindings that do not contribute to function, or can be simplified are another fantastic way to increase performance.

##### Avoid Adding Unneeded Controls

Perhaps the best way to increase performance in JSON-UI is to delete unused or unnecessary controls. In this example, the child control `panel` isn't needed because it is an empty panel.

```json
{
    "element": {
        "type": "image",
        "texture": "textures/ui/Black",
        "controls": [
            {
                "panel": {
                    "type": "panel"
                }
            },
            {
                "label": {
                    "type": "label",
                    "text": "hello world"
                }
            }
        ]
    }
}
```

To fix this, you can either delete it from the UI tree or add `"ignored": true` to the `panel` control. Using `"ignored": true"` is the same as deleting it. The control and all child controls will not be evaluated in UI, leading to the same performance as if it was not there at all. **Using** `"visible": false` **does not have the same effect and the controls will still be evaluated.**

```json
{
    "element": {
        "type": "image",
        "texture": "textures/ui/Black",
        "controls": [
            {
                "label": {
                    "type": "label",
                    "text": "hello world"
                }
            }
        ]
    }
}
```

```json
{
    "element": {
        "type": "image",
        "texture": "textures/ui/Black",
        "controls": [
            {
                "panel": {
                    "type": "panel",
                    "ignored": true
                }
            },
            {
                "label": {
                    "type": "label",
                    "text": "hello world"
                }
            }
        ]
    }
}
```

Sometimes, you can simplify and consolidate multiple controls into a single element. For example, if you wanted to render a specific image based on the `#hud_title_text_string` being a specific number 1-5, you may think you should add 5 separate controls to be evaluated separately:

```json
{
    "image_template": {
        "type": "image",
        "texture": "$texture",
        "bindings": [
            {
                "binding_name": "#hud_title_text_string"
            },
            {
                "binding_type": "view",
                "source_property_name": "(#hud_title_text_string = $binding_text)",
                "target_property_name": "#visible"
            }
        ]
    },

    "image_1@image_template": {
        "$texture": "textures/wiki/ui/example_1",
        "$binding_text": "1"
    },

    "image_2@image_template": {
        "$texture": "textures/wiki/ui/example_2",
        "$binding_text": "2"
    },

    "image_3@image_template": {
        "$texture": "textures/wiki/ui/example_3",
        "$binding_text": "3"
    },

    "image_4@image_template": {
        "$texture": "textures/wiki/ui/example_4",
        "$binding_text": "4"
    },

    "image_5@image_template": {
        "$texture": "textures/wiki/ui/example_5",
        "$binding_text": "5"
    }
}
```

Taking a more thoughtful approach, this can be significantly simplified into a single control with fewer operators, bindings, and controls overall.

```json
{
    "image": {
        "type": "image",
        "texture": "#texture",
        "bindings": [
            {
                "binding_name": "#hud_title_text_string"
            },
            {
                "binding_type": "view",
                "source_property_name": "(((#hud_title_text_string * 1) > 0) and ((#hud_title_text_string * 1) < 6))",
                "target_property_name": "#visible"
            },
            {
                "binding_type": "view",
                "source_property_name": "('textures/wiki/ui/example_' + #hud_title_text_string)",
                "target_property_name": "#texture"
            }
        ]
    }
}
```

Overall, in order to improve performance of the UI, it is important to understand what exactly you are trying to do and make adjustments that fall in line with these general guidelines as much as possible. Leaving a single control unoptimized likely won't make much of a noticeable difference. However when you start leaving many controls unoptimized, performance may start to suffer on top of an already unoptimized UI system.

### Type Conversion

There are multiple instances where a data needs to be converted into another type due to some properties only allowing specific data types.
This can range from converting strings to numbers and vice-versa.

#### String to Number

The following code will create a label that will contain a string data at which will get turned into number.

**File:** `RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#str": "10",
        // You don't need to necessarily turn this into a binding
        // property but it alleviate problems later on the line.
        "#float": 1.0
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "(#str * 1)",
            "target_property_name": "#integer"
        },
        {
            "binding_type": "view",
            "source_property_name": "(#str * #float)",
            "target_property_name": "#float"
        },
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #integer)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

By doing arithmetic operation on strings (except addition), you convert a string into a number.

**Notes:**

- Instances of strings that is alphanumeric (like `a123`) will not return `123`.
- Adding a string and float (like `'abc' + 1.2`) will not produce anything.
- It is not possible to directly display floats—refer to [this](#float-to-string) part of the documentation.

#### Number to String

The following code will create a label that will contain a string number at which will get turned into string.

**File:** `RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#num": 10
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #num)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

Doing addition between string and a number will always result a string consisting the combined string and number. In this case, the string is the `'Result: '`.

**Notes:**

- You cannot combine a string and a float, it will produce nothing.

#### Float to String

The following code will create a label that will contain a float data at which will get turned into string.

> **Tip:** There is no float to number because floats are a sub-child of numbers, so floats are already numbers by itself.

**File:** `RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#float": 6.7
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "(0 + (#float > 0) + (#float > 1) + (#float > 2) + (#float > 3) + (#float > 4) + (#float > 5) + (#float > 6) + (#float > 7) + (#float > 8) + (#float > 9))",
            "target_property_name": "#integer"
        },
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #integer)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

It is not feasible to just add a string and a float as that will produce nothing. Therefore, the binding need to guess where the float lies on between the number 1 to 10.

In this process, it also limits itself into only support floats between 1 to 10 and; the output will not include the decimal number. So in this context, it will only output `6`, not `6.7`.

**Notes:**

- There is a way to include the decimal but, it requires a more complex expression.
- The code seen is the simplified version of the concept, there is much more better ways of doing this process.
- This is great if you know the range of your number reference, otherwise, you will need to guess.

#### Boolean to Number

The following code will create a label that will contain a boolean data at which will get turned into number.

**File:** `RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#bool": true,
        "#hahasixseven": false
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "(#bool + #hahasixseven)",
            "target_property_name": "#integer"
        },
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #integer)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

Any arithmetic operations done between booleans and numbers will always result a number. Internally, `true` is recognized as 1, and `false` is 0. The `boolean` can be an expression as long as it results as a boolean.

---

## Part 3: Tutorials

### Adding HUD Elements

In this tutorial, you will learn how to add elements to the hud screen.

#### Overview

The hud screen, which is shown the majority of the time in the game, displays critical information for the player. There are plenty of times you'll want to add elements onto this screen, such as pop-up text after completing certain events, a stamina bar showing how much energy the player has, a speedometer showing the player's speed, and much more!

To add an element you've created onto the hud screen, you'll need to use the `modification` parameter to add a new `control` (element) to the `root_panel`. The root panel is a panel type element which contains nearly all of the elements displayed on the hud.

#### Individual Elements

The following code creates an image element that displays a black square at the top of the screen, creates a label element which displays the text "hud text" at the top-right of the screen, and performs a modification to the `root_panel` which adds the image and label elements to the hud screen.

**File:** `RP/ui/hud_screen.json`

```json
"hud_square": {
	"type": "image",
	"texture": "textures/ui/Black",   // vanilla texture
	"anchor_from": "top_middle",
	"anchor_to": "top_middle",
	"size": [ 64, 64 ],
	"offset": [ 0, 4 ]
},

"hud_text": {
	"type": "label",
	"text": "hud text",
	"anchor_from": "top_right",
	"anchor_to": "top_right",
	"offset": [ -4, 4 ]
},

"root_panel": {
	"modifications": [
		{
			"array_name": "controls",
			"operation": "insert_front",
			"value": [
				{ "hud_square@hud.hud_square": {} },
				{ "hud_text@hud.hud_text": {} }
			]
		}
	]
},
```

All of the elements added to the hud screen are listed out in the `value` section of the root panel `modifications`. The namespace specified in the added elements (e.g. `@hud.hud_square`) can be changed if adding elements which exist in another namespace. If the `hud_square` element was created in the scoreboards.json UI page under the `scoreboard` namespace, for example, you would put `@scoreboard.hud_square` when adding the element to the root panel.

#### Combined Elements

It is often helpful for organizational purposes to not add many elements to the root panel individually. The following code wraps the previously defined `hud_square` and `hud_text` elements (not shown) in a panel element called `hud_elements_panel` and then adds that element to the root panel of the hud screen. Effect is the same as the Individual Elements code.

**File:** `RP/ui/hud_screen.json`

```json
"hud_elements_panel": {
	"type": "panel",
	"controls": [
		{ "hud_square@hud_square": {} },
		{ "hud_text@hud_text": {} }
	]
},

"root_panel": {
"modifications": [
{
"array_name": "controls",
"operation": "insert_front",
"value": [
{ "hud_elements_panel@hud.hud_elements_panel": {} }
]
}
]
},

```

The `hud_elements_panel` does not have its size parameter directly defined so that it will inherit its parent's (`root_panel`) size. This allows child anchoring, % size, etc. to work relative to the hud screen.

### Aseprite Animations

#### Introduction to Aseprite

[Aseprite](https://www.aseprite.org/) is a paid pixel art application specifically designed for creating skins and resource packs with ease.
It offers a wide array of tools, extensive documentation, and tutorials, catering to artists of all skill levels.
Its source code can be compiled for free personal use.

[LibreSprite](https://libresprite.github.io/) is a free and open-source alternative to Aseprite.
It is a fork of the last open-source licensed version of Aseprite, and this tutorial can also be followed using LibreSprite.

#### Creating an Animation in Aseprite

Suppose you have a series of frame images named "frameimage" with sequential numbers from 1 to 5.
Import the first image, and Aseprite will automatically recognize the other images with the same name but different numbers.
It will then place them in the correct order and create an animation.

```text
frameimage1.png
frameimage2.png
frameimage3.png
frameimage4.png
frameimage5.png
```

Use the arrow keys to navigate through all frames and the "Enter" key to play or pause the animation.
Press the "Tab" key to open the timeline and select individual frames.
Right-click a frame in the timeline to access various settings.

To export the animation, use the shortcut "Ctrl + E" or navigate to "File" -> "Export to Sprite Sheet".
In the output settings, select the Output file and the JSON Data.
You'll see a dropdown menu with Hash and Array options.
Ensure the Array option is selected, or the export will not work properly.

You should now have two files: the SpriteSheet image and a JSON file.
Ensure both files have the same name but different extensions.

#### Using Aseprite Animations in JSON UI

The `aseprite_flip_book` animation type can only be used for the `uv` property in an element of the type `image`.

**File:** `RP/ui/example_file.json`

```json
{
    "image_element": {
        "type": "image",
        "texture": "textures/wiki/ui/my_sprite_file",
        "uv_size": [32, 32],
        "uv": "@example_namespace.image_uv_animation"
    },

    "image_uv_animation": {
        "anim_type": "aseprite_flip_book",
        "initial_uv": [0, 0]
    }
}
```

Set the `texture` field to the path of the exported files without the extension.
The `uv_size` field should be set to the width and height of a single frame.

### Buttons and Toggles

#### Introduction

> **Warning:** This page is intended for people with a basic understanding of JSON-UI, you may check the JSON UI Documentation if you haven't already.

Creating custom buttons or toggles is a common question regarding JSON-UI. This guide explains how they work and provides step-by-step instructions for creating them.

For this tutorial, we will use the existing vanilla buttons and toggles for simplicity.

##### Toggles

In this example, we will reference `ui/ui_template_toggles.json`

**File:** `RP/ui/your_file.json`

```json
{
  "our_toggle@common_toggles.light_text_toggle": {
    "size": [
      64,
      32
    ],
    "$button_text": "Click me!",
    "$toggle_name": "wiki_toggle", // Required, but it has no effect unless a hardcoded toggle name is used.
    "$toggle_view_binding_name": "wiki_toggle_state" // The toggle name that allows us to retrieve data.
  }
}
```

And that's it! You now have a working toggle. You can test it by adding it to any screen.

Additionally, you can utilize toggles to control the visibility of UI elements.

**File:** `RP/ui/your_file.json`

```json
{
  "our_toggle@common_toggles.light_text_toggle": {
    "size": [
      64,
      32
    ],
    "$button_text": "Click me!",
    "$toggle_name": "wiki_toggle", // Required, but it has no effect unless a hardcoded toggle name is used.
    "$toggle_view_binding_name": "wiki_toggle_state" // The toggle name that allows us to retrieve data.
  },
  "our_image": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [
      16,
      16
    ],
    "offset": [
      0,
      20
    ],
    "bindings": [
      {
        "binding_type": "view",
        "source_control_name": "wiki_toggle_state", // // The toggle name specified in the $toggle_view_binding_name
        "source_property_name": "#toggle_state", // The binding data that returns the toggle state as a boolean value
        "target_property_name": "#visible"
      }
    ]
  }
}
```

##### Buttons

Generally, buttons have limited functionality, as they are primarily used in hardcoded instances, such as navigating to a screen or opening a dialog.

In this example, we will reference `ui/ui_template_buttons.json`

**File:** `RP/ui/your_file.json`

```json
{
  "our_button@common_buttons.light_text_button": {
    "size": [
      64,
      32
    ],
    "$button_text": "Click me!",
    "$pressed_button_name": "button.menu_exit" // Required, you can put in any global button names or hardcoded button names.
  }
}
```

And that's it! You now have a working button, clicking on it exits you to the current screen you're in. You can test it by adding it to any screen.

#### Advanced Buttons and Toggles

##### Hover Text

In order to make buttons that shows a text when you hover into it, we will need to use **Content Buttons**.

In this example, we will reference `ui/ui_template_buttons.json` and `ui/ui_common.json`

**File:** `RP/ui/your_file.json`

```json
{
  "our_button@common_buttons.light_content_button": {
    "size": [
      18,
      18
    ],
    "$button_content": "namespace.our_button_content_panel", // Reference our content element.
    "$pressed_button_name": "button.menu_exit" // Required, you can put in any global button names or hardcoded button names.
  },
  "our_button_content_panel": {
    "type": "panel",
    "controls": [
      {
        "our_image": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            16,
            16
          ]
        }
      },
      {
        // You can use any element but we'll just use the hover text when you hover an item in-game.
        "our_hover_text@common.hover_text": {
          "ignored": "$default_state", // Required, this will make the element not visible if the button is in a default state or isn't hovered.
          "property_bag": {
            "#hover_text": "" // You can put your text here. It doesn't support localizing so if that's what you are looking to do, create a custom hover text.
          }
        }
      }
    ]
  }
}
```

##### Play Animation

If you want to play an animation when you click a button, you have to use `$pressed_button_name` in your animation's `play_event` property.

For example:

**File:** `RP/ui/your_file.json`

```json
{
    "example_animation": {
        "anim_type": "offset",
        "easing": "linear",
        "duration": 2,
        "from": [
            0,
            0
        ],
        "to": [
            -50,
            0
        ],
        "play_event": "button.example_button_id"
    },
    "example_button@common_buttons.light_text_button": {
        "$pressed_button_name": "button.example_button_id", // use this button id in play_event property of your animation
        "$button_text": "Play Animation",
        "size": [
            80,
            20
        ]
    },
    "example_label": {
        "type": "label",
        "text": "Example Text",
        "anims": [
            "@namespace.example_animation" // add your animation here
        ],
        "anchor_from": "top_right",
        "anchor_to": "top_right"
    }
}
```

### Dynamic Content Generation

> **Warning:** This tutorial assumes that you have a basic understanding of the structure of JSON-UI and have familiarity with bindings and collections. If you aren't familiar, you may check out General JSON UI Guides and JSON UI Documentation first.
>
> You also need to know how to add elements to a screen's entry point to use this code. Refer to Adding HUD Elements.

#### Introduction

JSON UI allows dynamic generation of UI elements through the use of factories and grids. This is useful when you don't know how many elements the UI should have beforehand. This tutorial focuses on the use of both factories and grids.

> **Info:** Throughout this tutorial, the terms **"control"** and **"element"** are used synonymously.

#### Factories

A factory generates UI elements specified in its `control_name` or `control_ids` properties.
- **Invocation:** Many of the vanilla factories are invoked natively by the engine. Alternatively, factories can be invoked manually by overriding the `#collection_length` property.
- **Data Binding:** For the use of `#collection_length`, the factory must reside within a collection-supporting container (e.g., `collection_panel` or `stack_panel`). The value can either be an `int` or a `string[]` based on the implementation of the factory.

##### Key properties

###### `name`

**Type:** `string`

**Description:** The unique identifier for the factory. This is critical for factories natively invoked by the engine, though custom factories can use any arbitrary string.

###### `control_name`

**Type:** `string`

**Description:** Reference to the control to be generated by the factory.

###### `control_ids`

**Type:** `Object`

**Description:** An object mapping arbitrary string keys to the references of the controls to be generated. Used when generating multiple distinct controls. Must remain unchanged for natively invoked factories.

###### `factory_variables`

**Type:** `string[]`

**Description:** List of variables that should be passed to the controls generated by the factory.

###### `max_children_size`

**Type:** `int`

**Description:** Maximum number of controls to be generated.

##### Usage

###### Using `control_name`:

In this case, `#collection_length` must be overridden with an `int` value. This is the number of elements that will be generated.

**File:** `RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_factory": {
    "type": "stack_panel",
    "size": [ "100%cm", "100%c" ],
    "factory": { // Defined in a stack_panel (Supports collection)
      "name": "hud_apple_factory",
      "control_name": "hud.hud_apple" // Reference to hud_apple
    },
    "bindings": [
      {
        "binding_name": "#hud_title_text_string",
        "binding_name_override": "#count"
      },
      {
        "binding_type": "view",
        "source_property_name": "(#count - 'Count:' + 0)", // Gets the int value
        "target_property_name": "#collection_length" // Overriding #collection_length
      }
    ]
  }
}
```

Here, an integer value is sent through the title as `Count:{value}` that indicates the number of elements to generate. The bindings listed above first fetch the title string and store it in `#count`. Then, `#count - 'Count:'` gets the `int` value and `#collection_length` is overridden with this value.
**Note:** `+ 0` sets a default value of 0 if the string is empty.

**Expected result (for title `Count:3`):** Generates 3 stacked instances of `hud_apple` inside the `stack_panel`.

###### Using `control_ids`:

In this case, `#collection_length` must be overridden with an array of strings. The strings are the keys defined in `control_ids`. There's not much freedom with this approach as there is no way to manipulate arrays in JSON UI. Instead, we can pre-define some arrays within the `property_bag` and choose from them. The elements will be generated in the order specified in the array.

**File:** `RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "hud_label": {
    "type": "label",
    "text": "Apple!",
    "shadow": true
  },

  "apple_factory": {
    "type": "stack_panel",
    "size": [ "100%cm", "100%c" ],
    "factory": {
      "name": "hud_apple_factory",
      "control_ids": {
        "apple": "hud.hud_apple", // An arbitrary name mapped to the reference of a control
        "label": "hud.hud_label"
      }
    },
    "property_bag": {
      // Some pre-defined arrays
      "#list1": [ "apple", "label" ],
      "#list2": [ "label", "apple" ]
    },
    "bindings": [
      {
        "binding_name": "#hud_title_text_string",
        "binding_name_override": "#choice"
      },
      {
        "binding_type": "view",
        "source_property_name": "('#list' + #choice)", // Constructing key name
        "target_property_name": "#collection_length"
      }
    ]
  }
}
```

Here, we have defined two controls in `control_ids` and two arrangements of these controls as `#list1` and `#list2`. In the bindings, we fetch the title string and store it in `#choice`, which is an integer representing the list to be selected. Then using `('#list' + #choice)`, we construct the name of the list and that list is then overridden to `#collection_length`.

**Expected result (for title `1` and `2`):** Generates `[apple, diamond, apple]` for title `1`, or `[diamond, apple, diamond]` for title `2`.

###### Factory (Extra):

You can define factories directly using `"type": "factory"` as well. These factories are always invoked natively by the engine. However, it is possible to define these factories in the ways discussed above we can also modify the control references to generate custom elements instead.

**File:** `RP/ui/server_form.json`

```json
{
  "main_screen_content": { // Vanilla code from server_form.json
    "type": "panel",
    "size": [0, 0],
    "controls": [
      {
        "server_form_factory": { // Name of control here acts as the factory name and thus should remain unchanged
          "type": "factory",
          "control_ids": {
            "long_form": "@server_form.long_form",
            "custom_form": "@server_form.custom_form"
          }
        }
      }
    ]
  }
}
```

#### Grids

Grids generate and arrange UI elements in a grid layout. The elements are generated from a template control specified in its `grid_item_template` property. We can either generate a fixed number of elements by defining `grid_dimensions` or a variable number by overriding its `#maximum_grid_items` binding or `maximum_grid_items` property.

##### Key properties

###### `grid_dimensions`

**Type:** `Vector [columns, rows]`

**Description:** Number of columns and rows the grid should have. Can generate a maximum of `columns × rows` elements.

###### `grid_dimension_binding`

**Type:** `string`

**Description:** Binding name that provides dimensions for the grid. Only takes hardcoded bindings.

###### `grid_item_template`

**Type:** `string`

**Description:** Reference to the control to be generated by the grid.

###### `grid_rescaling_type`

**Type:** `enum`

**Description:** Can be `none`, `horizontal`, `vertical`.

###### `maximum_grid_items`

**Type:** `int`

**Description:** Maximum number of controls to be generated. Corresponding binding `#maximum_grid_items`.

###### `grid_position`

**Type:** `Vector [row, column]`

**Description:** Position of a control inside a grid.

> **Danger:** Try not to use `vertical` as the value of `grid_rescaling_type`. It may crash your game.

##### Usage

> **Info:** Grids typically have a default size of `["100%c", "100%c"]`. It is ideal to keep the height dynamic (`100%c`). If a fixed height is applied, generated elements may overlap if the height is too small, or have unintended gaps if the height is too large.

###### Using `grid_dimensions`:

It is recommended not to override the `size` property in this case, as some elements can go outside the grid bounds and mess up the layout.

**File:** `RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_grid": {
    "type": "grid",
    "grid_dimensions": [3, 3],
    "grid_item_template": "hud.hud_apple"
  }
}
```

**Expected result:** Generates a 2x3 grid (6 total `hud_apple` elements).

###### Overriding `#maximum_grid_items`:

For this to work properly, you have to modify the width of the grid. This is because the number of columns in this case will be `floor( width of grid / width of template control )`. Moreover, we need to set `grid_rescaling_type` to `horizontal`. Then we have to override `#maximum_grid_items` through bindings, or alternatively, define the `maximum_grid_items` property.

**File:** `RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_grid": {
    "type": "grid",
    "size": [160, "100%c"], // floor(160 / 32) = 5; Meaning the grid will have 5 columns
    "grid_item_template": "hud.hud_apple",
    "grid_rescaling_type": "horizontal",
    "bindings": [
      {
        "binding_name": "#hud_title_text_string",
        "binding_name_override": "#count"
      },
      {
        "binding_type": "view",
        "source_property_name": "(#count - 'Count:' + 0)", // Gets the int value
        "target_property_name": "#maximum_grid_items" // Overriding #maximum_grid_items
      }
    ]
  }
}
```

Here, an integer value is sent through the title as `Count:{value}` that indicates the number of elements to generate. The bindings listed above first fetch the title string and store it in `#count`. Then, `#count - 'Count:'` gets the `int` value and `#maximum_grid_items` is overridden with this value.

**Expected result (for title `Count:15`):** Generates 15 `hud_apple` elements flowing across columns determined by `floor(grid_width / template_width)`.

##### Grid Position

There might be situations where you'd want to manually add controls to the grid instead of generating them from a template. With the `grid_position` property you can place your control anywhere on the grid.

###### Usage

Let's say we have a grid with 2 columns and 2 rows and we want to place our controls in this way-

```text
+-----------------------+-----------------------+
| [0, 0] - 0 (Apple)    | [0, 1] - 1 (Empty)    |
+-----------------------+-----------------------+
| [1, 0] - 2 (Empty)    | [1, 1] - 3 (Apple)    |
+-----------------------+-----------------------+
```

The format `[row, column]` indicates the placement within the grid, where the first integer is the row index and the second integer is the column index. The following integer is the index it takes inside the grid for a defined collection.

**The code:**

**File:** `RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_grid": {
    "type": "grid",
    "size": ["100%c", "100%c"], // Define it explicitly to avoid layout issues
    "grid_dimensions": [2, 2],
    "controls": [
      {
        "apple_1@hud.hud_apple": {
          "grid_position": [0, 0]
        }
      },
      {
        "apple_2@hud.hud_apple": {
          "grid_position": [1, 1]
        }
      }
    ]
  }
}
```

**Expected result:** Places one `hud_apple` at `[0, 0]` and another at `[1, 1]` inside the 2x2 grid.

#### Useful Information

- When used with a collection, Factories and Grids automatically index generated elements.
- Generated elements can access outside bindings via `source_control_name`, but outside elements cannot access bindings from generated elements.
- Invisible elements inside a Grid still occupy physical space, which can leave unintentional gaps in your UI.
- In Grids, animations linked with the `next` property can appear bugged. After the first animation, the duration divides among the grid elements, causing subsequent animations to speed up. (`flip_book` animations are the only exception).

### Modifying Server Forms

#### Introduction

> **Warning:** This page is intended for people with a basic understanding of JSON-UI, you may check the JSON UI Documentation if you haven't already.

When editing server forms, it's important to make sure they're compatible with each other. This tutorial will show you how to do just that.

In this tutorial, we will be implementing this inside the `ui/server_form.json`.

##### Action Form

First we need to modify the controls of `main_screen_content` in order to add our custom made one.

**File:** `RP/ui/server_form.json`

```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

You can do this multiple times but it's advised to do it once since we can just reference a main panel inside `"long_form"` which contains all our custom made forms.

**File:** `RP/ui/server_form.json`

```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          },
          {
            "wiki_server_form_factory_2": { // Name can be anything but cannot be the same as "server_form_factory" or same as the sibling element
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel_2"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

Now we need to define the element `"our_long_form_panel"` which contains our all custom made forms.

**File:** `RP/ui/server_form.json`

```json
{
  "our_long_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_long_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the action form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_long_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

If you've tried this, you might notice it overlaps with the normal action form. To fix this, we need to define the binding in the normal long form as well.

**File:** `RP/ui/server_form.json`

```json
{
  "long_form": {
    "modifications": [
      {
        "array_name": "bindings",
        "operation": "insert_back",
        "value": [
          {
            "binding_name": "#title_text"
          },
          {
            "binding_type": "view",
            "source_property_name": "((#title_text - 'wiki_form:') = #title_text)", // We need to define the title we added on $title_needs_to_contain
            // By the way, you can also put the title of your forms as much as you want like this -> (#title_text - 'form_1' - 'form_2' - 'form_3')
            "target_property_name": "#visible"
          }
        ]
      }
    ]
  },
  "our_long_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_long_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the action form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_long_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

And there you have it, now it shows an image of an apple without it overlapping with the normal long form.

##### Modal Forms

Editing the modal forms is the same as editing long form but we need to modify multiple things. Modal Forms are called Custom Forms inside `server_form.json`.

First we need to modify the controls of `main_screen_content` in order to add our custom made one.

**File:** `RP/ui/server_form.json`

```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

You can do this multiple times but it's advised to do it once since we can just reference a main panel inside `"custom_form"` which contains all our custom made forms.

**File:** `RP/ui/server_form.json`

```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          },
          {
            "wiki_server_form_factory_2": { // Name can be anything but cannot be the same as "server_form_factory" or same as the sibling element
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel_2",
                  "custom_form": "@server_form.our_custom_form_panel_2"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

Now we need to define the element `"our_custom_form_panel"` which contains our all custom made forms.

**File:** `RP/ui/server_form.json`

```json
{
  "our_custom_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_custom_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the modal form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_custom_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

If you've tried this, you might notice it overlaps with the normal modal form. To fix this, we need to define the binding in the normal custom form as well.

**File:** `RP/ui/server_form.json`

```json
{
  "custom_form": {
    "modifications": [
      {
        "array_name": "bindings",
        "operation": "insert_back",
        "value": [
          {
            "binding_name": "#title_text"
          },
          {
            "binding_type": "view",
            "source_property_name": "((#title_text - 'wiki_form:') = #title_text)", // We need to define the title we added on $title_needs_to_contain
            // By the way, you can also put the title of your forms as much as you want like this -> (#title_text - 'form_1' - 'form_2' - 'form_3')
            "target_property_name": "#visible"
          }
        ]
      }
    ]
  },
  "our_custom_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_custom_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the modal form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_custom_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

And there you have it, now it shows an image of an apple without it overlapping with the normal custom form.

### Preserving Title Texts

In this tutorial, you will learn how to create a robust and reusable UI component that preserves binding data. The element will listen for incoming data (like a title or subtitle) and only update its display when that data contains a specific keyword, ignoring all other data.

#### Overview

Passing data to the UI via titles, subtitles, or scoreboards is a very common technique. However, you often need a UI element to only react to specific information, not every single title command that is run.

This guide demonstrates how to build a component that "listens" for a keyword. When it sees it, it saves the associated text and displays it. The key is creating a component that is self-contained and can be used multiple times on the same screen without conflicts.

The old methods for this often had bugs or used `global` variables, which is not ideal for reusable components. The method below uses a **`property_bag`** to ensure each component instance has its own local "memory", making it truly modular.

#### The Reusable Component

The following JSON creates a `label` element that is controlled by a hidden child panel. This panel handles all the logic for detecting the keyword, saving the text, and making it available to the parent label.

##### The Code

This code can be placed in any UI screen file, such as `hud_screen.json`.

**File:** `RP/ui/hud_screen.json`

```json
"preserved_title_display": {
    "$update_string": "update",
    "type": "label",
    "text": "#text",
    "controls": [
        {
            "data_control": {
                "type": "panel",
                "size": [0, 0],
                "property_bag": {
                    "#preserved_text": ""
                },
                "bindings": [
                    {
                        "binding_name": "#hud_title_text_string"
                    },
                    {
                        "binding_name": "#hud_title_text_string",
                        "binding_name_override": "#preserved_text",
                        "binding_condition": "visibility_changed"
                    },
                    {
                        "binding_type": "view",
                        "source_property_name": "(not (#hud_title_text_string = #preserved_text) and not ((#hud_title_text_string - $update_string) = #hud_title_text_string))",
                        "target_property_name": "#visible"
                    }
                ]
            }
        }
    ],
    "bindings": [
        {
            "binding_type": "view",
            "source_control_name": "data_control",
            "source_property_name": "(#preserved_text - $update_string)",
            "target_property_name": "#text"
        }
    ]
}
```

##### How It Works

This component is divided into two main parts: the visible **`label`** (`preserved_title_display`) and a hidden **`panel`** (`data_control`) that acts as the brain.

###### The `data_control` Logic

This invisible panel does all the heavy lifting.

1.  **`property_bag`**: This is the key to making the component reusable.

    - `"#preserved_text": ""` creates and initializes a **local variable** called `#preserved_text`.
    - Because it's not `global`, every instance of `preserved_title_display` gets its own private `#preserved_text`, so they don't interfere with each other. This fixes the major flaw in older methods.

2.  **`visibility_changed` Binding**: This binding is the trigger for saving data. When the `data_control` panel's visibility changes, it instantly copies the current title (`#hud_title_text_string`) into our local `#preserved_text` variable.

3.  **Visibility Condition**: This binding makes the panel "flicker" (become visible for a single frame) only when the right conditions are met. Both must be true:

    - `not (#hud_title_text_string = #preserved_text)`: Is the incoming title **different** from the one we already have saved? (Prevents running on the same title).
    - `not ((#hud_title_text_string - $update_string) = #hud_title_text_string)`: Does the incoming title **contain** our keyword (`$update_string`)?

When a new title with the keyword arrives, the panel becomes visible, `visibility_changed` fires and saves the text, and then the visibility condition immediately becomes false again, hiding the panel.

###### The `preserved_title_display` Binding

The main label element has a simple job. It just reads the text from its child `data_control`.

- `"source_control_name": "data_control"`: Tells the label to look at its child for data.
- `source_property_name`: `(#preserved_text - $update_string)`: It takes the text saved in our local `#preserved_text` variable and removes the keyword (`$update_string`) before displaying it.

This creates a clean, efficient, and fully reusable component for your UI.
