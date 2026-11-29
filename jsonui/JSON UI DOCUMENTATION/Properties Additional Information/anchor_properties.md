# Anchor Properties

Anchors allow elements to align to a certain point where position, size, scale, animations, etc. take that point as the origin for transformation.

In JSON UI, two properties work together to achieve this: `anchor_from` and `anchor_to` (see [Layout](../Properties/layout.md)).

Most people use them by giving both properties the same value:

**File:** `RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "top_left",
        "anchor_to": "top_left"
    }
}
```

However, what happens when they have different values? Consider `anchor_from: "center"` and `anchor_to: "top_left"`:

**File:** `RP/ui/example_file.json`

```json
{
    "element": {
        "anchor_from": "center",
        "anchor_to": "top_left"
    }
}
```

In this case, the top-left point of the element is placed at the center point of the parent element.

Other examples:

- With `anchor_from: "top_middle"` and `anchor_to: "top_left"`, the top-left point of the element is attached to the top-middle point of the parent element.
- With `anchor_from: "center"` and `anchor_to: "right_middle"`, the right-middle point of the element is attached to the center point of the parent element.

Basically, `anchor_to` is the anchor point on the element itself that will be attached to the `anchor_from` point on the parent element.

## Related Documentation

- [Layout](../Properties/layout.md)
- [Control](../Properties/control.md)
- [Text](../Properties/text.md)
