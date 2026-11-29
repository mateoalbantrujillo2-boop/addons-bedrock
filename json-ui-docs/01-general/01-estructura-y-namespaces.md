# Estructura, Namespaces, Pantallas y Elementos

> Fundamentos de JSON UI: archivos de sistema, `_ui_defs.json`, variables globales, namespaces, pantallas, tipos base de elementos y concepto de animaciones.

## Introduction
> **Tip:** This page is outlined with information containing the basics of JSON UI. For a more detailed documentation, you may check the [JSON UI Documentation](../02-referencia/01-elementos-y-layout.md) page instead.

The game's user interface is data-driven and can be modified. It allows us to modify how certain user interfaces would render and, to some extent, behave. To get started, all vanilla UI files are stored in `RP/ui/...` folder.

JSON UI may contain the following files:

### System files

These are built-in files used in JSON UI:

-   `_global_variables.json` - used for denoting default variables for later use
-   `_ui_defs.json` - for referencing the files used on the UI

### Screens

These are files which contains elements that are called to render a screen:

-   `hud_screen.json` - shows the main gameplay screen where in-game features such as the hotbar is rendered
-   `inventory_screen.json` - shows the player's inventory screen
-   etc.

### Templates

These are files which stores JSON UI elements to be used by other namespaces, such as screens:

-   `ui_common.json` - contains elements such as the button which is referenced on most other namespaces such buttons for the settings screen
-   `ui_template_*.json` - contains elements that are neatly organized to be used by other namespaces

## UI Defs

The `_ui_defs.json` file references all JSON UI files in an array.

You can make new files, for example we'll add `RP/ui/button.json` and `RP/my_ui/main_menu.json`. In the file, we would list them as such:

**Archivo:** `RP/ui/_ui_defs.json`

```json
{
    "ui_defs": ["ui/button.json", "my_ui/main_menu.json"]
}
```

-   Make sure to append the full filepath of the UI you are referencing - including the file extension (e.g. `*.json`), from the resource pack root folder!
-   Only reference new UI files you have added in your pack. You don't need to reference vanilla files nor other third-party JSON UI files, as it automatically gets merged with other packs.
-   You may use custom file paths outside the `RP/ui/...` folder, or reference files in a sub-folder within the `RP/ui/...` folder.
-   You may append custom file extensions other than `*.json` - so long as the file contents are valid and written in JSON.

## Global Variables

We can denote a variable `"$info_text_color"` and its value of `[0.8, 0.8, 0.8]` within the `_global_variables.json` file as such:

**Archivo:** `RP/ui/_global_variables.json`

```json
{
    "$info_text_color": [0.8, 0.8, 0.8]
}
```

Other elements in different JSON UI files can then reference this variable to be used for later:

**Archivo:** `vanilla/my_ui/file1.json`

```json
{
  "some_info": {
    ...
    "text": "Hey",
    "color": "$info_text_color"
  }
}
```

**Archivo:** `vanilla/my_ui/file2.json`

```json
{
  "info": {
    ...
    "text": "Information",
    "color": "$info_text_color"
  }
}
```

-   You can add more variables with their values in place, separated in a comma, within the `_global_variables.json` file.
-   Variables stored in this file are constant and _one-sided_. And therefore, you cannot modify the default variable in one namespace to be then used by the other.

## Namespaces

Namespaces are identifiers for the UI files. They are used to access elements in some files across all other files. When adding a new namespace, it must have a unique name.

For instance, we have an element `foobar` in the namespace `one`:

**Archivo:** `vanilla/ui/file_a.json`

```json
{
  "namespace": "one",

  "foobar": {...}
}
```

We can then reference the same element above into a different namespace `two`:

**Archivo:** `vanilla/ui/file_b.json`

```json
{
  "namespace": "two",

  "fizzbuzz@one.foobar": {...}
}
```

When referencing elements from different namespaces, it must have the following format:

```json
"[element_name]@[namespace_reference].[element_name_reference]"
```

## Screens

Screen files contain user interfaces which are called upon in appropriate situations, such as for instance the `inventory_screen.json` file for rendering the player's inventory screen. Within these files contains a root element which the game directly accesses data from.

Screens are special in that it can only access data, where other screens may not.

## Elements

A JSON UI element is the basic form of data within JSON UI. Elements must have a unique name for each namespace so as to not have a conflict with other elements of the same name yet may have different functions.

Here the element `type` is `label` so it will render a text of `Hello World` when called:

**Archivo:** `vanilla/ui/example_file.json`

```json
{
    "test_element": {
        "type": "label",
        "text": "Hello World"
    }
}
```

### Types

The following are some of the element types, which are possible values for the `type` property:

-   `label` - for creating text objects
-   `image` - for rendering images from a filepath provided
-   `button` - for creating interactive and clickable elements
-   `panel` - an empty container where you can store all other elements that may overlap to each other
-   `stack_panel` - an empty container where you can store all other elements in a stack that doesn't overlap to each other
-   `grid` - uses another element as a template, and then renders it repeatedly in multiple rows and columns
-   `factory` - renders an element based off of another element, is capable of calling hardcoded values and variables
-   `custom` - is paired with another property `renderer` which renders hardcoded JSON UI elements
-   `screen` - elements that are called by the game directly, usually root panel elements

## Animations

When using the `anim_type` property in place of the `type` property, you can create animations to animate other elements.

Animation elements can then be referenced on other non-animation element types, such as `label` and `panel`.

**Archivo:** `vanilla/ui/example_file.json`

```json
{
  "namespace": "example_nm",

  "anim_size": {
    "anim_type": "size",
    "easing": "linear",
    "from": [ "100%", 27 ],
    "to": [ "100% + 3px", 30 ],
    "duration": 1.25
  },

  "anim_alpha": {
    "anim_type": "alpha",
    "easing": "linear",
    "from": 1,
    "to": 0.5,
    "duration": 2
  },

  "test_animated_element": {
    ...
    "anims": [
      "@example_nm.anim_size",
      "@example_nm.anim_alpha"
    ]
  }
}
```

### Types

The following are the list of element types, which are possible values for the `anim_type` property:

-   `alpha` - accepts float values, animates the opacity of the element
-   `offset` - accepts an array, animates the position of the element relative to its anchor
-   `size` - accepts an array, animates the size in ( width, height )
-   `flip_book` - accepts integer values, animates the image in flipbook texture or frame by frame
-   `uv` - accepts an array, animates the image depending on the UV texture
-   `color` - accepts float RGB values from 0.0 to 1.0, animates the color of the element
-   `wait` - accepts number values, used for waiting/staying purposes
-   `aseprite_flip_book` - like a `flip_book` animation, uses sprite sheets. More info [here](../03-tutoriales/06-animaciones-aseprite.md)
-   `clip`
