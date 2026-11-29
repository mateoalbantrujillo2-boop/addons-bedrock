# Button Mappings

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

### Mapping types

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

### Common button IDs

These are the list of common button IDs you can use in `from_button_id` property.

#### Mouse and Keyboard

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

#### Controllers

- `button.controller_select` — X/A button
- `button.menu_secondary_select` — Y button
- `button.menu_exit` — B button
- `button.menu_cancel` — B button
- `button.menu_up` — UP DPAD key
- `button.menu_down` — DOWN DPAD key
- `button.menu_left` — LEFT DPAD key
- `button.menu_right` — RIGHT DPAD key

It's a good practice in creating UIs to also add support for various different controls across different platforms with different control methods.

## Related Documentation

- [Input Properties](<../../JSON UI DOCUMENTATION/Properties/input.md>)
- [Hardcoded Button IDs](<../../JSON UI DOCUMENTATION/Hardcoded/button_ids.md>)
- [Buttons and Toggles Tutorial](../../Tutorials/buttons_and_toggles.md)
