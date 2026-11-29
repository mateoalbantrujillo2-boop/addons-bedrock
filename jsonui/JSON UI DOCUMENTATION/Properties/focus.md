# Focus

## default_focus_precedence

**Type:** `int`

**Default Value:** Not specified.

**Description:** Precedence over the other inputs on screen for being selected once the screen is opened.

## focus_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the arrow keys or controller can focus the element.

## focus_wrap_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## focus_magnet_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## focus_identifier

**Type:** `string`

**Default Value:** Not specified.

**Description:** Focus identifier for this element.

## focus_change_down

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_down`. To prevent focus from escaping from the bottom, use `FOCUS_OVERRIDE_STOP`.

## focus_change_up

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_up`. To prevent focus from escaping from the top, use `FOCUS_OVERRIDE_STOP`.

## focus_change_left

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_left`. To prevent focus from escaping from the left, use `FOCUS_OVERRIDE_STOP`.

## focus_change_right

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable element that receives focus when using `button.menu_right`. To prevent focus from escaping from the right, use `FOCUS_OVERRIDE_STOP`.

## focus_mapping

**Type:** `array`

**Default Value:** Not specified.

**Description:** Not provided.

## focus_container

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## use_last_focus

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## focus_navigation_mode_left

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

## focus_navigation_mode_right

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

## focus_navigation_mode_down

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

## focus_navigation_mode_up

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `none`, `stop`, `custom`, `contained`.

## focus_container_custom_left

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the left direction. See [Focus Container Custom Object](#focus-container-custom-object).

## focus_container_custom_right

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the right direction. See [Focus Container Custom Object](#focus-container-custom-object).

## focus_container_custom_down

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the down direction. See [Focus Container Custom Object](#focus-container-custom-object).

## focus_container_custom_up

**Type:** Vector of focus container custom objects.

**Default Value:** Not specified.

**Description:** Custom focus behavior for the up direction. See [Focus Container Custom Object](#focus-container-custom-object).

### Focus Container Custom Object

#### other_focus_container_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the UI control that receives focus when using `button.menu_left`, `button.menu_right`, `button.menu_up`, or `button.menu_down`.

#### focus_id_inside

**Type:** `string`

**Default Value:** Not specified.

**Description:** Identifier (`focus_identifier`) of the focusable child control of `other_focus_container_name` that receives focus.

### Example: Using `focus_container_custom_up`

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
