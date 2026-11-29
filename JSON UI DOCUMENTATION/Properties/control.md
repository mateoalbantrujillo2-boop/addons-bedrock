# Control

## visible

**Type:** `boolean`

**Default Value:** `true`

**Description:** If the UI element should be visible.

## enabled

**Type:** `boolean`

**Default Value:** `true`

**Description:** If true and if the UI element or any of its children have the locked state then they will be in the locked.

## layer

**Type:** `int`

**Default Value:** `0`

**Description:** Z-Index/Layer (like z-index in CSS) is relative to the parent element. Higher values render above, while negative values render below the parent element.

## alpha

**Type:** `float`

**Default Value:** `1.0`

**Description:** Alpha/transparency of the element. It will only affect the UI element. Its children will be unaffected. If you want the alpha to apply for both the parent and children also use `propagate_alpha`.

## propagate_alpha

**Type:** `boolean`

**Default Value:** `false`

**Description:** If `alpha` should not only apply to the parent if possible but also all its children.

## clips_children

**Type:** `boolean`

**Default Value:** `false`

**Description:** Cuts off visually and interactively everything beyond the boundaries of the UI element.

## allow_clipping

**Type:** `boolean`

**Default Value:** `true`

**Description:** If `clips_children` works in the UI element. Otherwise, it won't have any effect.

## clip_offset

**Type:** `Vector [x, y]`

**Default Value:** `[0, 0]`

**Description:** Offset from the start of the clipping.

## clip_state_change_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## enable_scissor_test

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** [https://www.khronos.org/opengl/wiki/Scissor_Test](https://www.khronos.org/opengl/wiki/Scissor_Test)

## property_bag

**Type:** `object`

**Default Value:** Not specified.

**Description:** [Property Bag](<../Property Bag/property_bag.md>) contains properties/variables that are more related with the data than the actual structure and look of the UI element.

## selected

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If the text box is selected by default.

## use_child_anchors

**Type:** `boolean`

**Default Value:** `false`

**Description:** Use the `anchor_from` and `anchor_to` of the child of the UI element. See [Layout](./layout.md) and [Anchor Properties](<../Properties Additional Information/anchor_properties.md>).

## controls

**Type:** `array`

**Default Value:** Not specified.

**Description:** For adding children to the element.

## anims

**Type:** `string[]`

**Default Value:** Not specified.

**Description:** Array of the animation names. See [Animations](../Animations/animations.md).

## disable_anim_fast_forward

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## animation_reset_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## ignored

**Type:** `boolean`

**Default Value:** `false`

**Description:** If the UI element should be ignored.

## variables

**Type:** `array or object`

**Default Value:** Not specified.

**Description:** A bunch of conditions that change the variable values. See [Variables Property](<../Properties Additional Information/variables_property.md>) and [Global Variables](<../Global Variables/global_variables.md>).

## modifications

**Type:** `array`

**Default Value:** Not specified.

**Description:** Allows to modify the UI files of resource packs below (vanilla being the most bottom one).

## grid_position

**Type:** `Vector [row, column]`

**Default Value:** Not specified.

**Description:** Position that the control will take inside the grid. This also allows to modify specific grid items of a hardcoded grid.

## collection_index

**Type:** `int`

**Default Value:** Not specified.

**Description:** Index that the control takes in the collection.

## Related Documentation

- [TTS](./tts.md)
- [Property Bag](<../Property Bag/property_bag.md>)
- [Animations](../Animations/animations.md)
- [Variables Property](<../Properties Additional Information/variables_property.md>)
