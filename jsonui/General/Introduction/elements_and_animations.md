# Elements and Animations

## Elements

A JSON UI element is the basic form of data within JSON UI. Elements must have a unique name for each namespace so as to not have a conflict with other elements of the same name yet may have different functions.

Here the element `type` is `label` so it will render a text of `Hello World` when called:

**File:** `vanilla/ui/example_file.json`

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

- `label` - for creating text objects
- `image` - for rendering images from a filepath provided
- `button` - for creating interactive and clickable elements
- `panel` - an empty container where you can store all other elements that may overlap to each other
- `stack_panel` - an empty container where you can store all other elements in a stack that doesn't overlap to each other
- `grid` - uses another element as a template, and then renders it repeatedly in multiple rows and columns
- `factory` - renders an element based off of another element, is capable of calling hardcoded values and variables
- `custom` - is paired with another property `renderer` which renders hardcoded JSON UI elements
- `screen` - elements that are called by the game directly, usually root panel elements

## Animations

When using the `anim_type` property in place of the `type` property, you can create animations to animate other elements.

Animation elements can then be referenced on other non-animation element types, such as `label` and `panel`.

**File:** `vanilla/ui/example_file.json`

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

- `alpha` - accepts float values, animates the opacity of the element
- `offset` - accepts an array, animates the position of the element relative to its anchor
- `size` - accepts an array, animates the size in ( width, height )
- `flip_book` - accepts integer values, animates the image in flipbook texture or frame by frame
- `uv` - accepts an array, animates the image depending on the UV texture
- `color` - accepts float RGB values from 0.0 to 1.0, animates the color of the element
- `wait` - accepts number values, used for waiting/staying purposes
- `aseprite_flip_book` - like a `flip_book` animation, uses sprite sheets. More info [Aseprite Animations](../../Tutorials/aseprite_animations.md)
- `clip`

## Related Documentation

- [Element Types Reference](<../../JSON UI DOCUMENTATION/UI Elements/Elements_types.md>)
- [Control Properties](<../../JSON UI DOCUMENTATION/Properties/control.md>)
- [Animations Reference](<../../JSON UI DOCUMENTATION/Animations/animations.md>)
- [Aseprite Animations Tutorial](../../Tutorials/aseprite_animations.md)
