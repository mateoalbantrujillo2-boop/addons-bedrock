# Text

## text

**Type:** `string`

**Default Value:** Not specified.

**Description:** Text content.

## color

**Type:** `Vector [r, g, b]`

**Default Value:** `[1.0, 1.0, 1.0]`

**Description:** Text color. RGB values range from 0.0 to 1.0.

## locked_color

**Type:** `Vector [r, g, b]`

**Default Value:** Not specified.

**Description:** Text color when a parent has `enabled: false`.

## shadow

**Type:** `boolean`

**Default Value:** `false`

**Description:** Text shadow.

## hide_hyphen

**Type:** `boolean`

**Default Value:** `false`

**Description:** Hide hyphens caused by word breaking.

## notify_on_ellipses

**Type:** `string[]`

**Default Value:** Not specified.

**Description:** Array of names of the controls to notify when text gets or loses ellipses.

### Example: Using `notify_on_ellipses`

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

## enable_profanity_filter

**Type:** `boolean`

**Default Value:** `false`

**Description:** If "bad" words should be censored.

## locked_alpha

**Type:** `float`

**Default Value:** Not specified.

**Description:** Alpha/transparency of the label when a parent has `enabled: false`.

## font_size

**Type:** `enum`

**Default Value:** `normal`

**Description:** Size of the text. Possible values: `small`, `normal`, `large`, `extra_large`.

## font_scale_factor

**Type:** `float`

**Default Value:** `1.0`

**Description:** Scale of the text.

## localize

**Type:** `boolean`

**Default Value:** `false`

**Description:** If `text` should be able to be translated.

## line_padding

**Type:** `number`

**Default Value:** Not specified.

**Description:** Space between lines.

## font_type

**Type:** `enum`

**Default Value:** `default`

**Description:** Font of the text. Possible values: `default`, `rune`, `unicode`, `smooth`, `MinecraftTen`, or any other custom font.

## backup_font_type

**Type:** `enum`

**Default Value:** `default`

**Description:** Font used if `font_type` does not work.

## text_alignment

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Text alignment direction. If it is not defined, alignment adjusts automatically based on `anchor_from` and `anchor_to`. See [Anchor Properties](<../Properties Additional Information/anchor_properties.md>).
