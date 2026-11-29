# Variables, Operadores y Formato de Cadenas

> Operadores matemáticos/lógicos, definición y derivación de variables, propiedad `variables` con `requires` y especificadores de formato Unicode.

## Using Operators

You can use operators in JSON UI, along with `$variables` and `#bindings` into common properties such as `size` and `offset`. Here's a list of properties you can use:

| Operator Name | Operator | Examples |
| --- | --- | --- |
| Addition | + | `"100% + 420px"` `($text + ' my')` `($index + 2)` `('#' + $bdg_nm + '_name')` |
| Subtraction | - | `"100% - 69px"` `($text - ' my')` `($index - 13)` |
| Multiplication | \* | `($var * 9)` `(#value * 5)` |
| Division | / | `($var / 12)` `(#value / 2)` |
| Equal to | = | `($var = 12)` `($var = 'this_text')` `(#name = 'Wither')` |
| Greater than | > | `(#value > 13)` |
| Less than | < | `($var < 4)` |
| Greater or equal than | > or = | `(#value > 2 or #value = 2)` |
| Less or equal than | < or = | `(#value < 2 or #value = 2)` |
| Logical AND | and | `($is_school and $is_open)` |
| Logical OR | or | `($is_cool or $is_awesome)` |
| Logical NOT | not | `(not #name)` `(not (#name = 'text'))` `(not $name)` |

## Variables

Variables are not only limited to the `_global_variables.json` file. Instead, it can be used and denoted directly within other namespaces as well to carry data from one element to the other.

### Defining variables

The symbol `$` is added at the beginning of each string to denote it as a variable. Variables can store integers, floats, booleans, strings, and arrays.

**Archivo:** `vanilla/ui/example_file.json`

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

**Archivo:** `vanilla/ui/example_file.json`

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

## Variables Property

| Name | Type | Description |
| --- | :---: | --- |
| `requires` | string | Condition which determines whether the following variable values are applied. Accepts `$variables` but not `#bindings`. |

If you only have one variable to use, you should just use `"variables": {}`

**Archivo:** `RP/ui/example_file.json`

```json
{
  "element": {
    ...
    "size": "$el_size",
    "$el_size|default": ["100%", 20],
    "variables": {
      "requires": "$var_condition",
      "$el_size": ["100%", 30]
    }
  }
}
```

If you have multiple variables use `"variables": [{}]`

**Archivo:** `RP/ui/example_file.json`

```json
{
  "element": {
    ...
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

## String Formatting

String formatting is used in JSON UI to access or manipulate parts of a string using format specifiers. Format specifiers are multiplied with strings in variables or bindings to return a transformed result.

### Unicode Character Width

String length in format specifiers is measured in **bytes**, not character count. Each character takes up a number of bytes depending on its Unicode code point:

-   Characters `U+0000`-`U+007F` (e.g., letters, numbers, basic symbols) use **1 byte**
-   Characters `U+0080`-`U+07FF` (e.g., `§`, Latin-1 accents) use **2 bytes**
-   Characters above `U+07FF` (e.g., emojis, non-Latin scripts, custom glyphs) use **3 bytes**

If a string is read incorrectly (i.e., cutting off a multi-byte character in the middle), the last character may fail to render. For example, if a 3 bytes character is sliced at **2 bytes** with `%.2s`, it will not display at all.

### Format Specifiers

Assuming the variable **$var** is defined as:

```json
"$var": "abcdefghijklmn"
```

The following format specifiers can be used:

-   `%.ns`
    Truncates the string to the first **n byte**.
    Example: `('%.7s' * $var)` returns `abcdefg`.

-   `%0ns`
    Returns the full string if its length is **n or more byte**, otherwise returns `0`.
    Example:
    `('%04s' * $var)` returns `abcdefghijklmn`
    `('%015s' * $var)` returns `0`

-   `%n.xs`
    Returns **x byte** from the start, padded with **leading spaces** to reach **n byte** in total.
    Example: `('%7.4s' * $var)` returns `   abcd`.

-   `%-n.xs`
    Returns **x byte** from the start, padded with **trailing spaces** to reach **n byte** in total.
    Example: `('%-7.4s' * $var)` returns `abcd   `.

-   `%ns`
    Adds **spaces to the start** to make the total length **n byte**, if needed.
    Example: `('%15s' * $var)` returns ` abcdefghijklmn`.

-   `%-ns`
    Adds **spaces to the end** to make the total length **n byte**, if needed.
    Example: `('%-15s' * $var)` returns `abcdefghijklmn `.

Remember that the usage of this format is limited.
