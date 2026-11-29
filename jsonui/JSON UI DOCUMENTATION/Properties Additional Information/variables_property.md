# Variables Property

Additional information for the `variables` property defined in [Control](../Properties/control.md).

## requires

**Type:** `string`

**Default Value:** Not specified.

**Description:** Condition which determines whether the following variable values are applied. Accepts `$variables` (including [Global Variables](<../Global Variables/global_variables.md>)), but not `#bindings`.

## Single Variable Block

If you only have one condition block to use, you can use `"variables": {}`:

**File:** `RP/ui/example_file.json`

```json
{
  "element": {
    "size": "$el_size",
    "$el_size|default": ["100%", 20],
    "variables": {
      "requires": "$var_condition",
      "$el_size": ["100%", 30]
    }
  }
}
```

## Multiple Variable Blocks

If you have multiple condition blocks, use an array `"variables": [{}]`:

**File:** `RP/ui/example_file.json`

```json
{
  "element": {
    "size": "$el_size",
    "offset": "$el_offset",
    "$el_offset|default": [0, 40],
    "$el_size|default": ["100%", 20],
    "variables": [
      {
        "requires": "$var_condition",
        "$el_size": ["100%", 30]
      },
      {
        "requires": "$other_var_condition",
        "$el_offset": [0, 15],
        "$el_size": ["90%", 35]
      }
    ]
  }
}
```

## Related Documentation

- [Control](../Properties/control.md)
- [Global Variables](<../Global Variables/global_variables.md>)
