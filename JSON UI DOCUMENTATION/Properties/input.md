# Input

## button_mappings

**Type:** Vector of mapping objects.

**Default Value:** Not specified.

**Description:** Button mappings used to map an input action to an action to execute.

### Button Mapping Object

#### ignored

**Type:** `boolean`

**Default Value:** `false`

**Description:** If the mapping should be ignored.

#### from_button_id

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action that fires the event. See [Hardcoded Button IDs](../Hardcoded/button_ids.md).

#### to_button_id

**Type:** `string`

**Default Value:** Not specified.

**Description:** ID of the action to execute when the event is fired. See [Hardcoded Button IDs](../Hardcoded/button_ids.md).

#### mapping_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `global`, `pressed`, `double_pressed`, `focused`.

#### scope

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `view`, `controller`.

#### input_mode_condition

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `not_gaze`, `not_gamepad`, `gamepad_and_not_gaze`.

#### ignore_input_scope

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### consume_event

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### handle_select

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### handle_deselect

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

#### button_up_right_of_first_refusal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## modal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## inline_modal

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## always_listen_to_input

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## always_handle_pointer

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## always_handle_controller_direction

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## hover_enabled

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## prevent_touch_input

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## consume_event

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## consume_hover_events

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** When set to `false`, it prevents the element from being hovered.

## gesture_tracking_button

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.
