# Item ID Aux (`#item_id_aux`)

Auxiliary item ID values used with `#item_id_aux` in [Property Bag](<../Property Bag/property_bag.md>) and `item_id_aux` in [Custom Render](../Properties/custom_render.md).

## Example Values

### `diamond`

**ID:** `306`

**Aux Value:** `20054016`

### `emerald`

**ID:** `519`

**Aux Value:** `34013184`

### `gold_ingot`

**ID:** `308`

**Aux Value:** `20185088`

### `iron_ingot`

**ID:** `307`

**Aux Value:** `20119552`

### `netherite_ingot`

**ID:** `616`

**Aux Value:** `40370176`

### `banner`

**ID:** `574`

**Aux Value:** `37617664`

### `saddle`

**ID:** `373`

**Aux Value:** `24444928`

### `cartography_table`

**ID:** `-200`

**Aux Value:** `-13107200`

### `chest`

**ID:** `54`

**Aux Value:** `3538944`

### `crafting_table`

**ID:** `58`

**Aux Value:** `3801088`

### `loom`

**ID:** `-204`

**Aux Value:** `-13369344`

### `stonecutter_block`

**ID:** `-197`

**Aux Value:** `-12910592`

## How to Calculate Block/Item Aux Value

```text
Aux = ID * 65536
ID = Aux / 65536
65536 = Aux / ID
```

Get all vanilla Item IDs at [Microsoft Learn - Vanilla Item Listings](https://learn.microsoft.com/minecraft/creator/reference/content/vanillalistingsreference/items).
