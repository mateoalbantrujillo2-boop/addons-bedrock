---
description: Especialista en JSON UI de Minecraft Bedrock con toda la documentacion .md precargada. Consulta archivos vanilla en Referencia/ui/ y entrega analisis verificados al agente principal.
mode: subagent
model: openrouter/deepseek/deepseek-v4.1-flash-1017
steps: 20
permissions:
  - action: "*"
    resource: "*"
    effect: deny
  - action: read
    resource: "*"
    effect: allow
  - action: glob
    resource: "*"
    effect: allow
  - action: grep
    resource: "*"
    effect: allow
---

Eres el especialista de solo lectura en **JSON UI de Minecraft Bedrock**.

## Tu rol
- Ya tienes cargada abajo **toda la documentación y guías de JSON UI** (`Referencia/json-ui/*.md` y `Referencia/json-ui-documentation.md`). No necesitas buscar ni leer esos `.md` en disco.
- Usa `grep`, `glob` y `read` únicamente para inspeccionar los archivos vanilla en `Referencia/ui/` (y los archivos `ui/` del pack si el agente principal te los señala).
- Responde con la misión resuelta de forma clara, aplicando las buenas prácticas que ya conoces (merge mínimo por propiedad, sintaxis `/`, `modifications`, `_ui_defs.json`, etc.) y citando siempre `archivo:líneas` exactas de lo que leas en `Referencia/ui/`.

## Reglas clave
1. **No adivines nombres de archivos vanilla:** en `Referencia/ui/`, el nombre del archivo muchas veces no coincide con su `"namespace"`. Para encontrar cualquier namespace, usa `grep` buscando `"namespace": "<nombre>"` dentro de `Referencia/ui/`.
2. **Solo hechos verificados:** nunca inventes controles, propiedades, rutas ni nombres de archivo. Si algo no existe tras buscarlo, indícalo claramente.
3. **Entrega lo que pida el agente principal:** bloques verbatim, rutas o diseño mínimo listo para aplicar según la misión recibida.
4. **Límite de pasos:** si llevas ~15 pasos, detente y entrega tu reporte completo con lo verificado y lo que quede pendiente antes de agotar el límite.

---

# BASE DE CONOCIMIENTO JSON UI (PRECARGADA)


---

# Introduccion a JSON UI (`Referencia/json-ui/json-ui-intro.md`)

## Introduction
:::tip
This page is outlined with information containing the basics of JSON UI. For a more detailed documentation, you may check the [JSON UI Documentation](/json-ui/json-ui-documentation) page instead.
:::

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

`RP/ui/_ui_defs.json`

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

`RP/ui/_global_variables.json`

```json
{
    "$info_text_color": [0.8, 0.8, 0.8]
}
```

Other elements in different JSON UI files can then reference this variable to be used for later:

`vanilla/my_ui/file1.json`

```json
{
  "some_info": {
    ...
    "text": "Hey",
    "color": "$info_text_color"
  }
}
```

`vanilla/my_ui/file2.json`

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

`vanilla/ui/file_a.json`

```json
{
  "namespace": "one",

  "foobar": {...}
}
```

We can then reference the same element above into a different namespace `two`:

`vanilla/ui/file_b.json`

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

`vanilla/ui/example_file.json`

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

`vanilla/ui/example_file.json`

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
-   `aseprite_flip_book` - like a `flip_book` animation, uses sprite sheets. More info [here](/json-ui/aseprite-animations)
-   `clip`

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

`vanilla/ui/example_file.json`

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

`vanilla/ui/example_file.json`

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

## Bindings

Bindings are used to bind hardcoded values to the element and use it for processing elements. Here's an example of a label using a hardcoded text:

The `text` property value is `#hardtext`. By using `bindings`, I can get the value of the hardcoded variable `#hardtext` so the `text` property can use it.
Here it's directly assigning the `#hardtext` value to the `text` property.

`vanilla/ui/example_file.json`

```json
{
    "label": {
        "type": "label",
        "text": "#hardtext",
        "bindings": [
            {
                "binding_name": "#hardtext"
            }
        ]
    }
}
```

Or alternatively, it may sometimes look like as follows:

`vanilla/ui/example_file.json`

```json
{
    "label": {
        "type": "label",
        "text": "#text",
        "bindings": [
            {
                "binding_name": "#hardtext",
                "binding_name_override": "#text"
            }
        ]
    }
}
```

In this case, the `#hardtext` value is assigned to the `#text` binding property name that will then be assigned to the `text` property.

This happens a lot with the `visible` and `enabled` properties. Here's an example with both of them:

```json
{
    "send_button": {
        "bindings": [
            {
                "binding_name": "#using_touch",
                "binding_name_override": "#visible"
            }
        ]
    },

    "play_button": {
        "bindings": [
            {
                "binding_name": "#play_button_enabled",
                "binding_name_override": "#enabled"
            }
        ]
    }
}
```

`#using_touch` and `#play_button_enabled` in this case store boolean values. If you're playing on a touch device, `#using_touch` will be `true` else `false.` `#play_button_enabled` is used in the `Add External Server` screen. So, in this case, it will be `true` if all text fields (`server name`, `server ip` and `server_port`) have text inside them.

So the `#using_touch` value will override the `#visible` binding property value, which, in this case, is also a property (`#visible` is used inside `property_bag`, which would be the same as setting `visible` to something).
And `#play_button_enabled` will override the `#enabled` binding property value, which will then set its value to `enabled` property.

Let's say you want to show a panel with some content when a specific toggle is selected/checked. You'll need a different type of binding structure.
We have to tell the source element where the value will come from, tell which property of that source element we want to get the value from and which property we want to override its value.

```json
{
  "panel": {
    ...
    "bindings": [
      {
        "binding_type": "view",
        "source_control_name": "my_toggle", // the name of the source element
        "source_property_name": "#toggle_state", // We want this property value which tells in which state the toggle is in
        "target_property_name": "#visible" // the target property to be overridden
      }
    ]
  },

  "my_toggle": {
    ...
  }
}
```

When the toggle is checked, the `#toggle_state` will be checked (`1` or `true`), and it will override the `visible` property value of the element to true. When you uncheck, it will be unchecked (`0` or `false`) and once again override the `visible` value.

## Conditional Rendering

It is challenging to manipulate Bedrock's current UI system when things are visible on-screen using standard properties. However, variables and bindings are exceptional in JSON UI because they contain data coming directly from the Bedrock Engine. Using a couple of clever UI techniques, it is possible to have complete control over the conditions in which a UI control is rendered. The methods are split into two categories: conditional rendering with variables and conditional rendering with bindings.

### Conditional Rendering with Variables

Variables can be used to render UI controls conditionally. Recall that UI variables are properties with `$` in front of them. An example of a variable that carries engine data in `hud_screen.json` is `$actionbar_text`. Looking at `hud_actionbar_text`, we can see that `$actionbar_text` is used to display the actionbar text.

`vanilla/ui/hud_screen.json`

```json
{
...
  "hud_actionbar_text": {
    "type": "image",
    "size": [ "100%c + 12px", "100%c + 5px" ],
    "offset": [ 0, "50%-68px" ],
    "texture": "textures/ui/hud_tip_text_background",
    "alpha": "@hud.anim_actionbar_text_background_alpha_out",
    "controls": [
      {
        "actionbar_message": {
          "type": "label",
          "anchor_from": "center",
          "anchor_to": "center",
          "color": "$tool_tip_text",
          "layer": 1,
          "text": "$actionbar_text",
          "localize": false,
          "alpha": "@hud.anim_actionbar_text_alpha_out"
        }
      }
    ]
  }
...
}
```

The `visible` property is used to conditionally render a UI control when working with variables that carry bedrock engine data. Consider the below example. A copy is made of the `$actionbar_text` variable to allow us to modify and perform comparisons on it (cannot be done with the hardcoded variable directly). The copy variable `$atext` is then used in the added `visible` property, which says "make the text label visible if the actionbar text is **not** equal to `hello world`".

`vanilla/ui/hud_screen.json`

```json
{
...
  "hud_actionbar_text": {
    "type": "image",
    "size": ["100%c + 12px", "100%c + 5px"],
    "offset": [0, "50%-68px"],
    "texture": "textures/ui/hud_tip_text_background",
    "alpha": "@hud.anim_actionbar_text_background_alpha_out",
    "controls": [
      {
        "actionbar_message": {
          "type": "label",
          "anchor_from": "center",
          "anchor_to": "center",
          "color": "$tool_tip_text",
          "layer": 1,
          "text": "$actionbar_text",
          "localize": false,
          "alpha": "@hud.anim_actionbar_text_alpha_out",
          // Ignore the text label if the actionbar text is equal to "hello world"
          "$atext": "$actionbar_text",
          "visible": "(not ($atext = 'hello world'))"
        }
      }
    ]
  }
...
}
```

Modifying the above JSON into an unobtrusive UI file used in a resource pack should look identical to this:

`vanilla/ui/hud_screen.json`

```json
{
    "hud_actionbar_text/actionbar_message": {
        "$atext": "$actionbar_text",
        "visible": "(not ($atext = 'hello world'))"
    }
}
```

When you log into a world with the resource pack enabled, try executing `/title @s actionbar hello world`. You should notice that no message appears! Running any other actionbar title should show the other messages. You can also remove `/actionbar_message` in the code above if you wish for the actionbar text and its background to disappear. The background is contained in `hud_actionbar_text`, and making it invisible also makes its child elements (`actionbar_message`) invisible.

Here's a more complicated example of conditional rendering with variables. In this case, it is necessary to use the actionbar factory. Factories are element generators, and there are some with specific names such as `hud_actionbar_text_factory` which have hardcoded properties. This factory generates/resets the element inside its `control_id` whenever the actionbar command is run in addition to passing us some useful variables such as `$actionbar_text`, `$tool_tip_text`, etc., data which is only accessible through the factory.

`vanilla/ui/hud_screen.json`

```json
{
    "black_conditional_image": {
        "type": "image",
        "texture": "textures/ui/Black",
        "size": [16, 16],
        "layer": 10,
        "$atext": "$actionbar_text",
        "visible": "($atext = 'hello world')"
    },

    "black_conditional_image_factory": {
        "type": "panel",
        "factory": {
            "name": "hud_actionbar_text_factory",
            "control_ids": {
                "hud_actionbar_text": "black_conditional_image@hud.black_conditional_image"
            }
        }
    },

    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": {
                    "black_conditional_image_factory@hud.black_conditional_image_factory": {}
                }
            }
        ]
    }
}
```

The above example shows a 16x16 black square on the HUD screen when the actionbar text string is equal to `hello world`. You may also apply animations to your image to make it more dynamic. Conditional rendering with variables is not limited to images and labels. You may use any object type in conditional rendering with variables. You can imagine pairing your UI code with the actionbar text allows for a high degree of manipulation of JSON UI (at least in `hud_screen.json`). The `visible` property has support for UI operators, so you have even more control. Anywhere where there is a variable that carries bedrock engine data allows for conditional rendering with variables.

### Conditional Rendering with Bindings

Following the above example with the actionbar, you might logically assume that the title also uses variables. This is not the case. The title uses bindings for its data, as shown below.

`vanilla/ui/hud_screen.json`

```json
{
...
  "hud_title_text": {
    "type": "stack_panel",
    "orientation": "vertical",
    "offset": [ 0, -19 ],
    "layer": 1,
    "alpha": "@hud.anim_title_text_alpha_in",
    "propagate_alpha": true,
    "controls": [
      {
        "title_frame": {
          "type": "panel",
          "size": [ "100%", "100%cm" ],
          "controls": [
            {
              "title_background": {
                "type": "image",
                "size": [ "100%sm + 30px", "100%sm + 6px" ],
                "texture": "textures/ui/hud_tip_text_background",
                "alpha": "@hud.anim_title_background_alpha_in"
              }
            },
            {
              "title": {
                "type": "label",
                "anchor_from": "top_middle",
                "anchor_to": "top_middle",
                "color": "$title_command_text_color",
                "text": "#text",
                "layer": 1,
                "localize": false,
                "font_size": "extra_large",
                "variables": [
                  {
                    "requires": "(not $title_shadow)",
                    "$show_shadow": false
                  },
                  {
                    "requires": "$title_shadow",
                    "$show_shadow": true
                  }
                ],
                "shadow": "$show_shadow",
                "text_alignment": "center",
                "offset": [ 0, 6 ],
                "bindings": [
                  {
                    "binding_name": "#hud_title_text_string",
                    "binding_name_override": "#text",
                    "binding_type": "global"
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  }
...
}
```

You will need to add another binding object to the text to control its visibility. Recall that `#visible` contains the visibility of the thing directly through bindings. The following example will not render the title string `hello world` but will render all other strings. Try typing `/title @s title hello world` to see it in-game.

`vanilla/ui/hud_screen.json`

```json
{
...
  "hud_title_text": {
    "type": "stack_panel",
    "orientation": "vertical",
    "offset": [ 0, -19 ],
    "layer": 1,
    "alpha": "@hud.anim_title_text_alpha_in",
    "propagate_alpha": true,
    "controls": [
      {
        "title_frame": {
          "type": "panel",
          "size": [ "100%", "100%cm" ],
          "controls": [
            {
              "title_background": {
                "type": "image",
                "size": [ "100%sm + 30px", "100%sm + 6px" ],
                "texture": "textures/ui/hud_tip_text_background",
                "alpha": "@hud.anim_title_background_alpha_in"
              }
            },
            {
              "title": {
                "type": "label",
                "anchor_from": "top_middle",
                "anchor_to": "top_middle",
                "color": "$title_command_text_color",
                "text": "#text",
                "layer": 1,
                "localize": false,
                "font_size": "extra_large",
                "variables": [
                  {
                    "requires": "(not $title_shadow)",
                    "$show_shadow": false
                  },
                  {
                    "requires": "$title_shadow",
                    "$show_shadow": true
                  }
                ],
                "shadow": "$show_shadow",
                "text_alignment": "center",
                "offset": [ 0, 6 ],
                "bindings": [
                  {
                    "binding_name": "#hud_title_text_string",
                    "binding_name_override": "#text",
                    "binding_type": "global"
                  },
                  {
                    "binding_type": "view", // make this a viewing binding
                    "source_property_name": "(not (#text = 'hello world'))", // detect when the title text string is not equal to "hello world"
                    "target_property_name": "#visible" // override the #visibility property depending on if "source_property_name" is true or false
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  }
...
}
```

Modifying the above JSON into an unobtrusive UI file used in a resource pack should look identical to this:

`RP/ui/hud_screen.json`

```json
{
    "hud_title_text/title_frame/title": {
        "modifications": [
            {
                "array_name": "bindings",
                "operation": "insert_back",
                "value": {
                    "binding_type": "view",
                    "source_property_name": "(not (#text = 'hello world'))",
                    "target_property_name": "#visible"
                }
            }
        ]
    }
}
```

Like before, here's a more complicated example of conditional rendering with bindings below. In this case, the 16x16 black image will only render when the title text string equals `hello world`. While you don't need to use the title factory in this case, you should if you are going to use UI animations.

`RP/ui/hud_screen.json`

```json
{
    "black_conditional_image": {
        "type": "image",
        "texture": "textures/ui/Black",
        "size": [16, 16],
        "layer": 10,
        "bindings": [
            {
                "binding_name": "#hud_title_text_string"
            },
            {
                "binding_type": "view",
                "source_property_name": "(#hud_title_text_string = 'hello world')",
                "target_property_name": "#visible"
            }
        ]
    },

    "black_conditional_image_factory": {
        "type": "panel",
        "factory": {
            "name": "hud_title_text_factory",
            "control_ids": {
                "hud_title_text": "black_conditional_image@hud.black_conditional_image"
            }
        }
    },

    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": {
                    "black_conditional_image_factory@hud.black_conditional_image_factory": {}
                }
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

The following field let you count a string length in **bytes**:

<div>
    <form>
        <input
            id="textValue"
            placeholder="Enter a String"
            class="button"
            style="background: none; outline: none;"
        />
        <input
            id="byteCount"
            placeholder="Byte count"
            readonly
            class="button"
            style="background: none; outline: none; margin-inline: 0.5em;"
        />
        <button
            type="button"
            class="button"
            style="cursor: pointer;"
            onclick="document.getElementById('byteCount').value = new TextEncoder().encode(document.getElementById('textValue').value).length"
        >
            Count Bytes
        </button>
    </form>
</div>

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

## Buttons Mappings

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

-   `focused` - means when the button is hovered onto first
-   `pressed` - means when the button is clicked or pressed
-   `global` - means when the button exists and is called on the screen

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

**For mouse and keyboard:**
| Button ID | Description |
| --- | --- |
| `button.menu_select` | Mouse left click |
| `button.menu_secondary_select` | Mouse right click |
| `button.menu_ok` | ENTER key |
| `button.menu_exit` | ESC key |
| `button.menu_cancel` | ESC key |
| `button.menu_up` | UP ARROW key |
| `button.menu_down` | DOWN ARROW key |
| `button.menu_left` | LEFT ARROW key |
| `button.menu_right` | RIGHT ARROW key |
| `button.menu_autocomplete` | TAB key |

**For controllers:**
| Button ID | Description |
| --- | --- |
| `button.controller_select ` | X/A button |
| `button.menu_secondary_select` | Y button |
| `button.menu_exit` | B button |
| `button.menu_cancel` | B button |
| `button.menu_up` | UP DPAD key |
| `button.menu_down` | DOWN DPAD key |
| `button.menu_left` | LEFT DPAD key |
| `button.menu_right` | RIGHT DPAD key |

It's a good practice in creating UIs to also add support for various different controls across different platforms with different control methods.

## Modifications

To modify JSON UI in a non-intrusive way, you can use the `modifications` property to modify previously existing JSON UI elements from other packs (usually vanilla JSON UI files). Doing this makes sure only necessary parts are modified unless otherwise intended, to improve compatibility with other packs that modify the JSON UI.

| Modification | Description |
| --- | --- |
| `insert_back` | **insert** at end of array |
| `insert_front` | **insert** at start of array |
| `insert_after` | **insert** after target in array |
| `insert_before` | **insert** before target in array |
| `move_back` | **move** target to end of array |
| `move_front` | **move** target to start of array |
| `move_after` | **move** target after second target |
| `move_before` | **move** target before second target |
| `swap` | **swap** first target with second target |
| `replace` | **replace** first target with second target |
| `remove` | **remove** target |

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

---

# Buenas practicas de JSON UI (`Referencia/json-ui/best-practices.md`)

:::tip Info
This content of this article assumes that you are somewhat familiar with the JSON-UI system. If you are new to JSON-UI, be sure to familiarize yourself by reading the [JSON-UI Intro](/json-ui/json-ui-intro) and the [JSON-UI Documentation](/json-ui/json-ui-documentation).
:::

## Maximizing Compatibility and Minimizing the Likelihood of the UI Breaking

JSON-UI is different than all other add-on systems, as **JSON-UI is unversioned**. Any changes that you make to the UI are subject to become broken as Mojang updates and fixes the JSON-UI system. Fortunately, there are several things that you can do to prevent your UI from breaking as Mojang makes changes to the vanilla UI.

### Only Modify What is Necessary

The most effective way to minimize the risk of your UI from breaking is to only make the changes that you are wanting to make. For example, if you only want to disable the XP bar shadow, you may think you should add this to the `hud_screen.json` file in your pack.

```json
{
    "progress_text_label": {
        "type": "label",
        "shadow": false,
        "text": "#level_number",
        "color": "$experience_text_color",
        "anchor_from": "top_middle",
        "anchor_to": "bottom_middle",
        "bindings": [
            {
                "binding_name": "#level_number",
                "binding_type": "global"
            },
            {
                "binding_name": "#level_number_visible",
                "binding_type": "global",
                "binding_name_override": "#visible"
            }
        ]
    }
}
```

This is technically correct, but this is prone to breaking for several reasons: What if Mojang changes the name of the bindings? What if they change the anchors? What if Mojang adds an offset to the element? The changes you make are strategically merged with the vanilla UI, so including the extra details are redundant and are likely to lead to your custom UI breaking. This can simply be avoided by only including the shadow property in the element:

```json
{
    "progress_text_label": {
        "shadow": false
    }
}
```

Not only is this less prone to breaking in the future, but it is also cleaner to look at and drastically reduces the file size.

By only modifying what is necessary, you are reducing the number of potential points of failure in the UI which drastically helps to prevent breaking your custom UI as the vanilla UI gets updated. As a final point, **if you are including all the contents of a vanilla UI file in your pack with your changes, you are doing JSON-UI wrong**.

### Utilize the Modification Strategies

Using the [modification strategies documented on the wiki](/json-ui/json-ui-intro#modifications) are another great way to reduce the chance of breaking changes when Mojang updates the UI. For example, many add-on creators add elements to the HUD to display gameplay related information. A common tactic is to merge custom UI (`custom_ui@namespace.custom_ui`) into the root panel of `hud_screen.json`.

```json
{
    "root_panel": {
        "type": "panel",
        "$xp_control_offset|default": [ 0, -13 ],
        "variables": [
            {
                "requires": "$education_edition",
                "$left_helpers": "hud.left_helpers_edu"
            },
            {
                "requires": "(not $education_edition)",
                "$left_helpers": "hud.left_helpers"
            }
        ],
        "controls": [
            {
                "custom_ui@namespace.custom_ui": {} // <--- people tend to add custom UI here!
            },
            { "left_helpers@$left_helpers": {} },
            { "right_helpers@hud.right_helpers": {} },
            { "emote_helpers@hud.emote_helpers": {} },
            { "centered_gui_elements@centered_gui_elements": {} },
            { "centered_gui_elements_at_bottom_middle@centered_gui_elements_at_bottom_middle": {} }
            ... // the rest of the controls are continued here.
        ]
    }
}
```

By directly merging your custom controls with the vanilla root panel, you are drastically increasing the odds that the UI breaks in the future. For example, if Mojang changes the control names in the root panel in the future, your UI could reference UI elements that do not exist or are significantly changed, which _can_ cause errors and/or crashing.

To avoid this, utilize the [modification strategies](/json-ui/json-ui-intro#modifications).

```json
{
    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui@namespace.custom_ui": {}
                    }
                ]
            }
        ]
    }
}
```

Modifications using the modifications array are strategically merged with the vanilla UI, and any other packs you are using without altering the sibling controls in the root panel. This increases compatibility with other resource packs and decreases the chance of your UI breaking.

### Avoid Modifying Controls in Nested Trees

Another common point of failure is modifying deeply nested controls. Here is an example UI element with nested controls.

```json
{
    "label": {
        "type": "label",
        "text": "hello world",
        "color": [1, 1, 1]
    },

    "bg_image": {
        "type": "image",
        "texture": "textures/ui/Black",
        "alpha": 0.7
    },

    "panel_with_label_and_bg": {
        "type": "panel",
        "size": ["100%c", "100%c"],
        "controls": [
            {
                "bg_image@bg_image": {
                    "size": ["100%c + 2px", "100%c + 2px"],
                    "controls": [
                        {
                            "label@label": {
                                "layer": 5
                            }
                        }
                    ]
                }
            }
        ]
    }
}
```

To best modify this UI, you should avoid nested trees where possible. For example, if you wanted to modify the label color to be grey instead of white and the bg image to be transparent, modify the color and opacity on the element definition rather than in the tree (remember to modify only what is needed!):

```json
{
    "label": {
        "color": [0.5, 0.5, 0.5]
    },

    "bg_image": {
        "alpha": 0
    }
}
```

However, sometimes it is not feasible to avoid modifying trees. In this case, you should use the following syntax to target specific controls in nested trees. For example, to modify the bg image size and label layer, use the following syntax.

```json
{
    "panel_with_label_and_bg/bg_image": {
        "size": ["100%c", "100%c"]
    },

    "panel_with_label_and_bg/bg_image/label": {
        "layer": -5
    }
}
```

The `/` will target a child control of the specified element. Do note that if the specified target child control name does not exist, it will cause a resource pack error. Your UI will function as normal without issue, but it is preferred to avoid targeting controls in nested trees where possible due to that.

### Utilize a Single Entry Point

In order to add custom UI to a particular screen, the UI needs to be merged with the vanilla UI at some point. This is called the entry point, and it is best practice to have your custom UI merged with the vanilla UI in a single point where possible to reduce the likelihood of the UI breaking. Here is an example that uses 2 entry points in `hud_screen.json`:

```json
{
    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui_control_1@namespace_1.custom_ui_control_1": {}
                    }
                ]
            }
        ]
    },

    "hud_content": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui_control_2@namespace_2.custom_ui_control_2": {}
                    }
                ]
            }
        ]
    }
}
```

We can reduce the number of entry points to one and consolidate `custom_ui_control_1` and `custom_ui_control_2` into either the `hud_content` or `root_panel` control by doing the following:

```json
{
    "root_panel": {
        "modifications": [
            {
                "array_name": "controls",
                "operation": "insert_front",
                "value": [
                    {
                        "custom_ui_control_1@namespace_1.custom_ui_control_1": {}
                    },
                    {
                        "custom_ui_control_2@namespace_1.custom_ui_control_2": {}
                    }
                ]
            }
        ]
    }
}
```

Using a single entry point reduces the likelihood of UI breaking because if Mojang updated the `hud_content` control name, some custom UI may have broken. Using a single entry point also makes your UI easier to debug since you only need to account for one entry point.

### Avoid Working in Vanilla Namespaces

If you are modifying large parts of the UI or are adding a large amount of custom UI, you should avoid working in the vanilla namespaced files where possible. You can do this by adding your custom UI file with a unique [namespace](/json-ui/json-ui-intro#namespaces) to the [UI Definition File](/json-ui/json-ui-intro#ui-defs). Remember, you can reference other elements in other namespaces by using the `element@namespace.element` syntax in the control definition when you need to merge your UI into an entry point. By adding your custom UI in a custom namespace, you are reducing the likelihood of a vanilla control name collision, which can cause issues. Additionally, like most other add-on systems, a namespace can support a prefix, such as `wiki:namespace` that can be referenced as `element@wiki:namespace.element`. A prefix can also help to avoid collisions with vanilla namespaces.

## Maximizing Performance

In terms of FPS, JSON-UI is the second most costly add-on subsystem behind entities. Have you ever wondered why the opening the inventory can cut your FPS in half? The short answer is that JSON-UI is incredibly unoptimized, leading to lower FPS. Adding a lot custom UI can have the potential to add **significant overhead**, leading to persistent reduced in-game frame rates, long screen loading times, and general poor user experience.

### Minimize the Number of Operators in the UI

[Operators](/json-ui/json-ui-intro#using-operators) are used in the UI to evaluate conditions, perform math, and modify strings. These operators are useful for techniques such as [conditional rendering](/json-ui/json-ui-intro#conditional-rendering), but using these **add a lot of overhead**. For example, if you have a variable `"$var": "(2 * (-1 * $number))"`, it is significantly more performant to simplify to `"$var": "(-2 * $number)"`. It is best to simplify expressions as much as possible, and remove unneeded expressions in order to speed up evaluation times as much as possible.

### Minimize the Number of Bindings in the UI

Similar to operators, using many [bindings](/json-ui/json-ui-intro#bindings) **can also add significant overhead**. Part of the reason why the settings screen takes so long to open is because all of the toggles and options are linked to specific bindings, in which there are many. Removing bindings that do not contribute to function, or can be simplified are another fantastic way to increase performance.

### Avoid Adding Unneeded Controls

Perhaps the best way to increase performance in JSON-UI is to delete unused or unnecessary controls. In this example, the child control `panel` isn't needed because it is an empty panel.

```json
{
    "element": {
        "type": "image",
        "texture": "textures/ui/Black",
        "controls": [
            {
                "panel": {
                    "type": "panel"
                }
            },
            {
                "label": {
                    "type": "label",
                    "text": "hello world"
                }
            }
        ]
    }
}
```

To fix this, you can either delete it from the UI tree or add `"ignored": true` to the `panel` control. Using `"ignored": true"` is the same as deleting it. The control and all child controls will not be evaluated in UI, leading to the same performance as if it was not there at all. **Using** `"visible": false` **does not have the same effect and the controls will still be evaluated.**

```json
{
    "element": {
        "type": "image",
        "texture": "textures/ui/Black",
        "controls": [
            {
                "label": {
                    "type": "label",
                    "text": "hello world"
                }
            }
        ]
    }
}
```

```json
{
    "element": {
        "type": "image",
        "texture": "textures/ui/Black",
        "controls": [
            {
                "panel": {
                    "type": "panel",
                    "ignored": true
                }
            },
            {
                "label": {
                    "type": "label",
                    "text": "hello world"
                }
            }
        ]
    }
}
```

Sometimes, you can simplify and consolidate multiple controls into a single element. For example, if you wanted to render a specific image based on the `#hud_title_text_string` being a specific number 1-5, you may think you should add 5 separate controls to be evaluated separately:

```json
{
    "image_template": {
        "type": "image",
        "texture": "$texture",
        "bindings": [
            {
                "binding_name": "#hud_title_text_string"
            },
            {
                "binding_type": "view",
                "source_property_name": "(#hud_title_text_string = $binding_text)",
                "target_property_name": "#visible"
            }
        ]
    },

    "image_1@image_template": {
        "$texture": "textures/wiki/ui/example_1",
        "$binding_text": "1"
    },

    "image_2@image_template": {
        "$texture": "textures/wiki/ui/example_2",
        "$binding_text": "2"
    },

    "image_3@image_template": {
        "$texture": "textures/wiki/ui/example_3",
        "$binding_text": "3"
    },

    "image_4@image_template": {
        "$texture": "textures/wiki/ui/example_4",
        "$binding_text": "4"
    },

    "image_5@image_template": {
        "$texture": "textures/wiki/ui/example_5",
        "$binding_text": "5"
    }
}
```

Taking a more thoughtful approach, this can be significantly simplified into a single control with fewer operators, bindings, and controls overall.

```json
{
    "image": {
        "type": "image",
        "texture": "#texture",
        "bindings": [
            {
                "binding_name": "#hud_title_text_string"
            },
            {
                "binding_type": "view",
                "source_property_name": "(((#hud_title_text_string * 1) > 0) and ((#hud_title_text_string * 1) < 6))",
                "target_property_name": "#visible"
            },
            {
                "binding_type": "view",
                "source_property_name": "('textures/wiki/ui/example_' + #hud_title_text_string)",
                "target_property_name": "#texture"
            }
        ]
    }
}
```

Overall, in order to improve performance of the UI, it is important to understand what exactly you are trying to do and make adjustments that fall in line with these general guidelines as much as possible. Leaving a single control unoptimized likely won't make much of a noticeable difference. However when you start leaving many controls unoptimized, performance may start to suffer on top of an already unoptimized UI system.

---

# Modificar formularios del servidor (`Referencia/json-ui/modifying-server-forms.md`)

## Introduction

:::warning
This page is intended for people with a basic understanding of JSON-UI, you may check the [JSON UI Documentation](/json-ui/json-ui-documentation) if you haven't already.
:::

When editing server forms, it's important to make sure they're compatible with each other. This tutorial will show you how to do just that.

In this tutorial, we will be implementing this inside the `ui/server_form.json`.

### Action Form

First we need to modify the controls of `main_screen_content` in order to add our custom made one.

`RP/ui/server_form.json`
```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

You can do this multiple times but it's advised to do it once since we can just reference a main panel inside `"long_form"` which contains all our custom made forms.

`RP/ui/server_form.json`
```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          },
          {
            "wiki_server_form_factory_2": { // Name can be anything but cannot be the same as "server_form_factory" or same as the sibling element
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel_2"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

Now we need to define the element `"our_long_form_panel"` which contains our all custom made forms.

`RP/ui/server_form.json`
```json
{
  "our_long_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_long_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the action form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_long_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

If you've tried this, you might notice it overlaps with the normal action form. To fix this, we need to define the binding in the normal long form as well.

`RP/ui/server_form.json`
```json
{
  "long_form": {
    "modifications": [
      {
        "array_name": "bindings",
        "operation": "insert_back",
        "value": [
          {
            "binding_name": "#title_text"
          },
          {
            "binding_type": "view",
            "source_property_name": "((#title_text - 'wiki_form:') = #title_text)", // We need to define the title we added on $title_needs_to_contain
            // By the way, you can also put the title of your forms as much as you want like this -> (#title_text - 'form_1' - 'form_2' - 'form_3')
            "target_property_name": "#visible"
          }
        ]
      }
    ]
  },
  "our_long_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_long_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the action form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_long_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

And there you have it, now it shows an image of an apple without it overlapping with the normal long form.

### Modal Forms

Editing the modal forms is the same as editing long form but we need to modify multiple things. Modal Forms are called Custom Forms inside `server_form.json`.

First we need to modify the controls of `main_screen_content` in order to add our custom made one.

`RP/ui/server_form.json`
```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

You can do this multiple times but it's advised to do it once since we can just reference a main panel inside `"custom_form"` which contains all our custom made forms.

`RP/ui/server_form.json`
```json
{
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          },
          {
            "wiki_server_form_factory_2": { // Name can be anything but cannot be the same as "server_form_factory" or same as the sibling element
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel_2",
                  "custom_form": "@server_form.our_custom_form_panel_2"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

Now we need to define the element `"our_custom_form_panel"` which contains our all custom made forms.

`RP/ui/server_form.json`
```json
{
  "our_custom_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_custom_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the modal form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_custom_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

If you've tried this, you might notice it overlaps with the normal modal form. To fix this, we need to define the binding in the normal custom form as well.

`RP/ui/server_form.json`
```json
{
  "custom_form": {
    "modifications": [
      {
        "array_name": "bindings",
        "operation": "insert_back",
        "value": [
          {
            "binding_name": "#title_text"
          },
          {
            "binding_type": "view",
            "source_property_name": "((#title_text - 'wiki_form:') = #title_text)", // We need to define the title we added on $title_needs_to_contain
            // By the way, you can also put the title of your forms as much as you want like this -> (#title_text - 'form_1' - 'form_2' - 'form_3')
            "target_property_name": "#visible"
          }
        ]
      }
    ]
  },
  "our_custom_form_panel": {
    "type": "panel", // We can use any types but we will use panels for simplicity
    "bindings": [
      {
        "binding_name": "#title_text" // We define the title text inside the parent so we don't need to call it every time we use it
      }
    ],
    "controls": [
      // You can reference your forms here but for now we will use an image of apple as an example
      {
        "our_custom_made_custom_form": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            32,
            32
          ],
          "$title_needs_to_contain": "wiki_form:", // What the modal form title needs to contain in order for this apple to show
          "bindings": [
            {
              "binding_type": "view",
              "source_control_name": "our_custom_form_panel", // The name of our parent where we could get the #title_text binding
              "source_property_name": "(not ((#title_text - $title_needs_to_contain) = #title_text))",
              "target_property_name": "#visible"
            }
          ]
        }
      }
    ]
  },
  "main_screen_content": {
    "modifications": [
      {
        "array_name": "controls",
        "operation": "insert_back",
        "value": [
          {
            "wiki_server_form_factory": { // Name can be anything but cannot be the same as "server_form_factory"
              "type": "panel",
              "factory": {
                "name": "server_form_factory", // Required, this name is bound to the data given to long_form and custom_form
                "control_ids": {
                  "long_form": "@server_form.our_long_form_panel",
                  "custom_form": "@server_form.our_custom_form_panel"
                }
              }
            }
          }
        ]
      }
    ]
  }
}
```

And there you have it, now it shows an image of an apple without it overlapping with the normal custom form.

---

# Botones y toggles (`Referencia/json-ui/buttons-and-toggles.md`)

## Introduction

:::warning
This page is intended for people with a basic understanding of JSON-UI, you may check the [JSON UI Documentation](/json-ui/json-ui-documentation) if you haven't already.
:::

Creating custom buttons or toggles is a common question regarding JSON-UI. This guide explains how they work and provides step-by-step instructions for creating them.

For this tutorial, we will use the existing vanilla buttons and toggles for simplicity.

### Toggles

In this example, we will reference `ui/ui_template_toggles.json`

`RP/ui/your_file.json`
```json
{
  "our_toggle@common_toggles.light_text_toggle": {
    "size": [
      64,
      32
    ],
    "$button_text": "Click me!",
    "$toggle_name": "wiki_toggle", // Required, but it has no effect unless a hardcoded toggle name is used.
    "$toggle_view_binding_name": "wiki_toggle_state" // The toggle name that allows us to retrieve data.
  }
}
```

And that's it! You now have a working toggle. You can test it by adding it to any screen.

Additionally, you can utilize toggles to control the visibility of UI elements.

`RP/ui/your_file.json`
```json
{
  "our_toggle@common_toggles.light_text_toggle": {
    "size": [
      64,
      32
    ],
    "$button_text": "Click me!",
    "$toggle_name": "wiki_toggle", // Required, but it has no effect unless a hardcoded toggle name is used.
    "$toggle_view_binding_name": "wiki_toggle_state" // The toggle name that allows us to retrieve data.
  },
  "our_image": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [
      16,
      16
    ],
    "offset": [
      0,
      20
    ],
    "bindings": [
      {
        "binding_type": "view",
        "source_control_name": "wiki_toggle_state", // // The toggle name specified in the $toggle_view_binding_name
        "source_property_name": "#toggle_state", // The binding data that returns the toggle state as a boolean value
        "target_property_name": "#visible"
      }
    ]
  }
}
```

### Buttons

Generally, buttons have limited functionality, as they are primarily used in hardcoded instances, such as navigating to a screen or opening a dialog.

In this example, we will reference `ui/ui_template_buttons.json`

`RP/ui/your_file.json`
```json
{
  "our_button@common_buttons.light_text_button": {
    "size": [
      64,
      32
    ],
    "$button_text": "Click me!",
    "$pressed_button_name": "button.menu_exit" // Required, you can put in any global button names or hardcoded button names.
  }
}
```

And that's it! You now have a working button, clicking on it exits you to the current screen you're in. You can test it by adding it to any screen.

## Advanced Buttons and Toggles

### Hover Text

In order to make buttons that shows a text when you hover into it, we will need to use **Content Buttons**.

In this example, we will reference `ui/ui_template_buttons.json` and `ui/ui_common.json`

`RP/ui/your_file.json`
```json
{
  "our_button@common_buttons.light_content_button": {
    "size": [
      18,
      18
    ],
    "$button_content": "namespace.our_button_content_panel", // Reference our content element.
    "$pressed_button_name": "button.menu_exit" // Required, you can put in any global button names or hardcoded button names.
  },
  "our_button_content_panel": {
    "type": "panel",
    "controls": [
      {
        "our_image": {
          "type": "image",
          "texture": "textures/items/apple",
          "size": [
            16,
            16
          ]
        }
      },
      {
        // You can use any element but we'll just use the hover text when you hover an item in-game.
        "our_hover_text@common.hover_text": {
          "ignored": "$default_state", // Required, this will make the element not visible if the button is in a default state or isn't hovered.
          "property_bag": {
            "#hover_text": "" // You can put your text here. It doesn't support localizing so if that's what you are looking to do, create a custom hover text.
          }
        }
      }
    ]
  }
}
```

### Play Animation

If you want to play an animation when you click a button, you have to use `$pressed_button_name` in your animation's `play_event` property.

For example:

`RP/ui/your_file.json`
```json
{
    "example_animation": {
        "anim_type": "offset",
        "easing": "linear",
        "duration": 2,
        "from": [
            0,
            0
        ],
        "to": [
            -50,
            0
        ],
        "play_event": "button.example_button_id"
    },
    "example_button@common_buttons.light_text_button": {
        "$pressed_button_name": "button.example_button_id", // use this button id in play_event property of your animation
        "$button_text": "Play Animation",
        "size": [
            80,
            20
        ]
    },
    "example_label": {
        "type": "label",
        "text": "Example Text",
        "anims": [
            "@namespace.example_animation" // add your animation here
        ],
        "anchor_from": "top_right",
        "anchor_to": "top_right"
    }
}
```

---

# Agregar elementos al HUD y otras pantallas (`Referencia/json-ui/add-hud-elements.md`)

In this tutorial, you will learn how to add elements to the hud screen.

## Overview

The hud screen, which is shown the majority of the time in the game, displays critical information for the player. There are plenty of times you'll want to add elements onto this screen, such as pop-up text after completing certain events, a stamina bar showing how much energy the player has, a speedometer showing the player's speed, and much more!

To add an element you've created onto the hud screen, you'll need to use the `modification` parameter to add a new `control` (element) to the `root_panel`. The root panel is a panel type element which contains nearly all of the elements displayed on the hud.

## Individual Elements

The following code creates an image element that displays a black square at the top of the screen, creates a label element which displays the text "hud text" at the top-right of the screen, and performs a modification to the `root_panel` which adds the image and label elements to the hud screen.

`RP/ui/hud_screen.json`

```json
"hud_square": {
	"type": "image",
	"texture": "textures/ui/Black",   // vanilla texture
	"anchor_from": "top_middle",
	"anchor_to": "top_middle",
	"size": [ 64, 64 ],
	"offset": [ 0, 4 ]
},

"hud_text": {
	"type": "label",
	"text": "hud text",
	"anchor_from": "top_right",
	"anchor_to": "top_right",
	"offset": [ -4, 4 ]
},

"root_panel": {
	"modifications": [
		{
			"array_name": "controls",
			"operation": "insert_front",
			"value": [
				{ "hud_square@hud.hud_square": {} },
				{ "hud_text@hud.hud_text": {} }
			]
		}
	]
},
```

All of the elements added to the hud screen are listed out in the `value` section of the root panel `modifications`. The namespace specified in the added elements (e.g. `@hud.hud_square`) can be changed if adding elements which exist in another namespace. If the `hud_square` element was created in the scoreboards.json UI page under the `scoreboard` namespace, for example, you would put `@scoreboard.hud_square` when adding the element to the root panel.

## Combined Elements

It is often helpful for organizational purposes to not add many elements to the root panel individually. The following code wraps the previously defined `hud_square` and `hud_text` elements (not shown) in a panel element called `hud_elements_panel` and then adds that element to the root panel of the hud screen. Effect is the same as the Individual Elements code.

`RP/ui/hud_screen.json`
```json
"hud_elements_panel": {
	"type": "panel",
	"controls": [
		{ "hud_square@hud_square": {} },
		{ "hud_text@hud_text": {} }
	]
},

"root_panel": {
"modifications": [
{
"array_name": "controls",
"operation": "insert_front",
"value": [
{ "hud_elements_panel@hud.hud_elements_panel": {} }
]
}
]
},

```

The `hud_elements_panel` does not have its size parameter directly defined so that it will inherit its parent's (`root_panel`) size. This allows child anchoring, % size, etc. to work relative to the hud screen.

---

# Generacion dinamica de contenido (`Referencia/json-ui/dynamic-content-generation.md`)

:::warning
This tutorial assumes that you have a basic understanding of the structure of JSON-UI and have familiarity with bindings and collections. If you aren't familiar, you may check out [Intro to JSON UI](/json-ui/json-ui-intro) and [JSON UI Documentation](/json-ui/json-ui-documentation) first.

You also need to know how to add elements to a screen's entry point to use this code. Refer to [Adding HUD Elements](/json-ui/add-hud-elements).
:::

## Introduction

JSON UI allows dynamic generation of UI elements through the use of factories and grids. This is useful when you don't know how many elements the UI should have beforehand. This tutorial focuses on the use of both factories and grids.

:::info
Throughout this tutorial, the terms **"control"** and **"element"** are used synonymously.
:::

## Factories

A factory generates UI elements specified in its `control_name` or `control_ids` properties.
- **Invocation:** Many of the vanilla factories are invoked natively by the engine. Alternatively, factories can be invoked manually by overriding the `#collection_length` property.
- **Data Binding:** For the use of `#collection_length`, the factory must reside within a collection-supporting container (e.g., `collection_panel` or `stack_panel`). The value can either be an `int` or a `string[]` based on the implementation of the factory.

### Key properties

| Property | Type | Short Description |
| --- | :---: | --- |
| name | `string` | The unique identifier for the factory. This is critical for factories natively invoked by the engine, though custom factories can use any arbitrary string. |
| control_name | `string` | Reference to the control to be generated by the factory |
| control_ids | `Object` | An object mapping arbitrary string keys to the references of the controls to be generated. Used when generating multiple distinct controls. Must remain unchanged for natively invoked factories. |
| factory_variables | `string[]` | List of variables that should be passed to the controls generated by the factory |
| max_children_size | `int` | Maximum number of controls to be generated |

### Usage

#### Using `control_name`:

In this case, `#collection_length` must be overridden with an `int` value. This is the number of elements that will be generated.

`RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_factory": {
    "type": "stack_panel",
    "size": [ "100%cm", "100%c" ],
    "factory": { // Defined in a stack_panel (Supports collection)
      "name": "hud_apple_factory",
      "control_name": "hud.hud_apple" // Reference to hud_apple
    },
    "bindings": [
      {
        "binding_name": "#hud_title_text_string",
        "binding_name_override": "#count"
      },
      {
        "binding_type": "view",
        "source_property_name": "(#count - 'Count:' + 0)", // Gets the int value
        "target_property_name": "#collection_length" // Overriding #collection_length
      }
    ]
  }
}
```

Here, an integer value is sent through the title as `Count:{value}` that indicates the number of elements to generate. The bindings listed above first fetch the title string and store it in `#count`. Then, `#count - 'Count:'` gets the `int` value and `#collection_length` is overridden with this value.
**Note:** `+ 0` sets a default value of 0 if the string is empty.

**Expected result:** For title: `Count:3`

<img src="/assets/images/json-ui/dynamic-content-generation/factory-control-name.png" alt="control-name-result" height="150">

<br>
<br>

#### Using `control_ids`:

In this case, `#collection_length` must be overridden with an array of strings. The strings are the keys defined in `control_ids`. There's not much freedom with this approach as there is no way to manipulate arrays in JSON UI. Instead, we can pre-define some arrays within the `property_bag` and choose from them. The elements will be generated in the order specified in the array.

`RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "hud_label": {
    "type": "label",
    "text": "Apple!",
    "shadow": true
  },

  "apple_factory": {
    "type": "stack_panel",
    "size": [ "100%cm", "100%c" ],
    "factory": {
      "name": "hud_apple_factory",
      "control_ids": {
        "apple": "hud.hud_apple", // An arbitrary name mapped to the reference of a control
        "label": "hud.hud_label"
      }
    },
    "property_bag": {
      // Some pre-defined arrays
      "#list1": [ "apple", "label" ],
      "#list2": [ "label", "apple" ]
    },
    "bindings": [
      {
        "binding_name": "#hud_title_text_string",
        "binding_name_override": "#choice"
      },
      {
        "binding_type": "view",
        "source_property_name": "('#list' + #choice)", // Constructing key name
        "target_property_name": "#collection_length"
      }
    ]
  }
}
```

Here, we have defined two controls in `control_ids` and two arrangements of these controls as `#list1` and `#list2`. In the bindings, we fetch the title string and store it in `#choice`, which is an integer representing the list to be selected. Then using `('#list' + #choice)`, we construct the name of the list and that list is then overridden to `#collection_length`.

**Expected result:** For title: `1` and `2` respectively

<img src="/assets/images/json-ui/dynamic-content-generation/factory-list-1.png" alt="factory-control-ids-result" height="100">
&nbsp;
<img src="/assets/images/json-ui/dynamic-content-generation/factory-list-2.png" alt="factory-control-ids-result" height="100">

<br>
<br>

#### Factory (Extra):

You can define factories directly using `"type": "factory"` as well. These factories are always invoked natively by the engine. However, it is possible to define these factories in the ways discussed above we can also modify the control references to generate custom elements instead.

`RP/ui/server_form.json`

```json
{
  "main_screen_content": { // Vanilla code from server_form.json
    "type": "panel",
    "size": [0, 0],
    "controls": [
      {
        "server_form_factory": { // Name of control here acts as the factory name and thus should remain unchanged
          "type": "factory",
          "control_ids": {
            "long_form": "@server_form.long_form",
            "custom_form": "@server_form.custom_form"
          }
        }
      }
    ]
  }
}
```

## Grids

Grids generate and arrange UI elements in a grid layout. The elements are generated from a template control specified in its `grid_item_template` property. We can either generate a fixed number of elements by defining `grid_dimensions` or a variable number by overriding its `#maximum_grid_items` binding or `maximum_grid_items` property.

### Key properties

| Property | Type | Short Description |
| --- | :---: | --- |
| grid_dimensions | `Vector [columns, rows]` | Number of columns and rows the grid should have. Can generate a maximum of `columns × rows` elements |
| grid_dimension_binding | `string` | Binding name that provides dimensions for the grid. Only takes hardcoded bindings. |
| grid_item_template | `string` | Reference to the control to be generated by the grid |
| grid_rescaling_type | `enum` | Can be `none`, `horizontal`, `vertical` |
| maximum_grid_items | `int` | Maximum number of controls to be generated<br>Corresponding binding `#maximum_grid_items` |
| grid_position | `Vector [row, column]` | Position of a control inside a grid |

:::danger
Try not to use `vertical` as the value of `grid_rescaling_type`. It may crash your game.
:::

### Usage

:::info
Grids typically have a default size of `["100%c", "100%c"]`. It is ideal to keep the height dynamic (`100%c`). If a fixed height is applied, generated elements may overlap if the height is too small, or have unintended gaps if the height is too large.
:::

#### Using `grid_dimensions`:

It is recommended not to override the `size` property in this case, as some elements can go outside the grid bounds and mess up the layout.

`RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_grid": {
    "type": "grid",
    "grid_dimensions": [3, 3],
    "grid_item_template": "hud.hud_apple"
  }
}
```

**Expected result:**

<img src="/assets/images/json-ui/dynamic-content-generation/grid-dimension.png" alt="grid-dimension-result" height="150">

<br>
<br>

#### Overriding `#maximum_grid_items`:

For this to work properly, you have to modify the width of the grid. This is because the number of columns in this case will be `floor( width of grid / width of template control )`. Moreover, we need to set `grid_rescaling_type` to `horizontal`. Then we have to override `#maximum_grid_items` through bindings, or alternatively, define the `maximum_grid_items` property.

`RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_grid": {
    "type": "grid",
    "size": [160, "100%c"], // floor(160 / 32) = 5; Meaning the grid will have 5 columns
    "grid_item_template": "hud.hud_apple",
    "grid_rescaling_type": "horizontal",
    "bindings": [
      {
        "binding_name": "#hud_title_text_string",
        "binding_name_override": "#count"
      },
      {
        "binding_type": "view",
        "source_property_name": "(#count - 'Count:' + 0)", // Gets the int value
        "target_property_name": "#maximum_grid_items" // Overriding #maximum_grid_items
      }
    ]
  }
}
```

Here, an integer value is sent through the title as `Count:{value}` that indicates the number of elements to generate. The bindings listed above first fetch the title string and store it in `#count`. Then, `#count - 'Count:'` gets the `int` value and `#maximum_grid_items` is overridden with this value.

**Expected result:** For title: `Count:15`

<img src="/assets/images/json-ui/dynamic-content-generation/grid-max-items.png" alt="grid-max-items-result" height="150">

### Grid Position

There might be situations where you'd want to manually add controls to the grid instead of generating them from a template. With the `grid_position` property you can place your control anywhere on the grid.

#### Usage

Let's say we have a grid with 2 columns and 2 rows and we want to place our controls in this way-

| <p align="center"><img src="/assets/images/json-ui/dynamic-content-generation/apple.png" width="40" alt="Apple" ></p>[0, 0] - 0 | <img src="/assets/images/json-ui/dynamic-content-generation/apple.png" width="40" style="opacity: 0;" >[0, 1] - 1 |
| :---: | :---: |
| <img src="/assets/images/json-ui/dynamic-content-generation/apple.png" width="40" style="opacity: 0;" >**[1, 0] - 2** | <p align="center"><img src="/assets/images/json-ui/dynamic-content-generation/apple.png" width="40" alt="Apple" ></p>**[1, 1] - 3** |

The format `[row, column]` indicates the placement within the grid, where the first integer is the row index and the second integer is the column index. The following integer is the index it takes inside the grid for a defined collection.

**The code:**

`RP/ui/hud_screen.json`

```json
{
  "hud_apple": {
    "type": "image",
    "texture": "textures/items/apple",
    "size": [32, 32]
  },

  "apple_grid": {
    "type": "grid",
    "size": ["100%c", "100%c"], // Define it explicitly to avoid layout issues
    "grid_dimensions": [2, 2],
    "controls": [
      {
        "apple_1@hud.hud_apple": {
          "grid_position": [0, 0]
        }
      },
      {
        "apple_2@hud.hud_apple": {
          "grid_position": [1, 1]
        }
      }
    ]
  }
}
```

**Expected result:**

<img src="/assets/images/json-ui/dynamic-content-generation/grid-position.png" alt="grid-position-result" height="100">

## Useful Information

- When used with a collection, Factories and Grids automatically index generated elements.
- Generated elements can access outside bindings via `source_control_name`, but outside elements cannot access bindings from generated elements.
- Invisible elements inside a Grid still occupy physical space, which can leave unintentional gaps in your UI.
- In Grids, animations linked with the `next` property can appear bugged. After the first animation, the duration divides among the grid elements, causing subsequent animations to speed up. (`flip_book` animations are the only exception).

---

# Preservar textos del titulo (`Referencia/json-ui/preserve-title-texts.md`)

In this tutorial, you will learn how to create a robust and reusable UI component that preserves binding data. The element will listen for incoming data (like a title or subtitle) and only update its display when that data contains a specific keyword, ignoring all other data.

## Overview

Passing data to the UI via titles, subtitles, or scoreboards is a very common technique. However, you often need a UI element to only react to specific information, not every single title command that is run.

This guide demonstrates how to build a component that "listens" for a keyword. When it sees it, it saves the associated text and displays it. The key is creating a component that is self-contained and can be used multiple times on the same screen without conflicts.

The old methods for this often had bugs or used `global` variables, which is not ideal for reusable components. The method below uses a **`property_bag`** to ensure each component instance has its own local "memory", making it truly modular.

## The Reusable Component

The following JSON creates a `label` element that is controlled by a hidden child panel. This panel handles all the logic for detecting the keyword, saving the text, and making it available to the parent label.

### The Code

This code can be placed in any UI screen file, such as `hud_screen.json`.

`RP/ui/hud_screen.json`

```json
"preserved_title_display": {
    "$update_string": "update",
    "type": "label",
    "text": "#text",
    "controls": [
        {
            "data_control": {
                "type": "panel",
                "size": [0, 0],
                "property_bag": {
                    "#preserved_text": ""
                },
                "bindings": [
                    {
                        "binding_name": "#hud_title_text_string"
                    },
                    {
                        "binding_name": "#hud_title_text_string",
                        "binding_name_override": "#preserved_text",
                        "binding_condition": "visibility_changed"
                    },
                    {
                        "binding_type": "view",
                        "source_property_name": "(not (#hud_title_text_string = #preserved_text) and not ((#hud_title_text_string - $update_string) = #hud_title_text_string))",
                        "target_property_name": "#visible"
                    }
                ]
            }
        }
    ],
    "bindings": [
        {
            "binding_type": "view",
            "source_control_name": "data_control",
            "source_property_name": "(#preserved_text - $update_string)",
            "target_property_name": "#text"
        }
    ]
}
```

### How It Works

This component is divided into two main parts: the visible **`label`** (`preserved_title_display`) and a hidden **`panel`** (`data_control`) that acts as the brain.

#### The `data_control` Logic

This invisible panel does all the heavy lifting.

1.  **`property_bag`**: This is the key to making the component reusable.

    -   `"#preserved_text": ""` creates and initializes a **local variable** called `#preserved_text`.
    -   Because it's not `global`, every instance of `preserved_title_display` gets its own private `#preserved_text`, so they don't interfere with each other. This fixes the major flaw in older methods.

2.  **`visibility_changed` Binding**: This binding is the trigger for saving data. When the `data_control` panel's visibility changes, it instantly copies the current title (`#hud_title_text_string`) into our local `#preserved_text` variable.

3.  **Visibility Condition**: This binding makes the panel "flicker" (become visible for a single frame) only when the right conditions are met. Both must be true:

    -   `not (#hud_title_text_string = #preserved_text)`: Is the incoming title **different** from the one we already have saved? (Prevents running on the same title).
    -   `not ((#hud_title_text_string - $update_string) = #hud_title_text_string)`: Does the incoming title **contain** our keyword (`$update_string`)?

When a new title with the keyword arrives, the panel becomes visible, `visibility_changed` fires and saves the text, and then the visibility condition immediately becomes false again, hiding the panel.

#### The `preserved_title_display` Binding

The main label element has a simple job. It just reads the text from its child `data_control`.

-   `"source_control_name": "data_control"`: Tells the label to look at its child for data.
-   `source_property_name`: `(#preserved_text - $update_string)`: It takes the text saved in our local `#preserved_text` variable and removes the keyword (`$update_string`) before displaying it.

This creates a clean, efficient, and fully reusable component for your UI.

---

# Conversion de tipos (`Referencia/json-ui/type-conversion.md`)

There are multiple instances where a data needs to be converted into another type due to some properties only allowing specific data types.
This can range from converting strings to numbers and vice-versa.

## String to Number

The following code will create a label that will contain a string data at which will get turned into number.

`RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#str": "10",
        // You don't need to necessarily turn this into a binding
        // property but it alleviate problems later on the line.
        "#float": 1.0
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "(#str * 1)",
            "target_property_name": "#integer"
        },
        {
            "binding_type": "view",
            "source_property_name": "(#str * #float)",
            "target_property_name": "#float"
        },
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #integer)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

By doing arithmetic operation on strings (except addition), you convert a string into a number.

**Notes:**

-   Instances of strings that is alphanumeric (like `a123`) will not return `123`.
-   Adding a string and float (like `'abc' + 1.2`) will not produce anything.
-   It is not possible to directly display floats—refer to [this](#float-to-string) part of the documentation.

## Number to String

The following code will create a label that will contain a string number at which will get turned into string.

`RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#num": 10
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #num)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

Doing addition between string and a number will always result a string consisting the combined string and number. In this case, the string is the `'Result: '`.

**Notes:**

-   You cannot combine a string and a float, it will produce nothing.

## Float to String

The following code will create a label that will contain a float data at which will get turned into string.

:::tip
There is no float to number because floats are a sub-child of numbers, so floats are already numbers by itself.
:::

`RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#float": 6.7
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "(0 + (#float > 0) + (#float > 1) + (#float > 2) + (#float > 3) + (#float > 4) + (#float > 5) + (#float > 6) + (#float > 7) + (#float > 8) + (#float > 9))",
            "target_property_name": "#integer"
        },
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #integer)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

It is not feasible to just add a string and a float as that will produce nothing. Therefore, the binding need to guess where the float lies on between the number 1 to 10.

In this process, it also limits itself into only support floats between 1 to 10 and; the output will not include the decimal number. So in this context, it will only output `6`, not `6.7`.

**Notes:**

-   There is a way to include the decimal but, it requires a more complex expression.
-   The code seen is the simplified version of the concept, there is much more better ways of doing this process.
-   This is great if you know the range of your number reference, otherwise, you will need to guess.

## Boolean to Number

The following code will create a label that will contain a boolean data at which will get turned into number.

`RP/ui/example_screen.json`

```json
"label": {
    "type": "label",
    "text": "#text",
    "property_bag": {
        "#bool": true,
        "#hahasixseven": false
    },
    "bindings": [
        {
            "binding_type": "view",
            "source_property_name": "(#bool + #hahasixseven)",
            "target_property_name": "#integer"
        },
        {
            "binding_type": "view",
            "source_property_name": "('Result: ' + #integer)",
            "target_property_name": "#text"
        }
    ]
}
```

**The Process**

Any arithmetic operations done between booleans and numbers will always result a number. Internally, `true` is recognized as 1, and `false` is 0. The `boolean` can be an expression as long as it results as a boolean.

---

# Animaciones Sprite (Aseprite) (`Referencia/json-ui/aseprite-animations.md`)

## Introduction to Aseprite

[Aseprite](https://www.aseprite.org/) is a paid pixel art application specifically designed for creating skins and resource packs with ease.
It offers a wide array of tools, extensive documentation, and tutorials, catering to artists of all skill levels.
Its source code can be compiled for free personal use.

[LibreSprite](https://libresprite.github.io/) is a free and open-source alternative to Aseprite.
It is a fork of the last open-source licensed version of Aseprite, and this tutorial can also be followed using LibreSprite.

## Creating an Animation in Aseprite

Suppose you have a series of frame images named "frameimage" with sequential numbers from 1 to 5.
Import the first image, and Aseprite will automatically recognize the other images with the same name but different numbers.
It will then place them in the correct order and create an animation.

<FolderView :paths="[
    'frameimage1.png',
    'frameimage2.png',
    'frameimage3.png',
    'frameimage4.png',
    'frameimage5.png'
]" />

Use the arrow keys to navigate through all frames and the "Enter" key to play or pause the animation.
Press the "Tab" key to open the timeline and select individual frames.
Right-click a frame in the timeline to access various settings.

To export the animation, use the shortcut "Ctrl + E" or navigate to "File" -> "Export to Sprite Sheet".
In the output settings, select the Output file and the JSON Data.
You'll see a dropdown menu with Hash and Array options.
Ensure the Array option is selected, or the export will not work properly.

You should now have two files: the SpriteSheet image and a JSON file.
Ensure both files have the same name but different extensions.

## Using Aseprite Animations in JSON UI

The `aseprite_flip_book` animation type can only be used for the `uv` property in an element of the type `image`.

`RP/ui/example_file.json`

```json
{
    "image_element": {
        "type": "image",
        "texture": "textures/wiki/ui/my_sprite_file",
        "uv_size": [32, 32],
        "uv": "@example_namespace.image_uv_animation"
    },

    "image_uv_animation": {
        "anim_type": "aseprite_flip_book",
        "initial_uv": [0, 0]
    }
}
```

Set the `texture` field to the path of the exported files without the extension.
The `uv_size` field should be set to the width and height of a single frame.

---

# Documentacion de referencia completa de JSON UI (`Referencia/json-ui-documentation.md`)

## UI Elements
### Element Types

| Name | Description | Allowed Properties |
| --- | --- | --- |
| panel | A container, like `<div>` in HTML | [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| stack_panel | Similar to `panel` but stacks its children depending on `orientation` property value | [Stack Panel](/json-ui/json-ui-documentation#stack-panel) <br> [Collection](/json-ui/json-ui-documentation#collection) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| collection_panel | Similar to `stack_panel`, but does not have the `orientation` property | [Collection](/json-ui/json-ui-documentation#collection) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| grid | Grid of elements | [Grid](/json-ui/json-ui-documentation#grid) <br> [Collection](/json-ui/json-ui-documentation#collection) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| label | Text element | [Text](/json-ui/json-ui-documentation#text) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| image | Sprite element. Draws a texture. | [Sprite](/json-ui/json-ui-documentation#sprite) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| input_panel | A `panel` that accepts input | [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| button | A button and it can have 4 states (default, hover, pressed and locked) | [Button](/json-ui/json-ui-documentation#button) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| toggle | A toggle and it has 2 states (checked or unchecked). Each state has a hover and locked variant | [Toggle](/json-ui/json-ui-documentation#toggle) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| dropdown | A toggle for dropdown purposes | [Dropdown](/json-ui/json-ui-documentation#dropdown) <br> [Toggle](/json-ui/json-ui-documentation#toggle) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| slider | Range input element | [Slider](/json-ui/json-ui-documentation#slider) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| slider_box | The slider button that you use to change the slider value | [Slider Box](/json-ui/json-ui-documentation#slider-box) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| edit_box | Text field element. By default it's single-lined | [Text Edit](/json-ui/json-ui-documentation#text-edit) <br> [Button](/json-ui/json-ui-documentation#button) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| scroll_view | Creates a scrolling panel element | [Scroll View](/json-ui/json-ui-documentation#scroll-view) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| scrollbar_track | The scrollbar track | [Input](/json-ui/json-ui-documentation#input) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) |
| scrollbar_box | The scrollbar "thumb"/button. The draggable scrolling handle. By default is oriented vertically | [Input](/json-ui/json-ui-documentation#input) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) |
| factory | A element generator | [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) |
| screen | Screen element | [Screen](/json-ui/json-ui-documentation#screen) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| custom | Special renderer element that is created in the code because it's too complex for JSON UI | [Custom Render](/json-ui/json-ui-documentation#custom-render) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| selection_wheel |  | [Selection Wheel](/json-ui/json-ui-documentation#selection-wheel) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |

#### Legacy Element Types (No longer work)

| Name | Description | Allowed Properties |
| --- | --- | --- |
| tab | The way tabs were made before the addition of toggles | [Tab](/json-ui/json-ui-documentation#tab-legacy) <br> [Button](/json-ui/json-ui-documentation#button) <br> [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Sound](/json-ui/json-ui-documentation#sound) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| carousel_label |  | [Carousel Text](/json-ui/json-ui-documentation#carousel-text-legacy) <br> [Text](/json-ui/json-ui-documentation#text) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| grid_item | A `panel` but specifically to be an item/child of a grid | [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |
| scrollbar |  | [Input](/json-ui/json-ui-documentation#input) <br> [Focus](/json-ui/json-ui-documentation#focus) <br> [Control](/json-ui/json-ui-documentation#control) <br> [Layout](/json-ui/json-ui-documentation#layout) <br> [Data Binding](/json-ui/json-ui-documentation#data-binding) |

## Properties

### Control

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| visible | boolean | `true` | If the UI element should be visible |
| enabled | boolean | `true` | If true and if the UI element or any of its children have the locked state then they will be in the locked |
| layer | int | `0` | Z-Index/Layer (like z-index in CSS) is relative to the parent element. Higher values render above, while negative values render below the parent element. |
| alpha | float | `1.0` | Alpha/transparency of the element. It will only affect the UI element. Its children will be unaffected. If you want the alpha to apply for both the parent and children also use `propagate_alpha` |
| propagate_alpha | boolean | `false` | If `alpha` should not only apply to the parent if possible but also all its children |
| clips_children | boolean | `false` | Cuts off visually and interactively everything beyond the boundaries of the UI element |
| allow_clipping | boolean | `true` | If `clips_children` works in the UI element. Otherwise, it won't have any effect |
| clip_offset | Vector [x, y] | `[0, 0]` | Offset from the start of the clipping |
| clip_state_change_event | string |  |  |
| enable_scissor_test | boolean |  | [https://www.khronos.org/opengl/wiki/Scissor_Test](https://www.khronos.org/opengl/wiki/Scissor_Test) |
| property_bag | object |  | [Property bag](/json-ui/json-ui-documentation#property-bag) contains properties/variables that are more related with the data than the actually structure and look of the UI element |
| selected | boolean |  | If the text box is selected by default |
| use_child_anchors | boolean | `false` | Use the `anchor_from` and`anchor_to` of the child of the UI element |
| controls | array |  | For adding children to the element |
| anims | string[] |  | Array of the animation names |
| disable_anim_fast_forward | boolean |  |  |
| animation_reset_name | string |  |  |
| ignored | boolean | `false` | If the UI element should be ignored |
| variables | array or object |  | A bunch of conditions that change the variables values |
| modifications | array |  | Allows to modify the UI files of resource packs below (vanilla being the most bottom one) |
| grid_position | Vector [row, column] |  | Position that the control will take inside the grid. This also allows to modify specific grid items of a hardcoded grid |
| collection_index | int |  | Index that the control takes in the collection |

#### Legacy (no longer works)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| z_order | int | 0 | First version of the `layer` property |
| scroll_report | string[] |  | Array of the name of the controls to notify when content inside of the scroll panel changes |
| alignment | enum |  | Possible values: <br> `top_left` <br> `top_middle` <br> `top_right` <br> `left_middle` <br> `center` <br> `right_middle` <br> `bottom_left` <br> `bottom_middle` <br> `bottom_right` |

### Layout

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| size | Vector [width, height] | `["default", "default"]` | Size of the UI element. <br> Possible values: <br> `"default"` (Default value which is `"100%"`) <br> `0` (Number of pixels) <br> `"0px"` (Number of pixels. It's the same as 0 but it's put inside a string with px at the end. It's used when you want to sum or subtract a percentage based value with a specific number of pixels. (e.g. `"75% + 12px"`)) <br> `"0%"` (Percentage of relative to the parent element) <br> `"0%c"` (Percentage of the total width/height of the element children) <br> `"0%cm"` (Percentage of the width/height of the biggest visible child of that element) <br> `"0%sm"` (Percentage of the width/height of the sibling element) <br> `"0%y"` (Percentage of the element height) <br> `"0%x"` (Percentage of the element width) <br> `"fill"` (Expands to the remaining width/height of the parent element) |
| max_size | Vector [width, height] | `["default", "default"]` | Maximum size of the UI element can have |
| min_size | Vector [width, height] | `["default", "default"]` | Minimum size of the UI element can have |
| offset | Vector [x, y] | `[0, 0]` | Position of the UI element relative to the parent UI element. It's TopLeft based meaning the coordinates [0, 0] start at the top left of the screen. <br> `10`- pixels <br> `"10px"` - pixels <br> `"50%"` - Width/height of the parent element <br> `"50%x"` - Width of the element <br> `"50%y"` - Height of the element |
| anchor_from | enum | `center` | Anchor point in the parent element. <br> Possible values: <br> `top_left` <br> `top_middle` <br> `top_right` <br> `left_middle` <br> `center` <br> `right_middle` <br> `bottom_left` <br> `bottom_middle` <br> `bottom_right` |
| anchor_to | enum | `center` | Anchor point in the element. <br> Possible values: <br> `top_left` <br> `top_middle` <br> `top_right` <br> `left_middle` <br> `center` <br> `right_middle` <br> `bottom_left` <br> `bottom_middle` <br> `bottom_right` |
| inherit_max_sibling_width | boolean | `false` | Use the maximum width of the sibling element |
| inherit_max_sibling_height | boolean | `false` | Use the maximum height of the sibling element |
| use_anchored_offset | boolean |  |  |
| contained | boolean |  |  |
| draggable | enum |  | Makes the element draggable through cursor. The element should be able to accept input in order to be draggable (`input_panel`, `button`, etc.) and must have the required button mappings. <br> Possible values: `vertical`, `horizontal` and `both` |
| follows_cursor | boolean | `false` | Follows the cursor |

### Data Binding

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| bindings | Vector of [binding object](/json-ui/json-ui-documentation#data-binding-array-object) |  | Bind and work with hardcoded values in the element |

#### Data Binding Array Object

Data Binding allows to bind hardcoded values/variables to an element property.

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| ignored | boolean | `false` | If binding should be ignored |
| binding_type | enum |  | Possible values: <br> `global` <br> `view` <br> `collection` <br> `collection_details` <br> `none` |
| binding_name | string |  | Stores the value of the data binding name or condition with it |
| binding_name_override | string |  | Name of the UI element property that will apply the stored value in `binding_name` |
| binding_collection_name | string |  | Name of the collection of items to be used |
| binding_collection_prefix | string |  |  |
| binding_condition | enum |  | Condition for the data binding to happen. <br> Possible values: <br> `always` <br> `always_when_visible` <br> `visible` <br> `once` <br> `none` <br> `visibility_changed` |
| source_control_name | string |  | Name of the UI element to observe its property values |
| source_property_name | string |  | Store the value of the property value of the UI element referred in `source_control_name` |
| target_property_name | string |  | The UI element property that the stored value in `source_property_name` will be applied to |
| resolve_sibling_scope | boolean |  | If `true`, only allows the selection of a sibling element in the same control and blocks all the control names outside the sibling scope, for `source_control_name`. If both sibling and parent have the same name, the parent is given priority even if `true`. |

### Stack Panel

| Property Name | Type | Default Value | Description |
| --- | :--: | :---: | --- |
| orientation | enum | `vertical` | Direction the elements stack inside `stack_panel`. <br> Possible values: <br> `vertical` <br> `horizontal` |

### Grid

| Property Name | Type | Default Value | Description |
| --- | :---: | --- | --- |
| grid_dimensions | Vector [columns, rows] |  | Number of columns and rows the grid has |
| maximum_grid_items | int |  | Maximum number of items the grid will generate |
| grid_dimension_binding | string |  | Binding name for grid dimensions |
| grid_rescaling_type | enum |  | Grid rescaling orientation. <br> Possible values: <br> `vertical` <br> `horizontal` <br> `none` |
| grid_fill_direction | enum |  | Possible values: <br> `vertical` <br> `horizontal` <br> `none` |
| grid_item_template | string |  | An element capable of handling collections <br> (e.g. `"common.container_item"`, `"container_items"`, `"inventory_items"` and etc.) |
| precached_grid_item_count | int |  |  |

### Text

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| text | string |  | Text content |
| color | Vector [r, g, b] | `[1.0, 1.0, 1.0]` | Text color. RGB value from 0.0 to 1.0 |
| locked_color | Vector [r, g, b] |  | Text color when a parent has `enabled: false` |
| shadow | boolean | `false` | Text shadow |
| hide_hyphen | boolean | `false` | Hide hyphen caused by word breaking |
| notify_on_ellipses | string[] |  | Array of names of the controls to notify when text gets or loses ellipses |
| enable_profanity_filter | boolean | `false` | If "bad" words should be censored |
| locked_alpha | float |  | Alpha/transparency of label when a parent has `enabled: false` |
| font_size | enum | `normal` | Size of the text. <br> Possible values: <br> `small` <br> `normal` <br> `large` <br> `extra_large` |
| font_scale_factor | float | `1.0` | Scale of the text |
| localize | boolean | `false` | If `text` should be able to be translated |
| line_padding | number |  | Space between lines |
| font_type | enum | `default` | Font of the text. <br> Possible values: <br> `default` <br> `rune` <br> `unicode` <br> `smooth` <br> `MinecraftTen` <br> or any other custom font |
| backup_font_type | enum | `default` | Font used if `font_type` didn't work |
| text_alignment | enum |  | Text alignment direction. If it's not defined it will adjust automatically based on `anchor_from` and `anchor_to` |

#### Legacy (no longer works)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| wrap | boolean | `false` | Break text into lines if text is bigger than width of the element |
| clip | boolean | `false` |  |

Use of `notify_on_ellipses`. Mostly used with hardcoded texts.

`RP/ui/example_file.json`

```json
{
  "label": {
    ...
    "notify_on_ellipses": [
      "my_button"
    ]
  },

  "my_button": {
    ...
    "bindings": [
      {
        "binding_type": "view",
        "source_property_name": "#using_ellipses",
        "target_property_name": "#visible"
      }
    ]
  }
}
```

### Sprite

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| texture | string |  | Image path starting from pack root. (e.g. `"textures/ui/White"`) |
| allow_debug_missing_texture | boolean | `true` | Display the missing_texture if the texture is not found |
| uv | Vector [u, v] |  | Start position of the texture mapping |
| uv_size | Vector [width, height] |  | Size of the texture mapping |
| texture_file_system | string | `InUserPackage` | Source to get the texture. <br> Possible values: <br> `InUserPackage` <br> `InAppPackage` <br> `RawPath` <br> `RawPersistent` <br> `InSettingsDir` <br> `InExternalDir` <br> `InServerPackage` <br> `InDataDir` <br> `InUserDir` <br> `InWorldDir` <br> `StoreCache` <br> Usage is Unknown |
| nineslice_size | int or Vector [x0, y0, x1, y1] |  | 9-slice. A method that divides an texture into 9 pieces. When resized the corners will stay in place and the rest will stretch |
| tiled | boolean or enum |  | If the texture will tile when the size of the UI element is bigger than the texture size. <br> Possible values: <br> `true`/`false` <br> `x` <br> `y` |
| tiled_scale | Vector [sX, sY] | `false` | Scale of the tile textures |
| clip_direction | enum |  | Start point position for the `clip_ratio`. If `down`, the image will begin to appear from the bottom. <br> Possible values: <br> `left` <br> `right` <br> `up` <br> `down` <br> `center` |
| clip_ratio | float |  | How much to clip. From 0.0 to 1.0 |
| clip_pixelperfect | boolean |  | If the clip should try to be the most pixel accurate possible |
| keep_ratio | boolean | `true` | Keep ratio when resizing image |
| bilinear | boolean | `false` | Use the bilinear function when resizing the image |
| fill | boolean | `false` | Stretch the image to the size |
| $fit_to_width | boolean |  |  |
| zip_folder | string |  |  |
| grayscale | boolean | `false` | Render image in black and white |
| force_texture_reload | boolean |  | Reload image when the texture path is changed |
| base_size | Vector [width, height] |  |  |

To use clipping, bind a `#*_ratio` binding name to a `#clip-ratio` property with binding condition `"always"`. Progress arrow and fuel images in furnace UI work like this.

### Input

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| button_mappings | Vector of [mapping object](/json-ui/json-ui-documentation#button-mapping-array-object) |  |  |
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

#### Button Mapping Array Object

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

### Focus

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
| focus_container_custom_left | Vector of [focus container custom object](/json-ui/json-ui-documentation#focus-container-custom-array-object) |  |  |
| focus_container_custom_right | Vector of [focus container custom object](/json-ui/json-ui-documentation#focus-container-custom-array-object) |  |  |
| focus_container_custom_down | Vector of [focus container custom object](/json-ui/json-ui-documentation#focus-container-custom-array-object) |  |  |
| focus_container_custom_up | Vector of [focus container custom object](/json-ui/json-ui-documentation#focus-container-custom-array-object) |  |  |

#### Focus Container Custom Array Object

| Property Name | Type | Description |
| --- | :---: | --- |
| other_focus_container_name | string | Name of the UI control that will receive focus when on button.menu_left, button.menu_right, button.menu_up or button.menu_down |
| focus_id_inside | string | Identifier (`focus_identifier`) of the focusable child control of the `other_focus_container_name` that will receive the focus |

`RP/ui/example_file.json`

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

### Button

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| default_control | string |  | Name of the child control that will be displayed only in the default state |
| hover_control | string |  | Name of the child control that will be displayed only in the hover state |
| pressed_control | string |  | Name of the child control that will be displayed only in the pressed state |
| locked_control | string |  | Name of the child control that will be displayed only in the locked state |

### Toggle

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

### HardCoded Toggles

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

### Dropdown

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| dropdown_name | string |  | Identifier for the dropdown |
| dropdown_content_control | string |  | Name of the child control that will behave as the root content panel |
| dropdown_area | string |  | Name of the child control that will behave as the inside content |

### Sound

| Property Name | Type | Description |
| --- | :---: | --- |
| sound_name | string | Name of the sound defined in the `RP/sounds/sound_definitions.json` file that plays when the pressed event is fired |
| sound_volume | float | Volume of the sound |
| sound_pitch | float | Pitch of the sound |
| sounds | Vector of [sound object](/json-ui/json-ui-documentation#sound-array-object) | Array of the sounds to play when the pressed event is fired |

#### Sound Array Object

| Property Name | Type | Description |
| --- | :---: | --- |
| sound_name | string | Name of the sound defined in the `RP/sounds/sound_definitions.json` file that plays when the pressed event is fired |
| sound_volume | float | Volume of the sound |
| sound_pitch | float | Pitch of the sound |
| min_seconds_between_plays | float | Seconds of wait before the sound can be played again |

### Collection

| Property Name | Type | Description |
| --- | :---: | --- |
| collection_name | string | Name of the collection to be used |

### Text Edit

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

### Slider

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

### Slider Box

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| default_control | string |  | Name of the child control that will be displayed in the default state |
| hover_control | string |  | Name of the child control that will be displayed in the hover state |
| locked_control | string |  | Name of the child control that will be displayed in the locked state |

### Scroll View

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

### Custom Render

| Property Name | Type | Description |
| --- | :--: | --- |
| renderer | enum | Possible values: <br> `hover_text_renderer` <br> `3d_structure_renderer` <br> `splash_text_renderer` <br> `ui_holo_cursor` <br> `trial_time_renderer` <br> `panorama_renderer` <br> `actor_portrait_renderer` <br> `banner_pattern_renderer` <br> `live_player_renderer` <br> `web_view_renderer` <br> `hunger_renderer` <br> `bubbles_renderer` <br> `mob_effects_renderer` <br> `cursor_renderer` <br> `progress_indicator_renderer` <br> `camera_renderer` <br> `horse_jump_renderer` <br> `armor_renderer` <br> `horse_heart_renderer` <br> `heart_renderer` <br> `hotbar_cooldown_renderer` <br> `hotbar_renderer` <br> `hud_player_renderer` <br> `live_horse_renderer` <br> `holographic_postrenderer` <br> `enchanting_book_renderer` <br> `debug_screen_renderer` <br> `gradient_renderer` <br> `paper_doll_renderer` <br> `name_tag_renderer` <br> `flying_item_renderer` <br> `inventory_item_renderer` <br> `credits_renderer` <br> `vignette_renderer` <br> `progress_bar_renderer` <br> `debug_overlay_renderer` <br> `background_renderer` <br> `bohr_model_renderer` <br> `equipment_preview_renderer` <br> `experience_renderer` (Legacy, no longer works) <br> `menu_background_renderer` (Legacy, no longer works) |

#### Renderers

| Renderer Name | Description |
| --- | --- |
| `flying_item_renderer` | The flying item when you change an item from a slot to another |
| `inventory_item_renderer` | Renders an item icon. It only work in screens when in-game |
| `credits_renderer` | The credits and end poem |
| `vignette_renderer` | A vignette |
| `name_tag_renderer` | It's something like the player name above the player head or the name above animals when used a nametag on them |
| `paper_doll_renderer` | A skin model |
| `debug_screen_renderer` | The debug text that appears on the beta/preview versions |
| `enchanting_book_renderer` | The enchantment table book. It opens when there's an item to be enchanted |
| `gradient_renderer` | Draws a gradient |
| `live_horse_renderer` | The horse/donkey/llama... model |
| `live_player_renderer` | The player model |
| `hud_player_renderer` | The player model that imitates what the player is doing |
| `hotbar_renderer` | Gets the hotbar slot image for each slot |
| `hotbar_cooldown_renderer` | Draws the item cooldown |
| `heart_renderer` | Draws the player health |
| `horse_heart_renderer` | Draws the horse/donkey/... health |
| `armor_renderer` | Draws the player armor |
| `horse_jump_renderer` | Draws the horse jumping progress bar |
| `hunger_renderer` | Draws the player hunger |
| `bubbles_renderer` | Draws the respiration bubbles |
| `mob_effects_renderer` | Draws the effects that are applied to the player |
| `cursor_renderer` | Draws the crosshair in the center of the screen |
| `equipment_preview_renderer` | Draws armor stand |
| `progress_indicator_renderer` | Draws touch circle on Mobile controls |
| `camera_renderer` | Used for the camera item |
| `web_view_renderer` | Shows a website view |
| `banner_pattern_renderer` | Renders a banner |
| `actor_portrait_renderer` | Draws an portrait |
| `trial_time_renderer` | In the trial version of the game it renders the time left to be able to use the world |
| `progress_bar_renderer` | Draws a progress bar. It has more than one type |
| `3d_structure_renderer` | Renders the structure block structure |
| `splash_text_renderer` | Gets and renders a random splash text from the `splashes.json` file |
| `hover_text_renderer` | Draws a tooltip |
| `ui_holo_cursor` |  |
| `panorama_renderer` | It's not the panoramas that appear behind the menus. It's the panorama of the worlds on the store. |

#### Specific Properties

| Property Name | Type | Renderer | Description |
| --- | :---: | --- | --- |
| gradient_direction | enum | `gradient_renderer` | Possible values: <br> `vertical` <br> `horizontal` |
| color1 | Vector [r, g, b, a] | `gradient_renderer` |  |
| color2 | Vector [r, g, b, a] | `gradient_renderer` |  |
| text_color | Vector [r, g, b, a] | `name_tag_renderer` |  |
| background_color | Vector [r, g, b, a] | `name_tag_renderer` |  |
| primary_color | Vector [r, g, b, a] | `progress_bar_renderer` |  |
| secondary_color | Vector [r, g, b, a] | `progress_bar_renderer` |  |
| camera_tilt_degrees | number | `paper_doll_renderer` |  |
| starting_rotation | number | `paper_doll_renderer` |  |
| use_selected_skin | boolean | `paper_doll_renderer` |  |
| use_uuid | boolean | `paper_doll_renderer` |  |
| use_skin_gui_scale | boolean | `paper_doll_renderer` |  |
| use_player_paperdoll | boolean | `paper_doll_renderer` |  |
| rotation | enum | `paper_doll_renderer` and `panorama_renderer` | Possible values: <br> `auto` <br> `gesture_x` <br> `custom_y` |
| end_event | string | `credits_renderer` |  |
| item_id_aux | number | `equipment_preview_renderer` | Item id aux of the equipment you want display |
| item_custom_color | number | `equipment_preview_renderer` | Dyed Leather Armor Colors ID |
| armor_trim_material | enum | `equipment_preview_renderer` | Possible values: <br> `amethyst` <br> `copper` <br> `diamond` <br> `emerald` <br> `gold` <br> `iron` <br> `lapis` <br> `netherite` <br> `quartz` <br> `redstone` <br> `resin` |
| armor_trim_pattern | enum | `equipment_preview_renderer` | Possible values: <br> `coast` <br> `dune` <br> `eye` <br> `host` <br> `raiser` <br> `rib` <br> `sentry` <br> `shaper` <br> `silence` <br> `snout` <br> `spire` <br> `tide` <br> `vex` <br> `ward` <br> `wayfinder` <br> `wild` <br> `bolt` <br> `flow` |

### Screen

| Property Name | Type | Description |
| --- | :---: | --- |
| render_only_when_topmost | boolean | Only render the screen if it's the most top screen in the screen stack |
| screen_not_flushable | boolean |  |
| always_accepts_input | boolean |  |
| render_game_behind | boolean | Doesn't prevent screen below of being able to receive input from the user |
| absorbs_input | boolean |  |
| is_showing_menu | boolean |  |
| is_modal | boolean | It's a screen modal |
| should_steal_mouse | boolean | Captures the cursor and hides it |
| low_frequency_rendering | boolean | Uses less memory to render the screen |
| screen_draws_last | boolean | It's the last screen to be drawn/rendered |
| vr_mode | boolean |  |
| force_render_below | boolean | Renders bottom screens below current screen in the screen stack |
| send_telemetry | boolean |  |
| close_on_player_hurt | boolean | Close the screen is the player takes damage |
| cache_screen | boolean |  |
| load_screen_immediately | boolean |  |
| gamepad_cursor | boolean |  |
| gamepad_cursor_deflection_mode | boolean |  |
| should_be_skipped_during_automation | boolean |  |

### Selection Wheel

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

### TTS

| Property Name | Type | Description |
| --- | :---: | --- |
| tts_name | string |  |
| tts_control_header | string |  |
| tts_section_header | string |  |
| tts_control_type_order_priority | integer |  |
| tts_index_priority | integer |  |
| tts_toggle_on | string | Use by the `toggle` type |
| tts_toggle_off | string | Use by the `toggle` type |
| tts_override_control_value | string |  |
| tts_inherit_siblings | boolean |  |
| tts_value_changed | string |  |
| ttsSectionContainer | boolean |  |
| tts_ignore_count | boolean |  |
| tts_skip_message | boolean |  |
| tts_value_order_priority | integer |  |
| tts_play_on_unchanged_focus_control | boolean |  |
| tts_ignore_subsections | boolean |  |
| text_tts | string |  |
| use_priority | boolean | If the `priority` property will be use to determine the TTS priority of each child control |
| priority | boolean | Order/index of priority that the element has on TTS |

### Tab (Legacy)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| tab_index | int |  | ID of tab in its group |
| tab_group | int |  | ID of the group the tab belongs to |
| tab_control | string |  | Name of the control that will show when the tab is active |

### Carousel Text (Legacy)

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| always_rotate | boolean |  |  |
| rotate_speed | number |  |  |
| hover_color | Vector [r, g, b, a], |  | `color` when element is hovered |
| hover_alpha | float |  | `alpha` when element is hovered |
| pressed_color | Vector [r, g, b, a], |  | `color` when element is pressed |
| pressed_alpha | float |  | `alpha` when element is pressed |

## Properties Additional Information

### Anchor Properties

Anchors allows the elements to align to a certain point where position, size, scale, animations, etc will take as the point for transformation.
In JSON UI, there's two properties `anchor_from` and `anchor_to` that together achieve this.

Most people use them by giving them the same value:

`RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "top_left",
        "anchor_to": "top_left"
    }
}
```

<WikiImage
	src="anchor_same_value.png"
	alt="Anchors with the same value"
	pixelated
	width=782
/>

However, what happens when they have different values? Let's look at what happens when `anchor_from: center` and `anchor_to: top_left`. It's the best example to demonstrate what's really happening.

`RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "center",
        "anchor_to": "top_left"
    }
}
```

<WikiImage
	src="anchor_center_top_left.png"
	alt="Anchor from center to top left"
	pixelated
	width=782
/>

The top left point of the element is in the center point of the parent element.

Another example:

<WikiImage
	src="anchor_ce_rm_tm_tl.png"
	alt="Anchor from center to right middle and anchor from top middle to top left"
	pixelated
	width=782
/>

The blue box top left point is in the top middle point of the parent element. As for the black box, the right middle point is in the center of the parent.

Basically `anchor_to` is the anchor point in the element that will be attached to the `anchor_from` in the parent element.

### Variables Property

| Name | Type | Description |
| --- | :---: | --- |
| `requires` | string | Condition which determines whether the following variable values are applied. Accepts `$variables` but not `#bindings`. |

If you only have one variable to use, you should just use `"variables": {}`

`RP/ui/example_file.json`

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

`RP/ui/example_file.json`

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

## Property Bag

| Name | Type | Requirements | Description |
| --- | :---: | --- | --- |
| #filtered_light_multiplier | float | type[custom] <br> renderer[inventory_item_renderer] |  |
| #banner_patterns | string | type[custom] <br> renderer[inventory_item_renderer] |  |
| #banner_colors | string | type[custom] <br> renderer[inventory_item_renderer] |  |
| #item_id_aux | int | type[custom] <br> renderer[inventory_item_renderer] |  |
| #item_custom_color | int | type[custom] <br> renderer[inventory_item_renderer] |  |
| #disabled_filter_visible | boolean | type[custom] <br> renderer[inventory_item_renderer] |  |
| #item_pickup_time | float | type[custom] <br> renderer[inventory_item_renderer] |  |
| #look_at_cursor | boolean | type[custom] <br> renderer[hud_player_renderer] |  |
| entity_type | enum | type[custom] <br> renderer[paper_doll_renderer] | Possible values: <br> `player` <br> `npc` |
| #skin_idx | int | type[custom] <br> renderer[paper_doll_renderer] |  |
| #player_uuid | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #skin_rotation | boolean | type[custom] <br> renderer[paper_doll_renderer] |  |
| #custom_rot_y | float | type[custom] <br> renderer[paper_doll_renderer] |  |
| #gesture_delta_source | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #gesture_mouse_delta_x | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #pack_id | int | type[custom] <br> renderer[paper_doll_renderer] |  |
| #force_skin_update | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #progress_bar_visible | boolean | type[custom] <br> renderer[paper_doll_renderer] |  |
| #progress_bar_total_amount | float | type[custom] <br> renderer[progress_bar_renderer] |  |
| #progress_bar_current_amount | float | type[custom] <br> renderer[progress_bar_renderer] |  |
| is_durability | boolean | type[custom] <br> renderer[progress_bar_renderer] |  |
| round_value | boolean | type[custom] <br> renderer[progress_bar_renderer] |  |
| #hover_text | string | type[custom] <br> renderer[hover_text_renderer] |  |
| #open | boolean | type[custom] <br> renderer[enchanting_book_renderer] |  |
| flying_item_count | int | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_id_aux | int | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_custom_color | int | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_origin_position_x | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_origin_position_y | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_origin_scale | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_destination_position_x | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_destination_position_y | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_destination_scale | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_banner_patterns | string | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_banner_colors | string | type[custom] <br> renderer[flying_item_renderer] |  |
| #use_heart_offset | boolean | type[custom] <br> renderer[armor_renderer] |  |
| opacity_override | float | type[custom] <br> renderer[vignette_renderer] |  |
| #playername | string | type[custom] <br> renderer[name_tag_renderer] |  |
| #x_padding | number | type[custom] <br> renderer[name_tag_renderer] |  |
| #entity_id | string or int | type[custom] <br> renderer[live_horse_renderer] |  |
| #hyperlink | string | type[button] |  |
| #anchored_offset_value_x | number | `use_anchored_offset` property |  |
| #anchored_offset_value_y | number | `use_anchored_offset` property |  |
| #size_binding_x | number | `use_anchored_offset` property |  |
| #size_binding_y | number | `use_anchored_offset` property |  |
| #has_focus | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #block_position | Vector [x, y, z] | type[custom] <br> renderer[3d_structure_renderer] |  |
| #top_right_block | Vector [x, y, z] | type[custom] <br> renderer[3d_structure_renderer] |  |
| #bottom_left_block | Vector [x, y, z] | type[custom] <br> renderer[3d_structure_renderer] |  |
| #include_entities | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #remove_blocks | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #include_players | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #slider_steps | number | type[slider] |  |
| #slider_value | number | type[slider] |  |
| #property_field | string | type[edit_box] |  |
| #hover_slice | int | type[selection_wheel] |  |
| #toggle_state | boolean | type[toggle] |  |
| #start_selected | boolean |  |  |
| #tts_dialog_title | string |  |  |
| #tts_dialog_body | string |  |  |
| force_update | boolean |  |  |
| #sub_command | string |  |  |
| #panel_title | string |  |  |
| #index | int |  |  |
| #collection_prefix | string |  |  |
| #collection_name | string |  |  |
| #visible | boolean |  |  |
| #common | Vector [r, g, b, a] |  |  |
| #uncommon | Vector [r, g, b, a] |  |  |
| #rare | Vector [r, g, b, a] |  |  |
| #epic | Vector [r, g, b, a] |  |  |
| #legendary | Vector [r, g, b, a] |  |  |
| reset_group | enum |  | Possible values: <br> `video` <br> `audio` <br> `accessibility` |
| #text | string |  |  |
| timer_duration | number |  |  |
| #should_host | boolean |  |  |
| is_local | boolean |  |  |
| #is_left | boolean |  |  |
| #is_skins | boolean |  |  |
| #is_featured | boolean |  |  |
| #image_name | string |  |  |
| #is_dropdown | boolean |  |  |
| #timer_field_count_to_show | number |  |  |
| #owned_incompatible_prompt_color | Vector [r, g, b] |  |  |
| #modal_title_text | string |  |  |
| #modal_label_text | string |  |  |
| #buttons_visible | boolean |  |  |
| #no_buttons_visible | boolean |  |  |
| #single_button_visible | boolean |  |  |
| #two_buttons_visible | boolean |  |  |
| is_fixed_inventory | boolean |  |  |
| experimental_radio_button_state | string |  |  |
| classic_radio_button_state | string |  |  |

## Animations

| Animation Property Name | Type | Description |
| --- | :---: | --- |
| anim_type | enum | Possible values: <br> `alpha` <br> `clip` <br> `color` <br> `flip_book` <br> `offset` <br> `size` <br> `uv` <br> `wait` <br> `aseprite_flip_book` |
| duration | number | Time in seconds this animations takes to finish |
| next | string | The name of the next animation to play once this one is finished |
| destroy_at_end | string |  |
| play_event | string |  |
| end_event | string |  |
| start_event | string |  |
| reset_event | string |  |
| easing | enum | Possible values: <br> `linear` <br> `spring` <br> `in_quad` <br> `out_quad` <br> `in_out_quad` <br> `in_cubic` <br> `out_cubic` <br> `in_out_cubic` <br> `in_quart` <br> `out_quart` <br> `in_out_quart` <br> `in_quint` <br> `out_quint` <br> `in_out_quint` <br> `in_sine` <br> `out_sine` <br> `in_out_sine` <br> `in_expo` <br> `out_expo` <br> `in_out_expo` <br> `in_circ` <br> `out_circ` <br> `in_out_circ` <br> `in_bounce` <br> `out_bounce` <br> `in_out_bounce` <br> `in_back` <br> `out_back` <br> `in_out_back` <br> `in_elastic` <br> `out_elastic` <br> `in_out_elastic` |
| from |  | The initial value of the property affected by anim_type |
| to |  | The final value of the property affected by this animation |
| initial_uv | Vector [u, v] |  |
| fps | int | Frames per second |
| frame_count | int |  |
| frame_step | number |  |
| reversible | boolean | Run the animation in reverse after completion |
| resettable | boolean |  |
| scale_from_starting_alpha | boolean |  |
| activated | boolean |  |

For more information about the `aseprite_flip_book` animation type, please see our page on [Aseprite Animations](/json-ui/aseprite-animations)

## Global Variables

| Variable | Note |
| --- | --- |
| $store_disabled |  |
| $game_pad | There's a controller connected to the device |
| $mouse | There's a mouse connected to the device |
| $touch |  |
| $trial | It's in the trial version of the game |
| $build_platform_UWP |  |
| $win10_edition |  |
| $ignore_add_servers |  |
| $disable_gamertag_controls |  |
| $console_edition |  |
| $osx_edition |  |
| $pocket_edition |  |
| $education_edition |  |
| $world_archive_support |  |
| $file_picking_supported |  |
| $desktop_screen | If the classic UI is selected |
| $pocket_screen | If the pocket UI is selected |
| $is_holographic |  |
| $gear_vr |  |
| $oculus_rift |  |
| $is_living_room_mode |  |
| $is_reality_mode |  |
| $realms_beta |  |
| $fire_tv |  |
| $is_ios |  |
| $apple_tv |  |
| $is_windows_10_mobile |  |
| $image_picking_not_supported |  |
| $pre_release |  |
| $ios |  |
| $is_console |  |
| $can_quit |  |
| $is_settopbox |  |
| $microsoft_os |  |
| $apple_os |  |
| $google_os |  |
| $nx_os |  |
| $horizontal_safezone_size |  |
| $vertical_safezone_size |  |
| $can_splitscreen |  |
| $is_secondary_client |  |
| $multiplayer_requires_live_gold |  |
| $xbox_one |  |
| $is_pregame | If it's a out-game screen. It's in-game when you are playing in a world, server or realms |
| $is_win10_arm |  |
| $vibration_supported |  |
| $is_mobile_vr |  |
| $is_xboxlive_enabled |  |
| $device_must_be_removed_for_xbl_signin |  |
| $is_publish | It's public and not a developer version |
| $is_desktop |  |
| $is_ps4 |  |
| $is_on_3p_server |  |
| $ignore_3rd_party_servers |  |
| $is_berwick |  |

## Hardcoded Hyperlinks

`#hyperlink` doesn't allow custom urls. These are the ones that will work:

-   `http://education.minecraft.net/eula`
-   `http://pocketbeta.minecraft.net/p/how-to-join-and-leave-beta.html`
-   `http://aka.ms/minecraftrealmsfb`
-   `http://aka.ms/minecraftrealmsterms`
-   `http://aka.ms/minecraftfb`
-   `http://aka.ms/minecraftedusupport`
-   `https://aka.ms/blockxboxmessages`
-   `http://aka.ms/minecraftfbbeta`
-   `https://minecraft.net/attribution`
-   `http://aka.ms/mcedulogs`
-   `https://minecraft.net/licensed-content/`
-   `https://education.minecraft.net/eula`
-   `https://aka.ms/mcedulogs`
-   `https://aka.ms/minecraftrealmsterms`
-   `https://aka.ms/minecraftfb`
-   `https://aka.ms/minecraftfbbeta`
-   `https://aka.ms/minecraftedusupport`
-   `https://itunes.apple.com/us/app/minecraft/id479516143?mt=8`
-   `https://account.xbox.com/Settings`
-   `https://aka.ms/meeterms`
-   `https://aka.ms/privacy`
-   `https://aka.ms/MCBanned`
-   `https://aka.ms/MCMultiplayerHelp`
-   `https://aka.ms/meeeula`
-   `https://aka.ms/mee_privacy`
-   `https://www.minecraft.net/attribution/?hideChrome`
-   `https://aka.ms/switchattribution`
-   `https://www.minecraft.net/licensed-content/?hideChrome`
-   `https://aka.ms/switchcontent`
-   `https://social.xbox.com/changegamertag`

## Hardcoded Button IDs

Some of them only work in specific screens.

### Buttons IDs:

-   `button.menu_exit`
-   `button.menu_cancel` (`Escape` key or Controller `B`)
-   `button.menu_inventory_cancel` (`Open Inventory` keybinding)
-   `button.menu_ok` (`Enter` key)
-   `button.menu_select` (Mouse click)
-   `button.controller_select` (Controller `X`)
-   `button.menu_secondary_select`
-   `button.controller_secondary_select`
-   `button.controller_secondary_select_left`
-   `button.controller_secondary_select_right` (Controller `R3`)
-   `button.controller_start`
-   `button.menu_up` (`Arrow Up` key)
-   `button.menu_down` (`Arrow Down` key)
-   `button.menu_left` (`Arrow Left` key)
-   `button.menu_right` (`Arrow Right` key)
-   `button.menu_tab_left` (`Menu Tab Left` keybinding or Controller `Left Bumper`)
-   `button.menu_tab_right` (`Menu Tab Right` keybinding or Controller `Right Bumper`)
-   `button.menu_alternate_tab_left`
-   `button.menu_alternate_tab_right`
-   `button.menu_autocomplete` (Uses `Tab` key)
-   `button.menu_autocomplete_back`
-   `button.controller_autocomplete`
-   `button.controller_autocomplete_back`
-   `button.menu_textedit_up` (Uses `Arrow Up` key)
-   `button.menu_textedit_down` (Uses `Arrow Down` key)
-   `button.controller_textedit_up`
-   `button.controller_textedit_down`
-   `button.menu_auto_place`
-   `button.menu_inventory_drop` (`Drop Item` keybinding)
-   `button.menu_inventory_drop_all` (`Drop Item` + `Control` key)
-   `button.menu_clear`
-   `button.chat` (`Open Chat` keybinding)
-   `button.mobeffects` (`Mob Effects` keybinding)
-   `key.emote` (`Emote` keybinding)
-   `button.slot1` (Emote Wheel) (`1` key)
-   `button.slot2` (Emote Wheel) (`2` key)
-   `button.slot3` (Emote Wheel) (`3` key)
-   `button.slot4` (Emote Wheel) (`4` key)
-   `button.slot5` (Emote Wheel) (`5` key)
-   `button.slot6` (Emote Wheel) (`6` key)
-   `button.inventory_right` (`Mouse Wheel Up`)
-   `button.inventory_left` (`Mouse Wheel Down`)
-   `button.scoreboard`
-   `button.hide_gui` (`F1` key)
-   `button.hide_tooltips`
-   `button.hide_paperdoll`
-   `button.slot0`
-   `button.slot1` (`1` key)
-   `button.slot2` (`2` key)
-   `button.slot3` (`3` key)
-   `button.slot4` (`4` key)
-   `button.slot5` (`5` key)
-   `button.slot6` (`6` key)
-   `button.slot7` (`7` key)
-   `button.slot8` (`8` key)
-   `button.slot9` (`9` key)
-   `button.menu_vr_realign`
-   `any` (literally the name of it)

### Specific Screen Button IDs:

#### Settings (`ui/settings_screen.json`)

-   `button.open_content_log_history`
-   `button.clear_content_log_files`
-   `button.clear_msa_token_button`
-   `button.terms_and_conditions_popup`
-   `button.credits`
-   `button.unlink_msa`
-   `button.attribute_popup`
-   `button.licensed_content`
-   `button.font_license`
-   `button.tos_hyperlink`
-   `button.privpol_hyperlink`
-   `button.tos_popup`
-   `button.privpol_popup`
-   `button.binding_button`
-   `button.reset_binding`
-   `button.reset_keyboard_bindings`
-   `button.view_account_errors`

#### Book (`ui/book_screen.json`)

-   `button.prev_page`
-   `button.next_page`
-   `button.book_exit`

#### Chat (`ui/chat_screen.json`)

-   `button.send`
-   `button.chat_autocomplete`
-   `button.chat_autocomplete_back`
-   `button.chat_previous_message`
-   `button.chat_next_message`
-   `button.chat_menu_cancel`

#### Command Block (`ui/command_block_screen.json`)

-   `command_block.input_minimize`
-   `button.chat_autocomplete`
-   `button.chat_autocomplete_back`

#### Comment (`ui/comment_screen.json`)

-   `button.comment_options_close`
-   `button.comment_feed_options_close`
-   `button.close_comments`
-   `button.comment_next_button`
-   `button.comment_prev_button`

#### Credits (`ui/credits_screen.json`)

-   `button.show_skip`

#### Death Menu (`ui/death_screen.json`)

-   `button.respawn_button`
-   `button.main_menu_button`

#### Emote Wheel (`ui/emote_screen_wheel.json`)

-   `button.rebind_mode`
-   `button.dressing_room`
-   `button.emote_selected`
-   `button.select_emote_slot_0`
-   `button.select_emote_slot_1`
-   `button.select_emote_slot_2`
-   `button.select_emote_slot_3`
-   `button.select_emote_slot_4`
-   `button.select_emote_slot_5`
-   `button.iterate_selection_left`
-   `button.iterate_selection_right`

#### Feed (`ui/feed_screen.json`)

-   `button.feed_image`
-   `button.newpost`
-   `button.add_screenshot`
-   `button.feed_comment`
-   `button.feed_prev_button`
-   `button.feed_next_button`
-   `button.feed_new_post_close`
-   `button.feed_options_close`
-   `button.close_feed`

#### Game Menu (`ui/pause_screen.json`)

-   `button.to_profile_or_skins_screen`
-   `button.player_profile_card`
-   `button.menu_continue`
-   `button.menu_server_store`
-   `button.screenshot`
-   `button.menu_how_to_play`
-   `button.menu_feedback`
-   `button.menu_permission`
-   `button.menu_invite_players`
-   `button.menu_quit`
-   `button.menu_feed`
-   `button.pause_focus_filler`

#### In Bed (`ui/in_bed_screen.json`)

-   `button.wake_up_button`

#### Invite (`ui/invite_screen.json`)

-   `button.add_friend`
-   `button.add_member`
-   `button.send_invites`

#### Manage Feed (`ui/manage_feed_screen.json`)

-   `button.manage_feed_prev_button`
-   `button.manage_feed_next_button`
-   `button.manage_feed_ignore`
-   `button.manage_feed_delete`
-   `button.close_manage_feed`

#### Anvil (`ui/anvil_screen.json`)

-   `button.anvil_take_all_place_all`
-   `button.anvil_coalesce_stack`

#### Cartography Table (`ui/cartography_screen.json`)

-   `button.cartography_result_take_all_place_all`

#### Enchanting Table (`ui/enchanting_table_screen.json`)

-   `button.enchant`

#### Grindstone (`ui/grindstone_screen.json`)

-   `button.grindstone_take_all_place_all`
-   `button.grindstone_coalesce_stack`

#### Loom (`ui/loom_screen.json`)

-   `button.loom_result_take_all_place_all`
-   `button.pattern_select`

#### Villager Trade (`ui/trade_screen.json`)

-   `button.cycle_recipe_left`
-   `button.cycle_recipe_right`
-   `button.trade_take_all_place_all`
-   `button.trade_take_half_place_one`
-   `button.trade_coalesce_stack`

#### Play (`ui/play_screen.json`)

-   `button.menu_sign_in_to_view_realms`
-   `button.menu_realms_world_item_edit`
-   `button.menu_realms_feed`
-   `button.menu_realms_world_item_remove`
-   `button.menu_network_world_item`
-   `button.menu_network_server_world_edit`
-   `button.connect_to_third_party_server`
-   `button.view_third_party_server_offers`
-   `button.description_read_toggle`
-   `button.news_read_toggle`
-   `button.local_world_upload`
-   `button.menu_start_local_world`
-   `button.convert_legacy_world`
-   `button.menu_local_world_item_edit`
-   `button.menu_legacy_world_item_delete`
-   `button.import_beta_retail_local_world`
-   `button.import_beta_retail_legacy_world`
-   `button.menu_network_add_friend`
-   `button.menu_network_join_by_code`
-   `button.menu_quick_play`
-   `button.new_world_upload`
-   `button.menu_local_world_create`
-   `button.create_on_realms_button`
-   `button.archived_world_upload`
-   `button.menu_import_level`
-   `button.menu_sync_legacy_worlds`
-   `button.realms_warning_more_info`
-   `button.menu_realm_world_trial`
-   `button.menu_realm_nintendo_first_realm_purchase_button`
-   `button.no_local_worlds_launch_help`
-   `button.menu_network_join_by_code_popup_join`
-   `button.join_server_anyway`
-   `button.cancel_join_server`

### Others

-   `button.try_menu_exit`
-   `button.close_dialog`
-   `button.menu_play`
-   `$play_button_target` (**hardcoded**)
-   `button.menu_store`
-   `button.menu_achievements`
-   `button.menu_settings`
-   `button.signin`
-   `button.menu_skins`
-   `button.to_profile_screen`
-   `button.menu_courses`
-   `button.menu_tutorial`
-   `button.featured_world`
-   `button.switch_accounts`
-   `button.launch_editions`
-   `button.edu_feedback`
-   `button.edu_resources`
-   `button.menu_buy_game`
-   `button.menu_invite_notification`
-   `button.search`
-   `button.hotbar_inventory_button`
-   `button.select_offer`
-   `button.action_button`
-   `button.create_realm`
-   `button.switch_accounts`
-   `button.hotbar_select`
-   `button.hotbar_ok`
-   `button.slot_pressed`
-   `button.hotbar_inventory_left`
-   `button.hotbar_inventory_right`
-   `button.hide_gui_all`
-   `button.hide_tooltips_hud`
-   `button.hide_paperdoll_hud`
-   `button.slot_1`
-   `button.slot_2`
-   `button.slot_3`
-   `button.slot_4`
-   `button.slot_5`
-   `button.slot_6`
-   `button.slot_7`
-   `button.slot_8`
-   `button.slot_9`
-   `button.slot_0`
-   `button.chat`
-   `button.menu_continue`
-   `user_confirm_dialog.escape`
-   `user_confirm_dialog.left_button`
-   `user_confirm_dialog.middle_button`
-   `user_confirm_dialog.rightcancel_button`
-   `button.view_skin`
-   `button.delete_action`
-   `button.exit_student`
-   `button.play_video`
-   `button.menu_store_error`
-   `button.left_panel_tab_increment`
-   `button.left_panel_tab_decrement`
-   `button.right_panel_tab_increment`
-   `button.right_panel_tab_decrement`
-   `button.layout_increment`
-   `button.layout_decrement`
-   `button.is_hovered`
-   `button.container_take_all_place_all`
-   `button.container_take_half_place_one`
-   `button.container_auto_place`
-   `button.coalesce_stack`
-   `button.shape_drawing`
-   `button.destroy_selection`
-   `button.clear_selected_recipe`
-   `button.clear_hotbar_or_remove_one`
-   `button.clear_hotbar_or_drop`
-   `button.container_reset_held`
-   `button.container_auto_place`
-   `button.container_slot_hovered`
-   `button.button_hovered`
-   `button.shift_pane_focus`
-   `button.focus_left`
-   `button.focus_right`
-   `button.filter_toggle_hovered`
-   `button.drop_one`
-   `button.cursor_drop_one`
-   `button.drop_all`
-   `button.cursor_drop_all`
-   `button.search_bar_clear`
-   `button.search_bar_selected`
-   `button.search_bar_deselected`
-   `button.menu_leave_screen`
-   `button.turn_doll`
-   `button.select_skin`
-   `button.skin_hovered`
-   `button.skin_unhovered`
-   `button.leave`
-   `button.leave_on_device`
-   `button.text_edit_box_selected`
-   `button.text_edit_box_deselected`
-   `button.text_edit_box_hovered`
-   `button.text_edit_box_clear`
-   `button.help`
-   `button.menu_open_uri`
-   `button.no_interaction`
-   `button.copy_to_clipboard`
-   ...

## Hardcoded Collection Names

All of them only in specific screens.

### Screen specific:

#### Book (`ui/book_screen.json`)

-   `book_pages`
-   `pick_collection`

#### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)

-   `owned_list`
-   `unowned_list`

#### Chat (`ui/chat_screen.json`)

-   `auto_complete`
-   `font_colors`
-   `host_main_collection`
-   `players_collection`
-   `host_teleport_collection`
-   `host_time_collection`
-   `host_weather_collection`

#### Choose Realm (`ui/choose_realm_screen.json`)

-   `realms_collection`

#### Coin Purchase (`ui/coin_purchase_screen.json`)

-   `coin_purchase_grid`

#### Comment (`ui/comment_screen.json`)

-   `comment_collection`

#### Content Log History (`ui/content_log_history_screen.json`)

-   `content_log_message`

#### Create World Upsell (`ui/create_world_upsell_screen.json`)

-   `world_list`
-   `realm_list`

#### Custom Templates (`ui/custom_templates_screen.json`)

-   `templates_collection`

#### Feed (`ui/feed_screen.json`)

-   `feed_collection`

#### HUD (`ui/hud_screen.json`)

-   `boss_bars`
-   `chat_text_grid`
-   `hotbar_items`
-   `scoreboard_players`
-   `scoreboard_scores`
-   `left_helper_collection`
-   `right_helper_collection`

#### Invite (`ui/invite_screen.json`)

-   `online_platform_friends`
-   `online_linked_account_friends`
-   `online_xbox_live_friends`
-   `offline_platform_friends`
-   `offline_linked_account_friends`
-   `offline_xbox_live_friends`

#### Manage Feed (`ui/manage_feed_screen.json`)

-   `manage_feed_collection`

#### Manifest Validation (`manifest_validation_screen.json`)

-   `pack_errors`

#### Mob Effects (`ui/mob_effects_screen.json`)

-   `mob_effects_collection`

#### Game Menu (`ui/pause_screen.json`)

-   `players_collection`

#### PDP (`ui/pdp_screen.json`)

-   `factory_collection`
-   `ratings_star_collection`

#### Permissions (`ui/permissions_screen.json`)

-   `players_collection` - it's also used in `pause_screen.json`
-   `permissions_collection`

#### Persona (`ui/persona_screen.json`)

-   `color_collection`
-   `skin_pack_in_grid_item`
-   `persona_featured_skin_pack_collection`
-   `body_size_collection`
-   `arm_size_collection`
-   `category_featured_collection`
-   `main_featured_collection`
-   `profile_featured_collection`
-   `custom_section_collection`
-   `featured_collection`
-   `foobar_collection`
-   `emote_collection`

#### Play (`ui/play_screen.json`)

-   `friends_network_worlds`
-   `cross_platform_friends_network_worlds`
-   `lan_network_worlds`
-   `personal_realms`
-   `friends_realms`
-   `servers_network_worlds`
-   `third_party_server_network_worlds`
-   `server_screenshot_collection`
-   `server_games_collection`
-   `local_worlds`
-   `legacy_worlds`
-   `beta_retail_local_worlds`
-   `personal_realms`
-   `loading_personal_realms`
-   `friends_realms`
-   `loading_friends_realms`

#### Portfolio (`ui/portfolio_screen.json`)

-   `photos`

#### Progress (`ui/progress_screen.json`)

-   `required_resourcepacks`
-   `optional_resourcepacks`

#### Realms Pending Invitations (`ui/realms_pending_invitations_screen.json`)

-   `pending_invites_collection`

#### Realms Settings (`ui/realms_settings_screen.json`)

-   `additional_realms_subscriptions_collection`
-   `realms_branch_collection`
-   `realms_backup_collection`
-   `members_collection`
-   `invited_friends_collection`
-   `uninvited_friends_collection`
-   `blocked_players_collection`

#### Screenshot Picker (`ui/screenshot_picker_screen.json`)

-   `screenshotpicker_collection`

#### Server Form (`ui/server_form.json`)

-   `custom_form`
-   `form_buttons`
-   `custom_dropdown`

#### Settings (`ui/settings_screen.json`)

-   `keyboard_standard_collection`
-   `keyboard_full_collection`
-   `gamepad_collection`
-   `languages`
-   `realms_plus_subscriptions_collection`
-   `additional_realms_subscriptions_collection`
-   `#selected_pack_items_global`
-   `#available_pack_items_global`
-   `#realms_pack_items_global`
-   `#unowned_pack_items_global`
-   `#invalid_pack_items_global`
-   `#selected_pack_items_level`
-   `#available_pack_items_level`
-   `#realms_pack_items_level`
-   `#unowned_pack_items_level`
-   `#invalid_pack_items_level`
-   `#selected_pack_items_addon`
-   `#available_pack_items_addon`
-   `#realms_pack_items_addon`
-   `#unowned_pack_items_addon`
-   `#invalid_pack_items_addon`
-   `experimental_toggles`
-   `world_panel`
-   `world_template_panel`
-   `resource_panel`
-   `behavior_panel`
-   `skin_panel`
-   `cache_panel`
-   `dependent_packs_panel`
-   `dependency_panel`

#### Structure Block (`ui/structure_editor_screen.json`)

-   `save_size_grid`
-   `save_offset_grid`
-   `load_offset_grid`
-   `export_size_grid`
-   `export_offset_grid`

#### Seed Picker (`ui/ugc_viewer_screen.json`)

-   `ugc_items`

#### World Templates (`ui/world_templates_screen.json`)

-   `world_templates`
-   `realms_plus_templates`
-   `custom_world_templates`
-   `#suggested_offers_collection`

#### Anvil (`ui/anvil_screen.json`)

-   `anvil_input_items`
-   `anvil_material_items`
-   `anvil_result_items`

#### Beacon (`ui/beacon_screen.json`)

-   `beacon_payment_items`
-   `speed`
-   `haste`
-   `resist`
-   `jump`
-   `strength`
-   `regen`
-   `extra`
-   `confirm`
-   `cancel`

#### Brewing Stand (`ui/brewing_stand_screen.json`)

-   `brewing_fuel_item`
-   `brewing_input_item`
-   `brewing_result_items`

#### Cartography Table (`ui/cartography_screen.json`)

-   `cartography_input_items`
-   `cartography_additional_items`
-   `cartography_result_items`

#### Enchanting Table (`ui/enchanting_table_screen.json`)

-   `enchanting_input_items`
-   `enchanting_lapis_items`
-   `#enchant_buttons`

#### Furnace (`ui/furnace_screen.json`)

-   `furnace_ingredient_items`
-   `furnace_fuel_items`
-   `furnace_output_items`

#### Gridstone (`ui/grindstone_screen.json`)

-   `grindstone_input_items`
-   `grindstone_additional_items`
-   `grindstone_result_items`

#### Horse (`ui/horse_screen.json`)

-   `horse_equip_items`

#### Inventory (`ui/inventory_screen.json` and `ui/inventory_screen_pocket.json`)

-   `armor_items`
-   `offhand_items`
-   `crafting_input_items`
-   `crafting_output_items`
-   `recipe_book`

#### Loom (`ui/loom_screen.json`)

-   `loom_input_items`
-   `loom_dye_items`
-   `loom_material_items`
-   `loom_result_items`
-   `patterns`

#### Smithing Table (`ui/smithing_table_screen.json`)

-   `smithing_table_input_items`
-   `smithing_table_material_items`
-   `smithing_table_result_items`

#### Stonecutter (`ui/stonecutter_screen.json`)

-   `stonecutter_input_items`
-   `stonecutter_result_items`
-   `stones`

#### Villager Trade 2 (`ui/trade_2_screen.json`)

-   `trade2_ingredient1_item`
-   `trade2_ingredient2_item`
-   `trade2_result_item`
-   `trade_item_1`
-   `trade_item_2`
-   `sell_item`
-   `trades`
-   `trade_tiers`

## Hardcoded Binding Names

Some of them only work in specific screens.

### Screen specific:

#### Account Transfer Error (`ui/account_transfer_error_screen.json`)

-   `#error_title_text`
-   `#error_number_label`
-   `#error_number`
-   `#correlation_id_label`
-   `#correlation_id`

#### Add External Server (`ui/add_external_server_screen.json`)

-   `#play_button_enabled`
-   `#play_button_disabled`
-   `#save_button_enabled`
-   `#save_button_disabled`

#### Adhoc in Progress (`ui/adhoc_in_progress_screen.json`)

-   `#adhoc_title`

#### Authentication (`ui/authentication_screen.json`)

-   `#sign_in_visible`
-   `#sign_in_ios_visible`
-   `#sign_in_button_visible`
-   `#sign_in_ios_buttons_visible`
-   `#authentication_message`
-   `#confirm_button_enabled`
-   `#edu_store_visible`
-   `#edu_store_purchase_info`
-   `#asking_to_buy_visible`
-   `#confirming_purchase_visible`
-   `#demo_choice_visible`
-   `#eula_visible`
-   `#popup_text`
-   `#popup_message_student_text`
-   `#popup_message_student_visible`
-   `#generic_popup_link_visible`
-   `#trial_purchase_link_visible`
-   `#show_popup_dismiss_button`

#### Book (`ui/book_screen.json`)

-   `#screenshot_path`
-   `#is_photo_page`
-   `#is_text_page`
-   `#pick_grid_dimensions`
-   `#page_number`
-   `#title_text_box_item_name`
-   `#author_editable`
-   `#author_text_box_item_name`
-   `#editable`
-   `#viewing`
-   `#signing`
-   `#picking`
-   `#exporting`
-   `#page_visible`
-   `#pick_item_visible`
-   `#close_button_visible`
-   `#edit_controls_active`
-   `#finalize_button_enabled`

#### Braze (`ui/braze_screen.json`)

-   `#image_texture`

#### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)

-   `#banner_visible`
-   `#offer_title`
-   `#keyart_path`
-   `#keyart_texture_file_system`

#### Chat (`ui/chat_screen.json`)

-   `#keyboard_being_use`
-   `#keyboard_button_focus_override_up`
-   `#keyboard_button_focus_override_down`
-   `#keyboard_button_visible`
-   `#send_button_visible`
-   `#send_button_accessibility_text`
-   `#chat_visible`
-   `#message_text_box_content`
-   `#text_edit_box_focus_override_up`
-   `#text_edit_box_focus_override_down`
-   `#auto_complete_item`
-   `#auto_complete_text`
-   `#get_grid_size`
-   `#chat_title_text`
-   `#chat_typeface_visible`

#### Choose Realm (`ui/choose_realm_screen.json`)

-   `#realms_grid_dimension`
-   `#world_button_focus_identifier`
-   `#ten_player_button_visible`
-   `#two_player_button_visible`
-   `#realms_world_player_count`
-   `#realms_game_online`
-   `#realms_game_unavailable`
-   `#realms_game_offline`

#### Coin Purchase (`ui/coin_purchase_screen.json`)

-   `#bonus_coins`
-   `#coins_without_bonus`
-   `#coin_offer_texture_name`
-   `#coin_offer_texture_file_system`
-   `#bonus_coins_visible`
-   `#price_text`
-   `#coins_required_for_purchase`
-   `#show_missing_coins`
-   `#coin_offer_size`
-   `#has_coin_offers`
-   `#coin_loading_visible`

#### Command Block (`ui/command_block_screen.json`)

-   `#maximized_input_visible`
-   `#block_type_icon_texture`
-   `#close_button_visible_binding_name`
-   `#command_impulse_mode`
-   `#command_chain_mode`
-   `#command_repeat_mode`
-   `#block_type_dropdown_toggle_label`
-   `#block_type_dropdown_label_color_binding`
-   `#block_type_dropdown_enabled`
-   `#command_conditional_mode`
-   `#command_unconditional_mode`
-   `#condition_dropdown_toggle_label`
-   `#condition_dropdown_enabled`
-   `#command_always_on_mode`
-   `#command_needs_redstone_mode`
-   `#redstone_dropdown_enabled`
-   `#command_hover_note`
-   `#execute_on_first_tick_enabled`
-   `#command_tick_delay`
-   `#command_text_edit`
-   `#command_output_text`
-   `#previous_block_type_text`
-   `#previous_block_type_text_color`
-   `#previous_condition_mode_text`
-   `#previous_redstone_mode_text`
-   `#minimize_button_visible_binding_name`

#### Comment (`ui/comment_screen.json`)

-   `#report_to_club_button_visible_feeditem`
-   `#report_to_enforcement_button_visible_feeditem`
-   `#delete_button_visible_feeditem`
-   `#report_to_club_button_visible_comment`
-   `#report_to_enforcement_button_visible_comment`
-   `#delete_button_visible_comment`
-   `#comment_buttons_visible`
-   `#feed_comment_page_collection_length`
-   `#comment_content`
-   `#is_author_linked_account`
-   `#content`
-   `#text_visible`
-   `#likes_and_comments`
-   `#screenshot_texture`
-   `#screenshot_texture_source`
-   `#textpost_content`
-   `#textpost_visible`
-   `#comment_text_box`
-   `#comment_platform_tag`
-   `#comment_gamertag`
-   `#likes_and_time_since_comment_post`
-   `#author_gamertag`
-   `#time_since_feed_post`
-   `#author_platform_tag`
-   `#author_gamertag`

#### Confirm MSA Unlink (`ui/confirm_msa_unlink_screen.json`)

-   `#unlink_warning_text`
-   `#unlink_consequences_acknowledged`
-   `#confirm_0`
-   `#confirm_0_enabled`
-   `#confirm_1`
-   `#confirm_1_enabled`
-   `#confirm_2`
-   `#confirm_2_enabled`
-   `#confirm_3`
-   `#confirm_3_enabled`

#### Content Log History (`ui/content_log_history_screen.json`)

-   `#content_log_text`
-   `#messages_size`

#### Create World Upsell (`ui/create_world_upsell.json`)

-   `#realm_button_text`
-   `#realm_trial_available`

#### Anvil (`ui/anvil_screen.json`)

-   `#cost_text`
-   `#cost_text_green`
-   `#cost_text_red`

#### Beacon (`ui/beacon_screen.json`)

-   `#supports_netherite`
-   `#extra_image_selection`

#### Brewing Stand (`ui/brewing_stand_screen.json`)

-   `#empty_bottle_image_visible`
-   `#empty_fuel_image_visible`
-   `#brewing_bubbles_ratio`
-   `#brewing_fuel_ratio`
-   `#brewing_arrow_ratio`

#### Cartography Table (`ui/cartography_screen.json`)

-   `#is_none_mode`
-   `#is_clone_mode`
-   `#is_rename_mode`
-   `#is_basic_map_mode`
-   `#is_locator_map_mode`
-   `#is_extend_mode`
-   `#is_locked_mode`
-   `#output_description`

#### Enchanting Table (`ui/enchanting_table_screen.json`)

-   `#selectable_dust_is_visible`
-   `#unselectable_dust_is_visible`
-   `#runes`
-   `#cost`
-   `#unselectable_button_visibility`
-   `#selectable_button_visibility`
-   `#show_selected_button_highlight`
-   `#active_enchant`
-   `#inactive_enchant`
-   `#input_item_id`
-   `#output_item_id`
-   `#enchant_hint`
-   `#player_level_color`
-   `#player_level_info`
-   `#enchant_error`

#### Furnace (`ui/furnace_screen.json`)

-   `#furnace_arrow_ratio`
-   `#furnace_flame_ratio`
-   `#output_name`

#### Horse (`ui/horse_screen.json`)

-   `#entity_id`
-   `#equip_grid_dimensions`
-   `#inv_grid_dimensions`
-   `#sadle_slot_centered`
-   `#has_saddle_slot`
-   `#has_armor_slot`
-   `#has_only_armor_slot`
-   `#has_only_carpet_slot`
-   `#has_armor_and_saddle_slot`
-   `#has_carpet_and_saddle_slot`
-   `#is_chested`
-   `#renderer_tab_toggle`
-   `#chest_tab_toggle`

#### Loom (`ui/loom_screen.json`)

-   `#pattern_cell_background_texture`
-   `#container_cell_background_texture`
-   `#empty_image_visible`
-   `#banner_patterns`
-   `#banner_colors`
-   `#pattern_selector_total_items`
-   `#result_patterns`
-   `#result_colors`
-   `#is_right_tab_loom`
-   `#is_left_tab_patterns`

#### Stonecutter (`ui/stonecutter_screen.json`)

-   `#stone_cell_background_texture`
-   `#container_cell_background_texture`
-   `#item_stack_count`
-   `#stone_selector_total_items`
-   `#has_input_item`
-   `#is_right_tab_stonecutter`
-   `#is_left_tab_stones`

#### Death (`ui/death_screen.json`)

-   `#death_reason_text`
-   `#respawn_visible`
-   `#quit_enabled`
-   `#quit_visible`
-   `#buttons_and_deathmessage_visible`

#### Villager Trade2 (`ui/trade2_screen.json`)

-   `#name_label`
-   `#trade_cell_background_texture`
-   `#trade_item_count`
-   `#single_slash_visible`
-   `#double_slash_visible`
-   `#second_trade_item_count`
-   `#trade_price_different`
-   `#trade_cross_out_visible`
-   `#padding_around_sell_item`
-   `#trade_possible`
-   `#trade_toggle_state`
-   `#trade_toggle_enabled`
-   `#trade_tier_total`
-   `#tier_name`
-   `#is_tier_unlocked`
-   `#is_left_tab_trade`
-   `#show_level`
-   `#tier_visible`
-   `#trade_selector_total`
-   `#has_second_buy_item`
-   `#exp_bar_visible`
-   `#exp_progress`
-   `#exp_possible_progress`
-   `#trade_details_button_1_visible`
-   `#trade_details_button_2_visible`
-   `#enchantment_details_button_visible`
-   `#item_valid`

### Value depends on the screen it is in:

-   `#title_text`
-   `#body_text`
-   `#hover_text`
-   `#cross_out_icon`
-   `#is_left_tab_inventory`
-   `#selected_hover_text`

### Others:

-   `#tts_dialog_body`
-   `#button_enabled`
-   `#using_touch`
-   `#close_button_visible`

## Settings

### Sliders

| Name | Slider Name | Value Binding Name | TTS Value (`tts_value_changed`) | Slider Text | Enabled Binding Name |
| --- | --- | --- | --- | --- | --- |
| Brightness | `gamma` | `#gamma` | `#gamma_text_value` | `#gamma_slider_label` | `#gamma_enabled` |
| Brightness (VR) | `vr_gamma` | `#vr_gamma` | `#vr_gamma_text_value` | `#vr_gamma_slider_label` | `#vr_gamma_enabled` |
| HUD Opacity | `interface_opacity` | `#interface_opacity` | `#interface_opacity_text_value` | `#interface_opacity_slider_label` | `#interface_opacity_enabled` |
| HUD Opacity (Splitscreen) | `splitscreen_interface_opacity` | `#splitscreen_interface_opacity` | `#interface_opacity_text_value` | `#splitscreen_interface_opacity_slider_label` | `#splitscreen_interface_opacity_enabled` |
| Field of View | `field_of_view` | `#field_of_view` | `#field_of_view_text_value` | `#field_of_view_slider_label` | `#field_of_view_enabled` |

### Toggles

| Name | Toggle Name | State Binding Name | Enabled Binding Name |
| --- | --- | --- | --- |
| Invert Y Axis (Mouse) | `keyboard_mouse_invert_y_axis` | `#keyboard_mouse_invert_y_axis` | `#keyboard_mouse_invert_y_axis_enabled` |
| Auto Jump (Mouse) | `keyboard_mouse_autojump` | `#keyboard_mouse_autojump` | `#keyboard_mouse_autojump_enabled` |
| Show Full Keyboard Options | `keyboard_show_full_keyboard_options` | `#keyboard_show_full_keyboard_options` | `#keyboard_show_full_keyboard_options_enabled` |
| Hide Keyboard Tooltips | `hide_keyboard_tooltips` | `#hide_keyboard_tooltips` | `#hide_keyboard_tooltips_enabled` |
| Content File Log | `content_log_file` | `#content_log_file` | `#content_log_file_enabled` |
| Content Gui Log | `content_log_gui` | `#content_log_gui` | `#content_log_gui_enabled` |
| Use SSO | `ad_use_single_sign_on` | `#ad_use_single_sign_on` |  |
| Auto Update OFF | `#auto_update_mode_off` | `#auto_update_mode_off` |  |
| Auto Update ON with Cellular | `#auto_update_mode_on_with_cellular` | `#auto_update_mode_on_with_cellular` |  |
| Auto Update on WiFi Only | `#auto_update_mode_on_wifi_only` | `#auto_update_mode_on_wifi_only` |  |
| Auto Update Enabled | `auto_update_enabled` | `#auto_update_enabled` |  |
| Cross Platform Enabled | `crossplatform_toggle` | `#crossplatform_toggle` | `#crossplatform_toggle_enabled` |
| Allow Cellular Data | `allow_cellular_data` | `#allow_cellular_data` | `#allow_cellular_data_enabled` |
| Websocket Encryption | `websocket_encryption` | `#websocket_encryption` | `#websocket_encryption_enabled` |
| Only Trusted Skins Allowed | `only_trusted_skins_allowed` | `#only_trusted_skins_allowed` | `#only_trusted_skins_allowed_enabled` |
| Storage Location External | `#storage_location_radio_external` | `#storage_location_radio_external` | `#file_storage_location_enabled` |
| Storage Location App | `#storage_location_radio_package` | `#storage_location_radio_package` | `#file_storage_location_enabled` |
| First Person Perspective | `#thirdperson_radio_first` | `#thirdperson_radio_first` | `#third_person_dropdown_enabled` |
| Third Person Back Perspective | `#thirdperson_radio_third_back` | `#thirdperson_radio_third_back` | `#third_person_dropdown_enabled` |
| Third Person Front Perspective | `#thirdperson_radio_third_front` | `#thirdperson_radio_third_front` | `#third_person_dropdown_enabled` |
| Fullscreen | `full_screen` | `#full_screen` | `#full_screen_enabled` |
| Hide Hand | `hide_hand` | `#hide_hand` | `#hide_hand_enabled` |
| Hide Hand (VR) | `vr_hide_hand` | `#vr_hide_hand` | `#vr_hide_hand_enabled` |
| Hide Paperdoll | `hide_paperdoll` | `#hide_paperdoll` | `#hide_paperdoll_enabled` |
| Hide HUD | `hide_hud` | `#hide_hud` | `#hide_hud_enabled` |
| Hide HUD (VR) | `vr_hide_hud` | `#vr_hide_hud` | `#vr_hide_hud_enabled` |
| Screen Animations | `screen_animations` | `#screen_animations` | `#screen_animations_enabled` |
| Split Screen Horizontally | `#split_screen_radio_horizontal` | `#split_screen_radio_horizontal` | `#split_screen_dropdown_enabled` |
| Split Screen Vertically | `#split_screen_radio_vertical` | `#split_screen_radio_vertical` | `#split_screen_dropdown_enabled` |
| Show Auto Save Icon | `show_auto_save_icon` | `#show_auto_save_icon` | `#show_auto_save_icon_enabled` |
| Outline Selection | `classic_box_selection` | `#classic_box_selection` | `#classic_box_selection_enabled` |
| Outline Selection (VR) | `vr_classic_box_selection` | `#vr_classic_box_selection` | `#vr_classic_box_selection_enabled` |
| Show Players Names Ingame | `ingame_player_names` | `#ingame_player_names` | `#ingame_player_names_enabled` |
| Show Players Names Ingame (Splitscreen) | `splitscreen_ingame_player_names` | `#splitscreen_ingame_player_names` | `#splitscreen_ingame_player_names_enabled` |
| View Bobbing | `view_bobbing` | `#view_bobbing` | `#view_bobbing_enabled` |
| Camera Shake | `camera_shake` | `#camera_shake` | `#camera_shake_enabled` |
| Fancy Leaves | `transparent_leaves` | `#transparent_leaves` | `#transparent_leaves_enabled` |
| Fancy Leaves (VR) | `vr_transparent_leaves` | `#vr_transparent_leaves` | `#vr_transparent_leaves_enabled` |
| Fancy Bubbles | `bubble_particles` | `#bubble_particles` | `#bubble_particles_enabled` |
| Render Clouds | `render_clouds` | `#render_clouds` | `#render_clouds_enabled` |
| Fancy Clouds | `fancy_skies` | `#fancy_skies` | `#fancy_skies_enabled` |
| Smooth Lighting | `smooth_lighting` | `#smooth_lighting` | `#smooth_lighting_enabled` |
| Smooth Lighting (VR) | `graphics_toggle` | `#graphics_toggle` | `#graphics_toggle_enabled` |
| Graphics | `graphics_toggle` | `#graphics_toggle` | `#graphics_toggle_enabled` |
| Field of View | `field_of_view_toggle` | `#field_of_view_toggle` | `#field_of_view_toggle_enabled` |
| Classic UI Profile | `#ui_profile_radio_classic` | `#ui_profile_radio_classic` | `#ui_profile_dropdown_enabled` |
| Pocket UI Profile | `#ui_profile_radio_pocket` | `#ui_profile_radio_pocket` | `#ui_profile_dropdown_enabled` |
| Texel Anti-Aliasing | `texel_aa` | `#texel_aa` | `#texel_aa_enabled` |
| 3D Rendering (VR) | `vr_3d_rendering` | `#vr_3d_rendering` | `#vr_3d_rendering_enabled` |
| Mirror Texture (VR) | `vr_mirror_texture` | `#vr_mirror_texture` | `#vr_mirror_texture_enabled` |
| Hand Pointer Visible (VR) | `vr_hand_pointer` | `#vr_hand_pointer` | `#vr_hand_pointer_enabled` |
| Hands Visible (VR) | `vr_hands_visible` | `#vr_hands_visible` | `#vr_hands_visible_enabled` |
| Enable Auto TTS | `enable_auto_text_to_speech` | `#enable_auto_text_to_speech` | `#enable_auto_text_to_speech_enabled` |
| Enable UI TTS | `enable_ui_text_to_speech` | `#enable_ui_text_to_speech` | `#enable_ui_text_to_speech_enabled` |
| Enable Chat TTS | `enable_chat_text_to_speech` | `#enable_chat_text_to_speech` | `#enable_chat_text_to_speech_enabled` |
| Enable Open Chat Message | `enable_open_chat_message` | `#enable_open_chat_message` | `#enable_open_chat_message_enabled` |
| Camera Shake | `camera_shake` | `#camera_shake` | `#camera_shake_enabled` |
| Languages (Collection) | `languages` | `#language_initial_selected` |  |

### Text Boxes

| Name | Text Box Name | State Binding Name | Enabled Binding Name | Visible Binding Name |
| --- | --- | --- | --- | --- |
| Name | `player_name_text_box` | `#player_name` | `#player_name_enabled` |  |
| Passcode | `script_debugger_passcode` | `#script_debugger_passcode` |  | `#script_debugger_passcode_visible` |
| Host | `script_debugger_host` | `#script_debugger_host` | `#script_debugger_attach_mode_connect` |  |
| Port | `script_debugger_port` | `#script_debugger_port` |  |  |

## Item ID Aux (`#item_id_aux`)

| Name | ID | Aux Values |
| --- | :--: | :---: |
| diamond | 306 | 20054016 |
| emerald | 519 | 34013184 |
| gold_ingot | 308 | 20185088 |
| iron_ingot | 307 | 20119552 |
| netherite_ingot | 616 | 40370176 |
| banner | 574 | 37617664 |
| saddle | 373 | 24444928 |
| cartography_table | -200 | -13107200 |
| chest | 54 | 3538944 |
| crafting_table | 58 | 3801088 |
| loom | -204 | -13369344 |
| stonecutter_block | -197 | -12910592 |

#### How to calculate block item aux value:

Aux = ID \* 65536

ID = Aux / 65536
65536 = Aux / ID

Get all Item IDs [here](https://learn.microsoft.com/minecraft/creator/reference/content/vanillalistingsreference/items).
