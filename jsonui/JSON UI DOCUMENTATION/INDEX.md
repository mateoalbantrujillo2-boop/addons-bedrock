# JSON UI Documentation Index

Complete reference for Minecraft Bedrock JSON UI (excluding Legacy properties and elements).

## UI Elements

- [Element Types](<./UI Elements/Elements_types.md>) — Active element types and their allowed property sets.

## Properties

- [Control](./Properties/control.md) — Base control properties (`visible`, `enabled`, `layer`, `alpha`, `controls`, `anims`, `variables`, `modifications`, `property_bag`, etc.).
- [Layout](./Properties/layout.md) — Positioning and sizing (`size`, `offset`, `anchor_from`, `anchor_to`, `draggable`, etc.).
- [Data Binding](./Properties/data_binding.md) — `bindings` array and Binding Object fields.
- [TTS](./Properties/tts.md) — Text-to-Speech properties (`tts_name`, `tts_control_header`, `tts_toggle_on`, etc.).
- [Stack Panel](./Properties/stack_panel.md) — `orientation`.
- [Collection](./Properties/collection.md) — `collection_name`.
- [Grid](./Properties/grid.md) — `grid_dimensions`, `maximum_grid_items`, `grid_item_template`, etc.
- [Text](./Properties/text.md) — Label/text styling (`text`, `color`, `font_size`, `font_type`, `text_alignment`, etc.).
- [Sprite](./Properties/sprite.md) — Image/texture properties (`texture`, `uv`, `uv_size`, `nineslice_size`, `tiled`, `clip_direction`, etc.).
- [Input](./Properties/input.md) — `button_mappings` and Button Mapping Object fields.
- [Focus](./Properties/focus.md) — Focus navigation, containers, and magnet properties.
- [Sound](./Properties/sound.md) — `sound_name`, `sound_volume`, `sound_pitch`, `sounds`.
- [Button](./Properties/button.md) — Button state controls (`default_control`, `hover_control`, `pressed_control`, `locked_control`).
- [Toggle](./Properties/toggle.md) — Toggle states, radio groups, and toggle collection properties.
- [HardCoded Toggles](./Properties/hardcoded_toggles.md) — Required/default navigation tabs and toggles in settings and inventory.
- [Dropdown](./Properties/dropdown.md) — `dropdown_name`, `dropdown_content_control`, `dropdown_area`.
- [Text Edit](./Properties/text_edit.md) — Edit box properties (`text_box_name`, `max_length`, `text_type`, etc.).
- [Slider](./Properties/slider.md) — Slider tracks, buttons, steps, and direction.
- [Slider Box](./Properties/slider_box.md) — Slider handle state controls.
- [Scroll View](./Properties/scroll_view.md) — Scrollbar track/box references, speed, and gesture controls.
- [Custom Render](./Properties/custom_render.md) — `renderer` enum, renderer descriptions, and renderer-specific properties.
- [Screen](./Properties/screen.md) — Screen-level rendering, input, and lifecycle flags.
- [Selection Wheel](./Properties/selection_wheel.md) — Selection wheel radii, slices, and button mappings.

## Properties Additional Information

- [Anchor Properties](<./Properties Additional Information/anchor_properties.md>) — How `anchor_from` and `anchor_to` work together.
- [Variables Property](<./Properties Additional Information/variables_property.md>) — Conditional `variables` blocks and `requires` syntax.

## Property Bag

- [Property Bag](<./Property Bag/property_bag.md>) — Hardcoded `property_bag` keys by renderer and control type.

## Animations

- [Animations](./Animations/animations.md) — Animation properties (`anim_type`, `duration`, `easing`, `from`, `to`, `next`, etc.).

## Global Variables

- [Global Variables](<./Global Variables/global_variables.md>) — Built-in `$...` platform, device, and state variables.

## Hardcoded

- [Hardcoded Hyperlinks](./Hardcoded/hyperlinks.md) — Allowed URLs for `#hyperlink`.
- [Hardcoded Button IDs](./Hardcoded/button_ids.md) — General, per-screen, and other hardcoded button IDs.
- [Hardcoded Collection Names](./Hardcoded/collection_names.md) — Per-screen hardcoded collection names.
- [Hardcoded Binding Names](./Hardcoded/binding_names.md) — Per-screen, screen-dependent, and other hardcoded binding names.

## Settings

- [Settings - Sliders](./Settings/sliders.md) — Hardcoded sliders and bindings in `ui/settings_screen.json`.
- [Settings - Toggles](./Settings/toggles.md) — Hardcoded toggles and bindings in `ui/settings_screen.json`.
- [Settings - Text Boxes](./Settings/text_boxes.md) — Hardcoded text boxes and bindings in `ui/settings_screen.json`.

## Item ID Aux

- [Item ID Aux](<./Item ID Aux/item_id_aux.md>) — `#item_id_aux` examples and `Aux = ID * 65536` calculation formula.

## Related Sections

- [JSON UI Documentation Hub](../INDEX.md)
- [General JSON UI Guides](../General/INDEX.md)
- [Tutorials](../Tutorials/INDEX.md)
