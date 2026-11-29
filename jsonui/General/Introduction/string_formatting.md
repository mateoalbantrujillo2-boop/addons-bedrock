# String Formatting

String formatting is used in JSON UI to access or manipulate parts of a string using format specifiers. Format specifiers are multiplied with strings in variables or bindings to return a transformed result.

### Unicode Character Width

String length in format specifiers is measured in **bytes**, not character count. Each character takes up a number of bytes depending on its Unicode code point:

- Characters `U+0000`-`U+007F` (e.g., letters, numbers, basic symbols) use **1 byte**
- Characters `U+0080`-`U+07FF` (e.g., `§`, Latin-1 accents) use **2 bytes**
- Characters above `U+07FF` (e.g., emojis, non-Latin scripts, custom glyphs) use **3 bytes**

If a string is read incorrectly (i.e., cutting off a multi-byte character in the middle), the last character may fail to render. For example, if a 3 bytes character is sliced at **2 bytes** with `%.2s`, it will not display at all.

### Format Specifiers

Assuming the variable **$var** is defined as:

```json
"$var": "abcdefghijklmn"
```

The following format specifiers can be used:

- `%.ns`
    Truncates the string to the first **n byte**.
    Example: `('%.7s' * $var)` returns `abcdefg`.

- `%0ns`
    Returns the full string if its length is **n or more byte**, otherwise returns `0`.
    Example:
    `('%04s' * $var)` returns `abcdefghijklmn`
    `('%015s' * $var)` returns `0`

- `%n.xs`
    Returns **x byte** from the start, padded with **leading spaces** to reach **n byte** in total.
    Example: `('%7.4s' * $var)` returns `   abcd`.

- `%-n.xs`
    Returns **x byte** from the start, padded with **trailing spaces** to reach **n byte** in total.
    Example: `('%-7.4s' * $var)` returns `abcd   `.

- `%ns`
    Adds **spaces to the start** to make the total length **n byte**, if needed.
    Example: `('%15s' * $var)` returns ` abcdefghijklmn`.

- `%-ns`
    Adds **spaces to the end** to make the total length **n byte**, if needed.
    Example: `('%-15s' * $var)` returns `abcdefghijklmn `.

Remember that the usage of this format is limited.

## Related Documentation

- [Type Conversion](<../Type Conversion/type_conversion.md>)
- [Variables and Operators](./variables_and_operators.md)
