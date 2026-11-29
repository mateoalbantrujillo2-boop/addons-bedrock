# HardCoded Toggles

In some screens, navigation tab groups have mapped default selected tabs, such as settings or inventory.

```json
$search_index - $construction_index
$survival_layout_index - $construction_index
$recipe_book_layout_index - $equipment_index
$creative_layout_index - $items_index
```

There are also required toggles in settings and inventory. Even though you do not get a warning without a dev build and assert diagnostics enabled, they exist and are controlled internally by `_ScreenView::_passViewCommand::<lambda_6d65fd272578d43f1becb6eada4ff32c>::()::<lambda_2ab071547c9a470558c54e4d3cddb5f2>::operator()`. When you completely modify these screens, you may hit this assertion.

For example:

- In settings, the `accessibility` toggle is required.
- In inventory, the `construction`, `equipment`, `items`, and `nature` tabs are required.

## Related Documentation

- [Toggle](./toggle.md)
- [Settings Toggles](../Settings/toggles.md)
