# Animations

Properties used to define UI animations referenced by `anims` in [Control](../Properties/control.md).

## anim_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `alpha`, `clip`, `color`, `flip_book`, `offset`, `size`, `uv`, `wait`, `aseprite_flip_book`. For `aseprite_flip_book`, see [Aseprite Animations](../../Tutorials/aseprite_animations.md).

## duration

**Type:** `number`

**Default Value:** Not specified.

**Description:** Time in seconds this animation takes to finish.

## next

**Type:** `string`

**Default Value:** Not specified.

**Description:** The name of the next animation to play once this one is finished.

## destroy_at_end

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## play_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## end_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## start_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## reset_event

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

## easing

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `linear`, `spring`, `in_quad`, `out_quad`, `in_out_quad`, `in_cubic`, `out_cubic`, `in_out_cubic`, `in_quart`, `out_quart`, `in_out_quart`, `in_quint`, `out_quint`, `in_out_quint`, `in_sine`, `out_sine`, `in_out_sine`, `in_expo`, `out_expo`, `in_out_expo`, `in_circ`, `out_circ`, `in_out_circ`, `in_bounce`, `out_bounce`, `in_out_bounce`, `in_back`, `out_back`, `in_out_back`, `in_elastic`, `out_elastic`, `in_out_elastic`.

## from

**Type:** Not specified.

**Default Value:** Not specified.

**Description:** The initial value of the property affected by anim_type.

## to

**Type:** Not specified.

**Default Value:** Not specified.

**Description:** The final value of the property affected by this animation.

## initial_uv

**Type:** `Vector [u, v]`

**Default Value:** Not specified.

**Description:** Not provided.

## fps

**Type:** `int`

**Default Value:** Not specified.

**Description:** Frames per second.

## frame_count

**Type:** `int`

**Default Value:** Not specified.

**Description:** Not provided.

## frame_step

**Type:** `number`

**Default Value:** Not specified.

**Description:** Not provided.

## reversible

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Run the animation in reverse after completion.

## resettable

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## scale_from_starting_alpha

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## activated

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** Not provided.

## Related Documentation

- [Control](../Properties/control.md)
- [Aseprite Animations](../../Tutorials/aseprite_animations.md)
