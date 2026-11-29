# Referencia: Texto, Sprites, Custom Render, Animaciones y TTS

> Propiedades de `Text`, `Sprite`, `Custom Render` (renderers y propiedades específicas), `Animations` y `TTS`.

## Text

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| text | string |  | Text content |
| color | Vector [r, g, b] | `[1.0, 1.0, 1.0]` | Text color. RGB value from 0.0 to 1.0 |
| locked_color | Vector [r, g, b] |  | Text color when a parent has `enabled: false` |
| shadow | boolean | `false` | Text shadow |
| hide_hyphen | boolean | `false` | Hide hyphen caused by word breaking |
| notify_on_ellipses | string[] |  | Array of names of the controls to notify when text gets or loses ellipses |
| enable_profanity_filter | boolean | `false` | If "bad" words should be censored |
| locked_alpha | float |  | Alpha/transparency of label when a parent has `enabled: false` |
| font_size | enum | `normal` | Size of the text. <br> Possible values: <br> `small` <br> `normal` <br> `large` <br> `extra_large` |
| font_scale_factor | float | `1.0` | Scale of the text |
| localize | boolean | `false` | If `text` should be able to be translated |
| line_padding | number |  | Space between lines |
| font_type | enum | `default` | Font of the text. <br> Possible values: <br> `default` <br> `rune` <br> `unicode` <br> `smooth` <br> `MinecraftTen` <br> or any other custom font |
| backup_font_type | enum | `default` | Font used if `font_type` didn't work |
| text_alignment | enum |  | Text alignment direction. If it's not defined it will adjust automatically based on `anchor_from` and `anchor_to` |

### Legacy (no longer works)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| wrap | boolean | `false` | Break text into lines if text is bigger than width of the element |
| clip | boolean | `false` |  |

Use of `notify_on_ellipses`. Mostly used with hardcoded texts.

**Archivo:** `RP/ui/example_file.json`

```json
{
  "label": {
    ...
    "notify_on_ellipses": [
      "my_button"
    ]
  },

  "my_button": {
    ...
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

## Sprite

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| texture | string |  | Image path starting from pack root. (e.g. `"textures/ui/White"`) |
| allow_debug_missing_texture | boolean | `true` | Display the missing_texture if the texture is not found |
| uv | Vector [u, v] |  | Start position of the texture mapping |
| uv_size | Vector [width, height] |  | Size of the texture mapping |
| texture_file_system | string | `InUserPackage` | Source to get the texture. <br> Possible values: <br> `InUserPackage` <br> `InAppPackage` <br> `RawPath` <br> `RawPersistent` <br> `InSettingsDir` <br> `InExternalDir` <br> `InServerPackage` <br> `InDataDir` <br> `InUserDir` <br> `InWorldDir` <br> `StoreCache` <br> Usage is Unknown |
| nineslice_size | int or Vector [x0, y0, x1, y1] |  | 9-slice. A method that divides an texture into 9 pieces. When resized the corners will stay in place and the rest will stretch |
| tiled | boolean or enum |  | If the texture will tile when the size of the UI element is bigger than the texture size. <br> Possible values: <br> `true`/`false` <br> `x` <br> `y` |
| tiled_scale | Vector [sX, sY] | `false` | Scale of the tile textures |
| clip_direction | enum |  | Start point position for the `clip_ratio`. If `down`, the image will begin to appear from the bottom. <br> Possible values: <br> `left` <br> `right` <br> `up` <br> `down` <br> `center` |
| clip_ratio | float |  | How much to clip. From 0.0 to 1.0 |
| clip_pixelperfect | boolean |  | If the clip should try to be the most pixel accurate possible |
| keep_ratio | boolean | `true` | Keep ratio when resizing image |
| bilinear | boolean | `false` | Use the bilinear function when resizing the image |
| fill | boolean | `false` | Stretch the image to the size |
| $fit_to_width | boolean |  |  |
| zip_folder | string |  |  |
| grayscale | boolean | `false` | Render image in black and white |
| force_texture_reload | boolean |  | Reload image when the texture path is changed |
| base_size | Vector [width, height] |  |  |

To use clipping, bind a `#*_ratio` binding name to a `#clip-ratio` property with binding condition `"always"`. Progress arrow and fuel images in furnace UI work like this.

## Custom Render

| Property Name | Type | Description |
| --- | :--: | --- |
| renderer | enum | Possible values: <br> `hover_text_renderer` <br> `3d_structure_renderer` <br> `splash_text_renderer` <br> `ui_holo_cursor` <br> `trial_time_renderer` <br> `panorama_renderer` <br> `actor_portrait_renderer` <br> `banner_pattern_renderer` <br> `live_player_renderer` <br> `web_view_renderer` <br> `hunger_renderer` <br> `bubbles_renderer` <br> `mob_effects_renderer` <br> `cursor_renderer` <br> `progress_indicator_renderer` <br> `camera_renderer` <br> `horse_jump_renderer` <br> `armor_renderer` <br> `horse_heart_renderer` <br> `heart_renderer` <br> `hotbar_cooldown_renderer` <br> `hotbar_renderer` <br> `hud_player_renderer` <br> `live_horse_renderer` <br> `holographic_postrenderer` <br> `enchanting_book_renderer` <br> `debug_screen_renderer` <br> `gradient_renderer` <br> `paper_doll_renderer` <br> `name_tag_renderer` <br> `flying_item_renderer` <br> `inventory_item_renderer` <br> `credits_renderer` <br> `vignette_renderer` <br> `progress_bar_renderer` <br> `debug_overlay_renderer` <br> `background_renderer` <br> `bohr_model_renderer` <br> `equipment_preview_renderer` <br> `experience_renderer` (Legacy, no longer works) <br> `menu_background_renderer` (Legacy, no longer works) |

### Renderers

| Renderer Name | Description |
| --- | --- |
| `flying_item_renderer` | The flying item when you change an item from a slot to another |
| `inventory_item_renderer` | Renders an item icon. It only work in screens when in-game |
| `credits_renderer` | The credits and end poem |
| `vignette_renderer` | A vignette |
| `name_tag_renderer` | It's something like the player name above the player head or the name above animals when used a nametag on them |
| `paper_doll_renderer` | A skin model |
| `debug_screen_renderer` | The debug text that appears on the beta/preview versions |
| `enchanting_book_renderer` | The enchantment table book. It opens when there's an item to be enchanted |
| `gradient_renderer` | Draws a gradient |
| `live_horse_renderer` | The horse/donkey/llama... model |
| `live_player_renderer` | The player model |
| `hud_player_renderer` | The player model that imitates what the player is doing |
| `hotbar_renderer` | Gets the hotbar slot image for each slot |
| `hotbar_cooldown_renderer` | Draws the item cooldown |
| `heart_renderer` | Draws the player health |
| `horse_heart_renderer` | Draws the horse/donkey/... health |
| `armor_renderer` | Draws the player armor |
| `horse_jump_renderer` | Draws the horse jumping progress bar |
| `hunger_renderer` | Draws the player hunger |
| `bubbles_renderer` | Draws the respiration bubbles |
| `mob_effects_renderer` | Draws the effects that are applied to the player |
| `cursor_renderer` | Draws the crosshair in the center of the screen |
| `equipment_preview_renderer` | Draws armor stand |
| `progress_indicator_renderer` | Draws touch circle on Mobile controls |
| `camera_renderer` | Used for the camera item |
| `web_view_renderer` | Shows a website view |
| `banner_pattern_renderer` | Renders a banner |
| `actor_portrait_renderer` | Draws an portrait |
| `trial_time_renderer` | In the trial version of the game it renders the time left to be able to use the world |
| `progress_bar_renderer` | Draws a progress bar. It has more than one type |
| `3d_structure_renderer` | Renders the structure block structure |
| `splash_text_renderer` | Gets and renders a random splash text from the `splashes.json` file |
| `hover_text_renderer` | Draws a tooltip |
| `ui_holo_cursor` |  |
| `panorama_renderer` | It's not the panoramas that appear behind the menus. It's the panorama of the worlds on the store. |

### Specific Properties

| Property Name | Type | Renderer | Description |
| --- | :---: | --- | --- |
| gradient_direction | enum | `gradient_renderer` | Possible values: <br> `vertical` <br> `horizontal` |
| color1 | Vector [r, g, b, a] | `gradient_renderer` |  |
| color2 | Vector [r, g, b, a] | `gradient_renderer` |  |
| text_color | Vector [r, g, b, a] | `name_tag_renderer` |  |
| background_color | Vector [r, g, b, a] | `name_tag_renderer` |  |
| primary_color | Vector [r, g, b, a] | `progress_bar_renderer` |  |
| secondary_color | Vector [r, g, b, a] | `progress_bar_renderer` |  |
| camera_tilt_degrees | number | `paper_doll_renderer` |  |
| starting_rotation | number | `paper_doll_renderer` |  |
| use_selected_skin | boolean | `paper_doll_renderer` |  |
| use_uuid | boolean | `paper_doll_renderer` |  |
| use_skin_gui_scale | boolean | `paper_doll_renderer` |  |
| use_player_paperdoll | boolean | `paper_doll_renderer` |  |
| rotation | enum | `paper_doll_renderer` and `panorama_renderer` | Possible values: <br> `auto` <br> `gesture_x` <br> `custom_y` |
| end_event | string | `credits_renderer` |  |
| item_id_aux | number | `equipment_preview_renderer` | Item id aux of the equipment you want display |
| item_custom_color | number | `equipment_preview_renderer` | Dyed Leather Armor Colors ID |
| armor_trim_material | enum | `equipment_preview_renderer` | Possible values: <br> `amethyst` <br> `copper` <br> `diamond` <br> `emerald` <br> `gold` <br> `iron` <br> `lapis` <br> `netherite` <br> `quartz` <br> `redstone` <br> `resin` |
| armor_trim_pattern | enum | `equipment_preview_renderer` | Possible values: <br> `coast` <br> `dune` <br> `eye` <br> `host` <br> `raiser` <br> `rib` <br> `sentry` <br> `shaper` <br> `silence` <br> `snout` <br> `spire` <br> `tide` <br> `vex` <br> `ward` <br> `wayfinder` <br> `wild` <br> `bolt` <br> `flow` |

## Animations

| Animation Property Name | Type | Description |
| --- | :---: | --- |
| anim_type | enum | Possible values: <br> `alpha` <br> `clip` <br> `color` <br> `flip_book` <br> `offset` <br> `size` <br> `uv` <br> `wait` <br> `aseprite_flip_book` |
| duration | number | Time in seconds this animations takes to finish |
| next | string | The name of the next animation to play once this one is finished |
| destroy_at_end | string |  |
| play_event | string |  |
| end_event | string |  |
| start_event | string |  |
| reset_event | string |  |
| easing | enum | Possible values: <br> `linear` <br> `spring` <br> `in_quad` <br> `out_quad` <br> `in_out_quad` <br> `in_cubic` <br> `out_cubic` <br> `in_out_cubic` <br> `in_quart` <br> `out_quart` <br> `in_out_quart` <br> `in_quint` <br> `out_quint` <br> `in_out_quint` <br> `in_sine` <br> `out_sine` <br> `in_out_sine` <br> `in_expo` <br> `out_expo` <br> `in_out_expo` <br> `in_circ` <br> `out_circ` <br> `in_out_circ` <br> `in_bounce` <br> `out_bounce` <br> `in_out_bounce` <br> `in_back` <br> `out_back` <br> `in_out_back` <br> `in_elastic` <br> `out_elastic` <br> `in_out_elastic` |
| from |  | The initial value of the property affected by anim_type |
| to |  | The final value of the property affected by this animation |
| initial_uv | Vector [u, v] |  |
| fps | int | Frames per second |
| frame_count | int |  |
| frame_step | number |  |
| reversible | boolean | Run the animation in reverse after completion |
| resettable | boolean |  |
| scale_from_starting_alpha | boolean |  |
| activated | boolean |  |

For more information about the `aseprite_flip_book` animation type, please see our page on [Aseprite Animations](../03-tutoriales/06-animaciones-aseprite.md)

## TTS

| Property Name | Type | Description |
| --- | :---: | --- |
| tts_name | string |  |
| tts_control_header | string |  |
| tts_section_header | string |  |
| tts_control_type_order_priority | integer |  |
| tts_index_priority | integer |  |
| tts_toggle_on | string | Use by the `toggle` type |
| tts_toggle_off | string | Use by the `toggle` type |
| tts_override_control_value | string |  |
| tts_inherit_siblings | boolean |  |
| tts_value_changed | string |  |
| ttsSectionContainer | boolean |  |
| tts_ignore_count | boolean |  |
| tts_skip_message | boolean |  |
| tts_value_order_priority | integer |  |
| tts_play_on_unchanged_focus_control | boolean |  |
| tts_ignore_subsections | boolean |  |
| text_tts | string |  |
| use_priority | boolean | If the `priority` property will be use to determine the TTS priority of each child control |
| priority | boolean | Order/index of priority that the element has on TTS |
