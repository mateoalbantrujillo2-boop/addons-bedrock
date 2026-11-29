# Best Practices - Maximizing Performance

## Maximizing Performance

In terms of FPS, JSON-UI is the second most costly add-on subsystem behind entities. Have you ever wondered why the opening the inventory can cut your FPS in half? The short answer is that JSON-UI is incredibly unoptimized, leading to lower FPS. Adding a lot custom UI can have the potential to add **significant overhead**, leading to persistent reduced in-game frame rates, long screen loading times, and general poor user experience.

### Minimize the Number of Operators in the UI

[Operators](../Introduction/variables_and_operators.md) are used in the UI to evaluate conditions, perform math, and modify strings. These operators are useful for techniques such as [conditional rendering](../Introduction/conditional_rendering.md), but using these **add a lot of overhead**. For example, if you have a variable `"$var": "(2 * (-1 * $number))"`, it is significantly more performant to simplify to `"$var": "(-2 * $number)"`. It is best to simplify expressions as much as possible, and remove unneeded expressions in order to speed up evaluation times as much as possible.

### Minimize the Number of Bindings in the UI

Similar to operators, using many [bindings](../Introduction/bindings.md) **can also add significant overhead**. Part of the reason why the settings screen takes so long to open is because all of the toggles and options are linked to specific bindings, in which there are many. Removing bindings that do not contribute to function, or can be simplified are another fantastic way to increase performance.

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

## Related Documentation

- [Compatibility Best Practices](./compatibility.md)
- [Variables and Operators](../Introduction/variables_and_operators.md)
- [Bindings](../Introduction/bindings.md)
