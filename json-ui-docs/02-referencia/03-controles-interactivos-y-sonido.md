# Referencia: Controles Interactivos, Input, Focus y Sonido

> Propiedades de `Input`, `Button Mapping`, `Focus`, `Button`, `Toggle` (+ hardcoded toggles), `Dropdown`, `Text Edit`, `Slider`, `Slider Box`, `Scroll View`, `Selection Wheel`, `Sound` y controles legacy.

## Input

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| button_mappings | Vector of [mapping object](#button-mapping-array-object) |  |  |
| modal | boolean |  |  |
| inline_modal | boolean |  |  |
| always_listen_to_input | boolean |  |  |
| always_handle_pointer | boolean |  |  |
| always_handle_controller_direction | boolean |  |  |
| hover_enabled | boolean |  |  |
| prevent_touch_input | boolean |  |  |
| consume_event | boolean |  |  |
| consume_hover_events | boolean |  | When set to false, it prevents the element from being hovered |
| gesture_tracking_button | string |  |  |

### Button Mapping Array Object

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| ignored | boolean | `false` | If mapping should be ignored |
| from_button_id | string |  | ID of the action that fires the event |
| to_button_id | string |  | ID of the action to be executed when event is fired |
| mapping_type | enum |  | Possible values: <br> `global` <br> `pressed` <br> `double_pressed` <br> `focused` |
| scope | enum |  | Possible values: <br> `view` <br> `controller` |
| input_mode_condition | enum |  | Possible values: <br> `not_gaze` <br> `not_gamepad` <br> `gamepad_and_not_gaze` |
| ignore_input_scope | boolean |  |  |
| consume_event | boolean |  |  |
| handle_select | boolean |  |  |
| handle_deselect | boolean |  |  |
| button_up_right_of_first_refusal | boolean |  |  |

## Focus

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| default_focus_precedence | int |  | Precedence over the other inputs on screen for being selected once the screen is opened |
| focus_enabled | boolean |  | If the arrow keys or controller can focus the element |
| focus_wrap_enabled | boolean |  |  |
| focus_magnet_enabled | boolean |  |  |
| focus_identifier | string |  | Focus identifier for this element |
| focus_change_down | string |  | Identifier (`focus_identifier`) of the focusable element that will receive focus when on button.menu_down. If you want to prevent the focus to escape from the bottom use `FOCUS_OVERRIDE_STOP` |
| focus_change_up | string |  | Identifier (`focus_identifier`) of the focusable element that will receive focus when on button.menu_up. If you want to prevent the focus to escape from the top use `FOCUS_OVERRIDE_STOP` |
| focus_change_left | string |  | Identifier (`focus_identifier`) of the focusable element that will receive focus when on button.menu_left. If you want to prevent the focus to escape from the left use `FOCUS_OVERRIDE_STOP` |
| focus_change_right | string |  | Identifier (`focus_identifier`) of the focusable element that will receive focus when on button.menu_right. If you want to prevent the focus to escape from the right use `FOCUS_OVERRIDE_STOP` |
| focus_mapping | array |  |  |
| focus_container | boolean |  |  |
| use_last_focus | boolean |  |  |
| focus_navigation_mode_left | enum |  | Possible values: `none` <br> `stop` <br> `custom` <br> `contained` |
| focus_navigation_mode_right | enum |  | Possible values: `none` <br> `stop` <br> `custom` <br> `contained` |
| focus_navigation_mode_down | enum |  | Possible values: `none` <br> `stop` <br> `custom` <br> `contained` |
| focus_navigation_mode_up | enum |  | Possible values: `none` <br> `stop` <br> `custom` <br> `contained` |
| focus_container_custom_left | Vector of [focus container custom object](#focus-container-custom-array-object) |  |  |
| focus_container_custom_right | Vector of [focus container custom object](#focus-container-custom-array-object) |  |  |
| focus_container_custom_down | Vector of [focus container custom object](#focus-container-custom-array-object) |  |  |
| focus_container_custom_up | Vector of [focus container custom object](#focus-container-custom-array-object) |  |  |

### Focus Container Custom Array Object

| Property Name | Type | Description |
| --- | :---: | --- |
| other_focus_container_name | string | Name of the UI control that will receive focus when on button.menu_left, button.menu_right, button.menu_up or button.menu_down |
| focus_id_inside | string | Identifier (`focus_identifier`) of the focusable child control of the `other_focus_container_name` that will receive the focus |

**Archivo:** `RP/ui/example_file.json`

```json
...
{
  "other_panel": {
    ...
    "focus_container": true,
    "controls": [
      ...
    ]
  }
},
{
  "input_panel": {
    ...
    "focus_container_custom_up": [
      {
        "other_focus_container_name": "other_panel" // name of the object that will receive focus when the focus of this container ends on `button.menu_up`
      }
    ]
  }
}
...
```

## Button

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| default_control | string |  | Name of the child control that will be displayed only in the default state |
| hover_control | string |  | Name of the child control that will be displayed only in the hover state |
| pressed_control | string |  | Name of the child control that will be displayed only in the pressed state |
| locked_control | string |  | Name of the child control that will be displayed only in the locked state |

## Toggle

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| radio_toggle_group | boolean |  |  |
| toggle_name | string |  | Identifier for the toggle group it belongs to. It can be a custom one. |
| toggle_default_state | boolean |  |  |
| toggle_group_forced_index | int |  | Index of the toggle in its group |
| toggle_group_default_selected | int |  | Index of the default toggle of the its group |
| reset_on_focus_lost | boolean |  |  |
| toggle_on_hover | string |  |  |
| toggle_on_button | string |  |  |
| toggle_off_button | string |  |  |
| enable_directional_toggling | boolean |  |  |
| toggle_grid_collection_name | string |  | Name of the collection the toggle belongs to |
| checked_control | string |  | Name of the child control that will be displayed only in the checked state |
| unchecked_control | string |  | Name of the child control that will be displayed only in the unchecked state |
| checked_hover_control | string |  | Name of the child control that will be displayed only in the checked hover state |
| unchecked_hover_control | string |  | Name of the child control that will be displayed only in the unchecked hover state |
| checked_locked_control | string |  | Name of the child control that will be displayed only in the checked locked state |
| unchecked_locked_control | string |  | Name of the child control that will be displayed only in the unchecked locked state |
| checked_locked_hover_control | string |  | Name of the child control that will be displayed only in the checked locked hover state |
| unchecked_locked_hover_control | string |  | Name of the child control that will be displayed only in the unchecked locked hover state |

## HardCoded Toggles

In some screens,navigation tab group has its mapping default selected tabs,such as settings or inventory.
I guess these values are right.

```json
$search_index - $construction_index
$survival_layout_index - $construction_index
$recipe_book_layout_index - $equipment_index
$creative_layout_index - $items_index
```

And there are some must toggles in setting and inventory,even though you can not get a warning without dev version and open the assert diagnosis,they exactly exist and controlled by a function called _ScreenView::\_passViewCommand::<lambda_6d65fd272578d43f1becb6eada4ff32c>::()::<lambda_2ab071547c9a470558c54e4d3cddb5f2>::operator()_,when you totally modify these screens,you may meet this assertion.

For example,in setting that is accessibility and in inventory,the construction,equipment,items and nature tabs are must.

## Dropdown

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| dropdown_name | string |  | Identifier for the dropdown |
| dropdown_content_control | string |  | Name of the child control that will behave as the root content panel |
| dropdown_area | string |  | Name of the child control that will behave as the inside content |

## Text Edit

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| text_box_name | string |  | Identifier for text box |
| text_edit_box_grid_collection_name | string |  | Name of the collection the `edit_box` belongs to |
| constrain_to_rect | boolean |  |  |
| enabled_newline | boolean |  | Allows multiline text |
| text_type | enum |  | Type of characters that the user is allowed to type in th text field. <br> Possible values: <br> `ExtendedASCII` <br> `IdentifierChars` <br> `NumberChars` |
| max_length | int |  | Maximum number of characters allow in the text field |
| text_control | string |  | Name of the child control that will be used for displaying the text |
| place_holder_control | string |  | Name of the child control that will be used for display the placeholder text |
| can_be_deselected | boolean |  |  |
| always_listening | boolean |  |  |
| virtual_keyboard_buffer_control | string |  |  |

## Slider

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| slider_track_button | string |  | ID of the action for the slider track |
| slider_small_decrease_button | string |  | ID of the action for the decrease slider |
| slider_small_increase_button | string |  | ID of the action for the increase slider |
| slider_steps | int |  | nHow many steps (or values) does the slider have |
| slider_direction | enum |  | Orientation of the slider movement. <br> Possible values: <br> `vertical` <br> `horizontal` |
| slider_timeout | number |  |  |
| slider_collection_name | string |  | Name of the collection the slider belongs to |
| slider_name | string |  | Identifier for the slider |
| slider_select_on_hover | boolean |  | Focus slider when it's hovered |
| slider_selected_button | string |  | ID of the action for when the slider is selected |
| slider_deselected_button | string |  | ID of the action for when the slider is deselected |
| slider_box_control | string |  | Name of the child control that will behave as the slider thumb |
| background_control | string |  | Name of the child control that will behave as the slider background |
| background_hover_control | string |  | Name of the child control that will behave as the slider background on hover |
| progress_control | string |  | Name of the child control that will behave as the slider background overlay for the slider progress |
| progress_hover_control | string |  | Name of the child control that will behave as the slider background overlay for the slider progress on hover |

## Slider Box

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| default_control | string |  | Name of the child control that will be displayed in the default state |
| hover_control | string |  | Name of the child control that will be displayed in the hover state |
| locked_control | string |  | Name of the child control that will be displayed in the locked state |

## Scroll View

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| scrollbar_track_button | string |  | ID of the action for the track button |
| scrollbar_touch_button | string |  | ID of the action for the touch input |
| scroll_speed | number |  | Scrolling speed |
| gesture_control_enabled | boolean |  |  |
| always_handle_scrolling | boolean |  |  |
| touch_mode | boolean |  |  |
| scrollbar_box | string |  | Name of child UI element or nested UI element that will behave as the scrollbar thumb. |
| scrollbar_track | string |  | Name of child UI element or nested UI element that will behave as the scrollbar track |
| scroll_view_port | string |  | Name of child UI element that will behave as the view port |
| scroll_content | string |  | Name of child UI element that will behave as the content root parent |
| scroll_box_and_track_panel | string |  | Name of child UI element that will contain the scrolling and track controls |
| jump_to_bottom_on_update | boolean |  | Jump to the bottom when the scrolling panel has an update. For example, adds more children to it. |

## Selection Wheel

| Property Name | Type | Description |
| --- | :---: | --- |
| inner_radius | number |  |
| outer_radius | number |  |
| state_controls | string[] |  |
| slice_count | integer |  |
| button_name | string |  |
| iterate_left_button_name | string |  |
| iterate_right_button_name | string |  |
| initial_button_slice | integer |  |

## Sound

| Property Name | Type | Description |
| --- | :---: | --- |
| sound_name | string | Name of the sound defined in the `RP/sounds/sound_definitions.json` file that plays when the pressed event is fired |
| sound_volume | float | Volume of the sound |
| sound_pitch | float | Pitch of the sound |
| sounds | Vector of [sound object](#sound-array-object) | Array of the sounds to play when the pressed event is fired |

### Sound Array Object

| Property Name | Type | Description |
| --- | :---: | --- |
| sound_name | string | Name of the sound defined in the `RP/sounds/sound_definitions.json` file that plays when the pressed event is fired |
| sound_volume | float | Volume of the sound |
| sound_pitch | float | Pitch of the sound |
| min_seconds_between_plays | float | Seconds of wait before the sound can be played again |

## Tab (Legacy)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| tab_index | int |  | ID of tab in its group |
| tab_group | int |  | ID of the group the tab belongs to |
| tab_control | string |  | Name of the control that will show when the tab is active |

## Carousel Text (Legacy)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| always_rotate | boolean |  |  |
| rotate_speed | number |  |  |
| hover_color | Vector [r, g, b, a], |  | `color` when element is hovered |
| hover_alpha | float |  | `alpha` when element is hovered |
| pressed_color | Vector [r, g, b, a], |  | `color` when element is pressed |
| pressed_alpha | float |  | `alpha` when element is pressed |
