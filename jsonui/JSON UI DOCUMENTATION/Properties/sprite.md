# Sprite

## texture

**Type:** `string`

**Default Value:** Not specified.

**Description:** Image path starting from the pack root (for example, `"textures/ui/White"`).

## allow_debug_missing_texture

**Type:** `boolean`

**Default Value:** `true`

**Description:** Display `missing_texture` if the texture is not found.

## uv

**Type:** `Vector [u, v]`

**Default Value:** Not specified.

**Description:** Start position of the texture mapping.

## uv_size

**Type:** `Vector [width, height]`

**Default Value:** Not specified.

**Description:** Size of the texture mapping.

## texture_file_system

**Type:** `string`

**Default Value:** `InUserPackage`

**Description:** Source to get the texture. Possible values: `InUserPackage`, `InAppPackage`, `RawPath`, `RawPersistent`, `InSettingsDir`, `InExternalDir`, `InServerPackage`, `InDataDir`, `InUserDir`, `InWorldDir`, `StoreCache`. Usage is unknown.

## nineslice_size

**Type:** `int or Vector [x0, y0, x1, y1]`

**Default Value:** Not specified.

**Description:** 9-slice divides a texture into 9 pieces. When resized, the corners stay in place and the rest stretches.

## tiled

**Type:** `boolean or enum`

**Default Value:** Not specified.

**Description:** If the texture tiles when the UI element is bigger than the texture. Possible values: `true`, `false`, `x`, `y`.

## tiled_scale

**Type:** `Vector [sX, sY]`

**Default Value:** `false`

**Description:** Scale of the tile textures.

## clip_direction

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Start point position for `clip_ratio`. If `down`, the image begins to appear from the bottom. Possible values: `left`, `right`, `up`, `down`, `center`.

## clip_ratio

**Type:** `float`

**Default Value:** Not specified.

**Description:** How much to clip, from 0.0 to 1.0.

## clip_pixelperfect

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the clip should try to be as pixel-accurate as possible.

## keep_ratio

**Type:** `boolean`

**Default Value:** `true`

**Description:** Keep the ratio when resizing the image.

## bilinear

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the bilinear function when resizing the image.

## fill

**Type:** `boolean`

**Default Value:** `false`

**Description:** Stretch the image to the size.

## $fit_to_width

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## zip_folder

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## grayscale

**Type:** `boolean`

**Default Value:** `false`

**Description:** Render the image in black and white.

## force_texture_reload

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Reload the image when the texture path changes.

## base_size

**Type:** `Vector [width, height]`

**Default Value:** Not specified.

**Description:** Not provided.

To use clipping, bind a `#*_ratio` binding name to the `#clip-ratio` property with binding condition `"always"`. Progress arrow and fuel images in the furnace UI work this way.
