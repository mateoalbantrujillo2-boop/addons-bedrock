# Layout

## size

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

## max_size

**Type:** `Vector [width, height]`

**Default Value:** `["default", "default"]`

**Description:** Maximum size the UI element can have.

## min_size

**Type:** `Vector [width, height]`

**Default Value:** `["default", "default"]`

**Description:** Minimum size the UI element can have.

## offset

**Type:** `Vector [x, y]`

**Default Value:** `[0, 0]`

**Description:** Position of the UI element relative to the parent UI element. It is top-left based, meaning coordinates `[0, 0]` start at the top left of the screen.
- `10` or `"10px"`: Pixels.
- `"50%"`: Width or height of the parent element.
- `"50%x"`: Width of the element.
- `"50%y"`: Height of the element.

## anchor_from

**Type:** `enum`

**Default Value:** `center`

**Description:** Anchor point in the parent element. Possible values: `top_left`, `top_middle`, `top_right`, `left_middle`, `center`, `right_middle`, `bottom_left`, `bottom_middle`, `bottom_right`. See [Anchor Properties](<../Properties Additional Information/anchor_properties.md>).

## anchor_to

**Type:** `enum`

**Default Value:** `center`

**Description:** Anchor point in the element. Possible values: `top_left`, `top_middle`, `top_right`, `left_middle`, `center`, `right_middle`, `bottom_left`, `bottom_middle`, `bottom_right`. See [Anchor Properties](<../Properties Additional Information/anchor_properties.md>).

## inherit_max_sibling_width

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the maximum width of the sibling element.

## inherit_max_sibling_height

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the maximum height of the sibling element.

## use_anchored_offset

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## contained

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## draggable

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Makes the element draggable through the cursor. The element must accept input (such as `input_panel` or `button`) and have the required button mappings. Possible values: `vertical`, `horizontal`, `both`.

## follows_cursor

**Type:** `boolean`

**Default Value:** `false`

**Description:** Follows the cursor.
