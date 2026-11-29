# General JSON UI Guides Index

Core concepts, syntax, architecture, compatibility/performance best practices, and type conversion for Minecraft Bedrock JSON UI.

## Introduction

- [Structure, UI Defs, Global Variables, Namespaces, and Screens](./Introduction/structure_and_ui_defs.md) — System files (`_ui_defs.json`, `_global_variables.json`), namespaces, and screen structure.
- [Elements and Animations](./Introduction/elements_and_animations.md) — Basic UI elements, element types, and animation types.
- [Variables and Operators](./Introduction/variables_and_operators.md) — Operators (`+`, `-`, `*`, `/`, `=`, `>`, `<`, `and`, `or`, `not`), defining variables, and deriving variables.
- [Bindings](./Introduction/bindings.md) — Global, view, collection, and collection-details bindings.
- [Conditional Rendering](./Introduction/conditional_rendering.md) — Conditional rendering with variables (`$`) and bindings (`#`).
- [String Formatting](./Introduction/string_formatting.md) — Unicode byte width rules and format specifiers (`%.Ns`, etc.).
- [Button Mappings](./Introduction/button_mappings.md) — Mapping types (`focused`, `pressed`, `global`) and common mouse/keyboard/controller button IDs.
- [Modifications](./Introduction/modifications.md) — Non-intrusive array modification operations (`insert_*`, `move_*`, `swap`, `replace`, `remove`) with examples.

## Best Practices

- [Maximizing Compatibility](<./Best Practices/compatibility.md>) — Minimal modifications, modification strategies, avoiding nested tree overrides, single entry point, and custom namespaces.
- [Maximizing Performance](<./Best Practices/performance.md>) — Minimizing operators, bindings, and unneeded controls.

## Type Conversion

- [Type Conversion](<./Type Conversion/type_conversion.md>) — String to Number, Number to String, Float to String, and Boolean to Number techniques.

## Related Sections

- [JSON UI Documentation (Reference)](<../JSON UI DOCUMENTATION/INDEX.md>)
- [Tutorials](../Tutorials/INDEX.md)
