# Custom Render

## renderer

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

### Renderer Descriptions

#### flying_item_renderer

**Description:** The flying item when moving an item from one slot to another.

#### inventory_item_renderer

**Description:** Renders an item icon. It only works in in-game screens.

#### credits_renderer

**Description:** The credits and end poem.

#### vignette_renderer

**Description:** A vignette.

#### name_tag_renderer

**Description:** Displays a name above a player or an animal when a name tag is used on it.

#### paper_doll_renderer

**Description:** A skin model.

#### debug_screen_renderer

**Description:** Debug text shown in beta/preview versions.

#### enchanting_book_renderer

**Description:** The enchantment table book. It opens when there is an item to enchant.

#### gradient_renderer

**Description:** Draws a gradient.

#### live_horse_renderer

**Description:** The horse, donkey, llama, or similar model.

#### live_player_renderer

**Description:** The player model.

#### hud_player_renderer

**Description:** The player model that imitates what the player is doing.

#### hotbar_renderer

**Description:** Gets the hotbar slot image for each slot.

#### hotbar_cooldown_renderer

**Description:** Draws the item cooldown.

#### heart_renderer

**Description:** Draws the player's health.

#### horse_heart_renderer

**Description:** Draws the horse, donkey, or similar animal's health.

#### armor_renderer

**Description:** Draws the player's armor.

#### horse_jump_renderer

**Description:** Draws the horse jumping progress bar.

#### hunger_renderer

**Description:** Draws the player's hunger.

#### bubbles_renderer

**Description:** Draws the respiration bubbles.

#### mob_effects_renderer

**Description:** Draws the effects applied to the player.

#### cursor_renderer

**Description:** Draws the crosshair in the center of the screen.

#### equipment_preview_renderer

**Description:** Draws an armor stand.

#### progress_indicator_renderer

**Description:** Draws the touch circle on mobile controls.

#### camera_renderer

**Description:** Used for the camera item.

#### web_view_renderer

**Description:** Shows a website view.

#### banner_pattern_renderer

**Description:** Renders a banner.

#### actor_portrait_renderer

**Description:** Draws an actor portrait.

#### trial_time_renderer

**Description:** In the trial version, renders the time left to use the world.

#### progress_bar_renderer

**Description:** Draws a progress bar. It has more than one type.

#### 3d_structure_renderer

**Description:** Renders the structure block structure.

#### splash_text_renderer

**Description:** Gets and renders a random splash text from the `splashes.json` file.

#### hover_text_renderer

**Description:** Draws a tooltip.

#### ui_holo_cursor

**Description:** Not provided.

#### panorama_renderer

**Description:** Renders the panorama of worlds in the store, not the panoramas behind menus.

### Renderer-Specific Properties

#### gradient_direction

**Type:** `enum`

**Renderer:** `gradient_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `vertical`, `horizontal`.

#### color1

**Type:** `Vector [r, g, b, a]`

**Renderer:** `gradient_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### color2

**Type:** `Vector [r, g, b, a]`

**Renderer:** `gradient_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### text_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `name_tag_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### background_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `name_tag_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### primary_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `progress_bar_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### secondary_color

**Type:** `Vector [r, g, b, a]`

**Renderer:** `progress_bar_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### camera_tilt_degrees

**Type:** `number`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### starting_rotation

**Type:** `number`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### use_selected_skin

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### use_uuid

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### use_skin_gui_scale

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### use_player_paperdoll

**Type:** `boolean`

**Renderer:** `paper_doll_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### rotation

**Type:** `enum`

**Renderer:** `paper_doll_renderer` and `panorama_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `auto`, `gesture_x`, `custom_y`.

#### end_event

**Type:** `string`

**Renderer:** `credits_renderer`

**Default Value:** Not specified.

**Description:** Not provided.

#### item_id_aux

**Type:** `number`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Item ID aux of the equipment to display. See [Item ID Aux](<../Item ID Aux/item_id_aux.md>).

#### item_custom_color

**Type:** `number`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Dyed leather armor colors ID.

#### armor_trim_material

**Type:** `enum`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `amethyst`, `copper`, `diamond`, `emerald`, `gold`, `iron`, `lapis`, `netherite`, `quartz`, `redstone`, `resin`.

#### armor_trim_pattern

**Type:** `enum`

**Renderer:** `equipment_preview_renderer`

**Default Value:** Not specified.

**Description:** Possible values: `coast`, `dune`, `eye`, `host`, `raiser`, `rib`, `sentry`, `shaper`, `silence`, `snout`, `spire`, `tide`, `vex`, `ward`, `wayfinder`, `wild`, `bolt`, `flow`.

## Related Documentation

- [Property Bag](<../Property Bag/property_bag.md>)
- [Item ID Aux](<../Item ID Aux/item_id_aux.md>)
