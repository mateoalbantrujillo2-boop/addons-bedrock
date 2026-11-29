# Variables and Operators

## Using Operators

You can use operators in JSON UI, along with `$variables` and `#bindings`, in common properties such as `size` and `offset`.

### Addition

**Operator:** `+`

**Examples:** `"100% + 420px"` `($text + ' my')` `($index + 2)` `('#' + $bdg_nm + '_name')`

### Subtraction

**Operator:** `-`

**Examples:** `"100% - 69px"` `($text - ' my')` `($index - 13)`

### Multiplication

**Operator:** `*`

**Examples:** `($var * 9)` `(#value * 5)`

### Division

**Operator:** `/`

**Examples:** `($var / 12)` `(#value / 2)`

### Equal to

**Operator:** `=`

**Examples:** `($var = 12)` `($var = 'this_text')` `(#name = 'Wither')`

### Greater than

**Operator:** `>`

**Examples:** `(#value > 13)`

### Less than

**Operator:** `<`

**Examples:** `($var < 4)`

### Greater or equal than

**Operator:** `> or =`

**Examples:** `(#value > 2 or #value = 2)`

### Less or equal than

**Operator:** `< or =`

**Examples:** `(#value < 2 or #value = 2)`

### Logical AND

**Operator:** `and`

**Examples:** `($is_school and $is_open)`

### Logical OR

**Operator:** `or`

**Examples:** `($is_cool or $is_awesome)`

### Logical NOT

**Operator:** `not`

**Examples:** `(not #name)` `(not (#name = 'text'))` `(not $name)`

## Variables

Variables are not only limited to the `_global_variables.json` file. Instead, it can be used and denoted directly within other namespaces as well to carry data from one element to the other.

### Defining variables

The symbol `$` is added at the beginning of each string to denote it as a variable. Variables can store integers, floats, booleans, strings, and arrays.

**File:** `vanilla/ui/example_file.json`

```json
{
  "test_element": {
    ...
    // Define variables
    "$array_variable": [ 10, 10 ],
    "$string_variable": "foobar",
    "$float_variable": 1.0,
    "$string_variable2": "my_button.template_button",

    // Use variables
    "size": "$array_variable",
    "text": "$string_variable",
    "alpha": "$float_variable",

    // You can also use variables to reference another element as a child element
    "controls": [
      { "foobar@$string_variable2": {} }
    ]
  }
}
```

### Deriving variables

You can also derive variables from another element as such:

**File:** `vanilla/ui/example_file.json`

```json
{
  "foobar": {
    ...
    "$cool_variable": 1,
    "$rad_variable": false
  },

  // Element "fizzbuzz" extends "foobar"
  // and replaces the `$cool_variable` value with 2
  // while `$rad_variable` remains unchanged.
  "fizzbuzz@foobar": {
    "$cool_variable": 2
  }
}
```

Any property to the derived element will be completely overwritten when changed.

## Related Documentation

- [Variables Property Reference](<../../JSON UI DOCUMENTATION/Properties Additional Information/variables_property.md>)
- [Global Variables Reference](<../../JSON UI DOCUMENTATION/Global Variables/global_variables.md>)
- [Conditional Rendering](./conditional_rendering.md)
- [Performance Best Practices](<../Best Practices/performance.md>)
