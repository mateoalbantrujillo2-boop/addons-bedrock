---
title: "Item"
version: 1.26.60.5
channel: stable
source: https://bedrock.dev/docs/stable/Item
---

> Documentation index: https://bedrock.dev/llms.txt
> Append `.md` to any /docs/stable/ or /docs/beta/ URL for markdown.

<h1>ITEM DOCUMENTATION </h1>
<h2><p id="Index">Index</p></h2>


<h1><p id="Items">Items</p></h1>

<p>Items are defined in a JSON file inside a behavior pack.</br>All attributes, including item names, must be defined using item components.</br></p><h1><p id="Item Definition Properties">Item Definition Properties</p></h1>

<p>Properties are part of the Item Definition. They help the system determine how to parse and initialize the item.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>format_version</td>
<td></td>
<td></td>
<td>Specifies the version of the game this entity was made in. If the version is lower than the current version, any changes made to the entity in the vanilla version will be applied to it.</br></td>
</tr>
<tr>
<td>minecraft:item</td>
<td></td>
<td></td>
<td>Item definition includes the "description" and "components" sections.</br></td>
</tr>
</table>
<h2>Code Example</h2>
<p>Example<br / ></p>

```json
{
  "format_version": "1.20.20",
  "minecraft:item": {
    "description": {
      "identifier": "minecraft:blaze_rod"
    },
    "components": {
      "minecraft:fuel": {
        "duration": 120.0
      },
      "minecraft:max_stack_size": 64,
      "minecraft:icon": {
        "texture": "blaze_rod"
      },
      "minecraft:hand_equipped": true,
      "minecraft:display_name": {
        "value": "Blaze Rod"
      }
    }
  }
}
```

 </br>
<br>

<br><br>

