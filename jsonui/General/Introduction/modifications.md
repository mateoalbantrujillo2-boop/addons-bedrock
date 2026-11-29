# Modifications

To modify JSON UI in a non-intrusive way, you can use the `modifications` property to modify previously existing JSON UI elements from other packs (usually vanilla JSON UI files). Doing this makes sure only necessary parts are modified unless otherwise intended, to improve compatibility with other packs that modify the JSON UI.

## Modification Operations

- `insert_back` — **insert** at end of array
- `insert_front` — **insert** at start of array
- `insert_after` — **insert** after target in array
- `insert_before` — **insert** before target in array
- `move_back` — **move** target to end of array
- `move_front` — **move** target to start of array
- `move_after` — **move** target after second target
- `move_before` — **move** target before second target
- `swap` — **swap** first target with second target
- `replace` — **replace** first target with second target
- `remove` — **remove** target

### Examples

#### Front/Back

Modify anchored from the top (start) or to the bottom (end) of the list.

Prefix the new `foo` control from the top of the list:

```json
{
    "array_name": "controls",
    "operation": "insert_front",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Append the new `foo` control to the bottom of the list:

```json
{
    "array_name": "controls",
    "operation": "insert_back",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `foo` control to the top of the list:

```json
{
    "array_name": "controls",
    "operation": "move_front",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `foo` control to the bottom of the list:

```json
{
    "array_name": "controls",
    "operation": "move_back",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `#example_binding_2` binding to the top of the list:

```json
{
    "array_name": "bindings",
    "operation": "move_front",
    "where": {
        "binding_name": "#example_binding_2"
    }
}
```

Move the existing `#example_binding_2` binding to the bottom of the list:

```json
{
    "array_name": "bindings",
    "operation": "move_back",
    "where": {
        "binding_name": "#example_binding_1"
    }
}
```

#### After/Before

Modify anchored below (after) or above (before) an existing control or binding from the list.

Add the new `foo` control below the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "insert_after",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Add the new `foo` control above the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "insert_before",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Add the new `#my_binding_1` binding below the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "insert_after",
    "where": {
        "binding_name": "#example_binding_2"
    },
    "value": [
        {
            "binding_name": "#my_binding_1"
        }
    ]
}
```

Add the new `#my_binding_1` binding above the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "insert_before",
    "where": {
        "binding_name": "#example_binding_2"
    },
    "value": [
        {
            "binding_name": "#my_binding_1"
        }
    ]
}
```

Move the existing `foo` control below the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "move_after",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `foo` control above the `second_target` control from the list:

```json
{
    "control_name": "second_target",
    "operation": "move_before",
    "value": [
        {
            "foo@example.bar": {}
        }
    ]
}
```

Move the existing `#example_binding_1` binding below the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "move_after",
    "where": {
        "binding_name": "#example_binding_2"
    },
    "target": {
        "binding_name": "#example_binding_1"
    }
}
```

Move the existing `#example_binding_1` binding above the `#example_binding_2` binding from the list:

```json
{
    "array_name": "bindings",
    "operation": "move_before",
    "where": {
        "binding_name": "#example_binding_1"
    },
    "target": {
        "binding_name": "#example_binding_2"
    }
}
```

#### Swap/Replace/Remove

Modify anchored to at least one existing controls or bindings:

Swap the position of the existing `#example_binding_1` and `#example_binding_2` bindings:

```json
{
    "array_name": "bindings",
    "operation": "swap",
    "where": {
        "binding_name": "#example_binding_1"
    },
    "target": {
        "binding_name": "#example_binding_2"
    }
}
```

Replace the existing `#example_binding_1` binding to the new `#replacement_binding` binding:

```json
{
    "array_name": "bindings",
    "operation": "replace",
    "where": {
        "binding_name": "#example_binding_1"
    },
    "value": {
        "binding_name": "#replacement_binding"
    }
}
```

Remove the existing `#example_binding_1` binding:

```json
{
    "array_name": "bindings",
    "operation": "remove",
    "where": {
        "binding_name": "#example_binding_1"
    }
}
```

## Related Documentation

- [Control Properties](<../../JSON UI DOCUMENTATION/Properties/control.md>)
- [Compatibility Best Practices](<../Best Practices/compatibility.md>)
- [Adding HUD Elements Tutorial](../../Tutorials/add_hud_elements.md)
