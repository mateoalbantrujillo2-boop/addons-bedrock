# Data Binding

## bindings

**Type:** Vector of binding objects.

**Default Value:** Not specified.

**Description:** Bind and work with hardcoded values in the element.

### Binding Object

#### ignored

**Type:** `boolean`

**Default Value:** `false`

**Description:** If the binding should be ignored.

#### binding_type

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Possible values: `global`, `view`, `collection`, `collection_details`, `none`.

#### binding_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Stores the value of the data binding name or condition. See [Hardcoded Binding Names](../Hardcoded/binding_names.md).

#### binding_name_override

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the UI element property that will apply the stored value in `binding_name`.

#### binding_collection_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the collection of items to be used. See [Hardcoded Collection Names](../Hardcoded/collection_names.md).

#### binding_collection_prefix

**Type:** `string`

**Default Value:** Not specified.

**Description:** Not provided.

#### binding_condition

**Type:** `enum`

**Default Value:** Not specified.

**Description:** Condition for the data binding to happen. Possible values: `always`, `always_when_visible`, `visible`, `once`, `none`, `visibility_changed`.

#### source_control_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Name of the UI element to observe for its property values.

#### source_property_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** Stores the value of the property of the UI element referred to by `source_control_name`.

#### target_property_name

**Type:** `string`

**Default Value:** Not specified.

**Description:** The UI element property that the stored value in `source_property_name` will be applied to.

#### resolve_sibling_scope

**Type:** `boolean`

**Default Value:** Not specified.

**Description:** If `true`, only allows selecting a sibling element in the same control and blocks control names outside the sibling scope for `source_control_name`. If both a sibling and parent have the same name, the parent takes priority even when this is `true`.
