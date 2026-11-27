---
title: "Entities"
version: 1.26.60.5
channel: stable
source: https://bedrock.dev/docs/stable/Entities
---

> Documentation index: https://bedrock.dev/llms.txt
> Append `.md` to any /docs/stable/ or /docs/beta/ URL for markdown.

<h1>ENTITIES DOCUMENTATION </h1>
<h2><p id="Index">Index</p></h2>


<h1><p id="Client Entity Documentation">Client Entity Documentation</p></h1>

<p>Client entity definitions are contained within a Resource Pack. </br>To start, create a new folder and name it "entity" inside the root of the Resource Pack. In the entity folder create a JSON file and give it a name.The JSON file needs a format version and minecraft:client_entity information.</br></br>The minecraft:client_entity section contains the description for the entity. Under description there are a number of things that you can set about an entity. Generally, this file is defining what resources a mob requires and gives a friendly name to each, that the other definition files can use.</br>
Example client entity definitions JSON for the pig<br / ></p>

```json
"format_version": "1.8.0",
  "minecraft:client_entity": {
     "description": {
       "identifier": "minecraft:pig",
       "min_engine_version": "1.8.0",
       "materials": { "default": "pig" },
       "textures": {
         "default": "textures/entity/pig/pig",
         "saddled": "textures/entity/pig/pig_saddle"
       },
       "geometry": {
         "default": "geometry.pig.v1.8"
       },
       "animations": {
         "setup": "animation.pig.setup",
         "walk": "animation.quadruped.walk",
         "look_at_target": "animation.common.look_at_target",
         "baby_transform": "animation.pig.baby_transform"
       },
       "animation_controllers": [
         { "setup": "controller.animation.pig.setup" },
         { "move": "controller.animation.pig.move" },
         { "baby": "controller.animation.pig.baby" }
       ],
       "render_controllers": [ "controller.render.pig" ],
       "locators": {
         "lead": { "head": [ 0.0, 14.0, -6.0 ] }
       },
       "spawn_egg": {
         "texture": "spawn_egg",
         "texture_index": 2
       }
     }
   }
```

 </br>
<br>

<h1><p id="Spawn Egg">Spawn Egg</p></h1>

<p>This sets the color or texture used for the entity Spawn Egg. There are 2 ways to do this. The first is to use the hex value for the base color and the overlay color.</br></p>

<h2><p id="Hex Value">Hex Value</p></h2>


<p>Example Spawn Egg using hex value<br / ></p>

```json
"spawn_egg": {
  "base_color": "#53443E",
  "overlay_color": "#2E6854"
}
```

 </br>
<br>

<h2><p id="Texture">Texture</p></h2>

<p>The other way is to specify a texture.</br></br>Example Spawn Egg specifying a texture. The texture is located in the "items_texture" JSON in the textures folder of the Resource Pack. When there are more than one texture associated with a texture name you can use an index to pick the one that you want. If no index is specified than it is assumed to be 0 and the first texture in the list is used.</br>
Example Spawn Egg specifying a texture<br / ></p>

```json
"spawn_egg": {
  "texture": "spawn_egg", 
  "texture_index": 2
}
```

 </br>
<br>

<br><br>

<h1><p id="animation_controllers">animation_controllers</p></h1>

<p>Animation controllers decide which animations to play when. Each Controller contains a list of states that play one or more animations. Allows the player to assign names to reference the long names for animation controllers. Names are required and need to be unique from all other names in the animation controllers for that mob. Players can reference animation controllers from the vanilla Minecraft Resource Pack or create their own. Custom animation controllers should be in the animation_controllers folder at the root of the Resource Pack.</br><br></p>

<h1><p id="animations">animations</p></h1>

<p>Allows the player to assign names to reference the long name for animations. These names are used by the animation controller JSON. Players can reference animations from the vanilla Minecraft Resource Pack or create their own. Custom animations should be in the animation folder at the root of the Resource Pack.</br><br></p>

<h1><p id="enable_attachables">enable_attachables</p></h1>

<p>This determines if the entity can equip attachables when this is set to true. This allows the entity to render armor and weapons.</br>
<br / ></p>

```json
"enable_attachables": true
```

 </br>
<br>

<h1><p id="held_item_ignores_lighting">held_item_ignores_lighting</p></h1>

<p>This determines if the item held by an entity should render fully lit up (if true), or depending on surrounding lighting.</br>
<br / ></p>

```json
"held_item_ignores_lighting": true
```

 </br>
<br>

<h1><p id="held_item_scale">held_item_scale</p></h1>

<p>Scales the entity's held item using a Molang expression. Defaults to 1.0. Must resolve to greater than zero.</br>
<br / ></p>

```json
"held_item_scale": "variable.held_item_scale"
```

 </br>
<br>

<h1><p id="hide_armor">hide_armor</p></h1>

<p>This determines if the armor attached to an entity should be hidden when set to true. This overrides the rendering settings specified by 'enable_attachables'</br>
<br / ></p>

```json
"hide_armor": true
```

 </br>
<br>

<h1><p id="identifier">identifier</p></h1>

<p>The identifier is used to register the entity with the server. In the Client Entity Definitions JSON the identifier sets the appearance of the entity(materials, textures, geometry, etc.) The matching identifier in the Entity Behavior JSON in the Behavior Pack is what gives the entity its behaviors.</br><br></p>

<h1><p id="locators">locators</p></h1>

<p>Locator offsets are specified in model space. An example of a locator is the "lead" locator used to specify where the lead will attach to graphically.</br>
<br / ></p>

```json
"locators": {
  "lead": { "head": [ 0.0, 14.0, -6.0 ] }
}
```

 </br>
<br>

<h1><p id="materials, textures, animations">materials, textures, animations</p></h1>

<p>Players can set the materials, texture and geometry used for the entity in this section. Players can set one or more materials, textures, and geometries that can be used by the mob. Players must set user defined names for them. These names are used in the Render Controllers JSON. Players can reference materials, textures, and geometry from the vanilla Minecraft Resource Pack or create their own.  Custom materials, textures, and geometry should be in the corresponding folder at the root of the Resource Pack.</br><br></p>

<h1><p id="min_engine_version">min_engine_version</p></h1>

<p>When present, players can set the min version needed to allow the JSON to be parsed. The version in the definition is compared to the engine version for which the top resource pack was built.If a definition's min_engine_version is newer than that pack's engine version then the definition is not parsed.</br>Multiple definition files may use the same identifier, in which case only one of those definitions will be loaded. The definition with the same or closest and not greater min_engine_version, as compared to the top resource pack's engine version, will be parsed; all other definitions with the same identifier will not be parsed.</br>This can be useful for continuing to support an older version of an entity, when an older resource pack is used at the top of the resource pack stack, while also supporting a newer version of the entity in all other cases.</br><br></p>

<h1><p id="particle">particle</p></h1>

<p>Allows the player to assign a key to reference the long name for particles. When these are present, the particle is created when the entity is spawned. Keys are required and need to be unique from all other keys in the animation controllers. Players can reference particles from the vanilla Minecraft Resource Pack or create their own. Custom particles should be in the particle folder at the root of the Resource Pack.</br><br></p>

<h1><p id="render_controllers">render_controllers</p></h1>

<p>Specifies the names of render controllers. This name needs to match the name of a corresponding JSON located in the Render Controllers folder. Players can reference Render Controllers from the vanilla Minecraft Resource Pack or create their own. Custom Render Controllers should be in the textures folder at the root of the Resource Pack.</br><br></p>

<h1><p id="scripts">scripts</p></h1>

<p>Scripts allow players to use Molang to compute calculations once and store that value. This value than can be used over and over again without the need to constantly recompute the calculations. Scripts currently support pre - animation and scale.More script types will be added later.</br>-Pre-animation scripts are evaluated immediately before animations are processed.</br>-Scale sets the scale of the mob's geometry.</br>
Example pre-animation script for cod<br / ></p>

```json
"scripts": {
  "pre_animation": [
    "variable.ZRot = !query.is_in_water ? Math.cos((query.time_stamp + global.frame_alpha) * 14.32) * 90 : 0.0;",
    "variable.AnimationAmountBlend = Math.lerp(variable.AnimationAmountPrev, variable.AnimationAmount, global.frame_alpha);"
  ]
},
```

<p> </br>
Example scale script for the bat<br / ></p>

```json
"scripts": {
  "scale": "0.35"
},
```

 </br>
<br>

<br><br>

<h1><p id="Data-Driven Spawning">Data-Driven Spawning</p></h1>

<p>Data-Driven spawning allows you to adjust the spawn conditions of mobs, including new mobs added to the game to spawn naturally in biomes, add / remove a mob's spawn egg to the creative inventory and set the mob's spawn egg, and add / remove a to the / summon command</br></p><h1><p id="Spawn Rules">Spawn Rules</p></h1>



<h2><p id="Biome Tags">Biome Tags</p></h2>

<p>Each biome in the game has one or more tags. These are used to determine what biomes mobs spawn in. Here is the list of Biome tags that can be used:</br>

</p><table>
<tr> <th>Tag</th> </tr>
<tr>
<td>animal</td>
</tr>
<tr>
<td>beach</td>
</tr>
<tr>
<td>birch</td>
</tr>
<tr>
<td>cold</td>
</tr>
<tr>
<td>dark_oak</td>
</tr>
<tr>
<td>deep</td>
</tr>
<tr>
<td>desert</td>
</tr>
<tr>
<td>edge</td>
</tr>
<tr>
<td>extreme_hills</td>
</tr>
<tr>
<td>flower_forest</td>
</tr>
<tr>
<td>forest</td>
</tr>
<tr>
<td>frozen</td>
</tr>
<tr>
<td>hills</td>
</tr>
<tr>
<td>ice</td>
</tr>
<tr>
<td>ice_plains</td>
</tr>
<tr>
<td>jungle</td>
</tr>
<tr>
<td>lakes</td>
</tr>
<tr>
<td>lukewarm</td>
</tr>
<tr>
<td>mega</td>
</tr>
<tr>
<td>mesa</td>
</tr>
<tr>
<td>monster</td>
</tr>
<tr>
<td>mooshroom_island</td>
</tr>
<tr>
<td>mountain</td>
</tr>
<tr>
<td>mutated</td>
</tr>
<tr>
<td>nether</td>
</tr>
<tr>
<td>ocean</td>
</tr>
<tr>
<td>plains</td>
</tr>
<tr>
<td>plateau</td>
</tr>
<tr>
<td>river</td>
</tr>
<tr>
<td>roofed</td>
</tr>
<tr>
<td>savanna</td>
</tr>
<tr>
<td>shore</td>
</tr>
<tr>
<td>stone</td>
</tr>
<tr>
<td>swamp</td>
</tr>
<tr>
<td>taiga</td>
</tr>
<tr>
<td>the_end</td>
</tr>
<tr>
<td>warm</td>
</tr>
</table>
<br>

<h2><p id="Conditions">Conditions</p></h2>

<p>Conditions contain different components that players can use to customize natural biome spawning.</br></p>

<h3><p id="Components">Components</p></h3>



<table>
<tr> <th>Name</th> <th>Description</th> </tr>
<tr>
<td>minecraft:biome_filter</td>
<td>This component allows the players to specify which biomes the mob spawns in. Check below to see which Biome Tags exist, and what each biome is tagged as.</br></td>
</tr>
<tr>
<td>minecraft:brightness_filter</td>
<td>This component allows players to set the light level range that causes the mob to spawn.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>adjust_for_weather</td>
<td>Boolean</td>
<td>false</td>
<td>This determines if weather can affect the light level conditions that cause the mob to spawn (e.g. Allowing hostile mobs to spawn during the day when it rains.)</br></td>
</tr>
<tr>
<td>max</td>
<td>Decimal</td>
<td>15.0</td>
<td>This is the maximum light level value that allows the mob to spawn</br></td>
</tr>
<tr>
<td>min</td>
<td>Decimal</td>
<td>0.0</td>
<td>This is the minimum light level value that allows the mob to spawn</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>minecraft:density_limit</td>
<td>This component allows players to determine the density cap limits for the specified mob type.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>surface</td>
<td>Integer</td>
<td></td>
<td>This is the maximum number of mobs of this type spawnable on the surface</br></td>
</tr>
<tr>
<td>underground</td>
<td>Integer</td>
<td></td>
<td>This is the maximum number of mobs of this type spawnable underground</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>minecraft:difficulty_filter</td>
<td>This component allows players determine what mobs spawn when certain difficulty levels are set.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>max</td>
<td>String</td>
<td></td>
<td>This is the maximum difficulty level that a mob spawns</br></td>
</tr>
<tr>
<td>min</td>
<td>String</td>
<td></td>
<td>This is the minimum difficulty level that a mob spawns</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>minecraft:herd</td>
<td>This component allows players to determine the herd size of animals.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>This is an event that can be triggered from spawning</br></td>
</tr>
<tr>
<td>event_skip_count</td>
<td>Decimal</td>
<td></td>
<td>This is the number of mobs spawned before the specified event is triggered</br></td>
</tr>
<tr>
<td>max_size</td>
<td>Decimal</td>
<td></td>
<td>This is the maximum number of mobs that spawn in a herd</br></td>
</tr>
<tr>
<td>min_size</td>
<td>Decimal</td>
<td></td>
<td>This is the minimum number of mobs that spawn in a herd</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>minecraft:spawns_on_surface</td>
<td>This component allows the mob to spawn on the ground. Adding the component causes it to be true, removing it causes the mob to stop spawning on the surface.</br></td>
</tr>
<tr>
<td>minecraft:spawns_underwater</td>
<td>This component allows the mob to spawn underwater. Adding the component causes it to be true, removing it causes the mob to stop spawning underwater.</br></td>
</tr>
<tr>
<td>minecraft:weight</td>
<td>This component allows players to give a priority to how often that mob should spawn. Mobs with lower weight values have a higher chance to spawn than mobs with higher weight values.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>default</td>
<td>Decimal</td>
<td>0.0</td>
<td>This is the priority of the mob spawning</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<br><br>

<h2><p id="Getting Started">Getting Started</p></h2>

<p>New Spawn Rules are contained within a Behavior Pack. To begin, create a new folder named "spawn_rules" in the root of the Behavior Pack that you want to add the new biome spawn rules in. In the spawn_rules folder, create a JSON file and give it a name. The JSON file needs a format, description and conditions.Spawn rules contain description and conditionsAll Spawn Rules JSON need to have an ID (located under the description section). Similar to other identifiers, it follows the convention "namespace:name". The minecraft namespace is reserved for the vanilla Minecraft rules.When changing an existing mob use the ID that appears in the entity JSON for that entity. When creating your own mob, make sure the mobs have the same ID in all the entity's JSON files.</br></br>Spawn Rules also needs to define the pool that is used for population control.Each pool has their own spawn limit, By setting an entity to a pool it will spawn as long as that pool hasn't reached the spawn limit.</br></br>There are 3 pools that entities can be assigned to :</br>-animal</br>-water_animal</br>-monster</br><br></p>

<h2><p id="Tagged Biomes">Tagged Biomes</p></h2>



<table>
<tr> <th>Biome</th> <th>Tags</th> </tr>
<tr>
<td>Beach</td>
<td>monster, beach, warm</br></td>
</tr>
<tr>
<td>Birch Forest</td>
<td>animal, monster, birch, forest</br></td>
</tr>
<tr>
<td>Birch Forest Hills</td>
<td>animal, monster, birch, forest, hills</br></td>
</tr>
<tr>
<td>Birch Forest Hills M</td>
<td>animal, monster, forest, birch, mutated, hills</br></td>
</tr>
<tr>
<td>Birch Forest M</td>
<td>animal, monster, forest, birch, mutated</br></td>
</tr>
<tr>
<td>Cold Ocean</td>
<td>ocean, cold, monster</br></td>
</tr>
<tr>
<td>Cold Taiga M</td>
<td>animal, monster, taiga, cold, mutated</br></td>
</tr>
<tr>
<td>Dark Forest</td>
<td>animal, monster, forest, roofed</br></td>
</tr>
<tr>
<td>Dark Forest M</td>
<td>animal, monster, roofed, forest, mutated</br></td>
</tr>
<tr>
<td>Deep Cold Ocean</td>
<td>ocean, cold, monster, deep</br></td>
</tr>
<tr>
<td>Deep Frozen Ocean</td>
<td>ocean, frozen, monster, deep</br></td>
</tr>
<tr>
<td>Deep Lukewarm Ocean</td>
<td>ocean, lukewarm, monster, deep</br></td>
</tr>
<tr>
<td>Deep Ocean</td>
<td>ocean, monster, deep</br></td>
</tr>
<tr>
<td>Deep Warm Ocean</td>
<td>ocean, warm, monster, deep</br></td>
</tr>
<tr>
<td>Desert</td>
<td>monster, desert</br></td>
</tr>
<tr>
<td>Desert Hills</td>
<td>monster, desert, hills</br></td>
</tr>
<tr>
<td>Desert M</td>
<td>monster, desert, mutated</br></td>
</tr>
<tr>
<td>Forest</td>
<td>animal, monster, forest</br></td>
</tr>
<tr>
<td>Forest Hills</td>
<td>animal, monster, hills</br></td>
</tr>
<tr>
<td>Forest M</td>
<td>monster, flower_forest, forest, mutated</br></td>
</tr>
<tr>
<td>Frozen Ocean</td>
<td>ocean, frozen, monster</br></td>
</tr>
<tr>
<td>Frozen River</td>
<td>river, frozen</br></td>
</tr>
<tr>
<td>Giant Tree Taiga</td>
<td>animal, monster, taiga, mega</br></td>
</tr>
<tr>
<td>Giant Tree Taiga Hills</td>
<td>animal, monster, taiga, mega, hills</br></td>
</tr>
<tr>
<td>Giant Tree Taiga Hills M</td>
<td>animal, monster, taiga, mega, hills, mutated</br></td>
</tr>
<tr>
<td>Giant Trees Taiga M</td>
<td>animal, monster, mutated, mega</br></td>
</tr>
<tr>
<td>Jungle</td>
<td>animal, monster, jungle</br></td>
</tr>
<tr>
<td>Jungle Edge</td>
<td>animal, monster, jungle, edge</br></td>
</tr>
<tr>
<td>Jungle Edge M</td>
<td>animal, monster, jungle, edge, mutated</br></td>
</tr>
<tr>
<td>Jungle Hills</td>
<td>animal, monster, jungle, hills</br></td>
</tr>
<tr>
<td>Jungle M</td>
<td>animal, monster, jungle, mutated</br></td>
</tr>
<tr>
<td>Lukewarm Ocean</td>
<td>ocean, lukewarm, monster</br></td>
</tr>
<tr>
<td>Mesa</td>
<td>monster</br></td>
</tr>
<tr>
<td>Mesa M</td>
<td>animal, monster, mesa, mutated</br></td>
</tr>
<tr>
<td>Mesa Plateau</td>
<td>monster, mesa</br></td>
</tr>
<tr>
<td>Mesa Plateau M</td>
<td>monster, mesa, plateau, mutated</br></td>
</tr>
<tr>
<td>Mesa Plateau Stone</td>
<td>monster, plateau</br></td>
</tr>
<tr>
<td>Mesa Plateau Stone M</td>
<td>monster, mesa, plateau, mutated, stone</br></td>
</tr>
<tr>
<td>Mountain</td>
<td>animal, monster, extreme_hills</br></td>
</tr>
<tr>
<td>Mountain + M</td>
<td>animal, monster, extreme_hills, mutated, forest</br></td>
</tr>
<tr>
<td>Mountain Edge</td>
<td>animal, monster, extreme_hills, edge, mountain</br></td>
</tr>
<tr>
<td>Mountain M</td>
<td>animal, monster, extreme_hills, mutated</br></td>
</tr>
<tr>
<td>Mushroom Fields</td>
<td>mooshroom_island</br></td>
</tr>
<tr>
<td>Mushroom Fields Shore</td>
<td>mooshroom_island, shore</br></td>
</tr>
<tr>
<td>Nether</td>
<td>nether</br></td>
</tr>
<tr>
<td>Ocean</td>
<td>ocean, monster</br></td>
</tr>
<tr>
<td>Plains</td>
<td>animal, monster, plains</br></td>
</tr>
<tr>
<td>Plains M</td>
<td>animal, monster, plains, mutated</br></td>
</tr>
<tr>
<td>River</td>
<td>river</br></td>
</tr>
<tr>
<td>Savanna</td>
<td>animal, monster, savanna</br></td>
</tr>
<tr>
<td>Savanna M</td>
<td>animal, monster, savanna, mutated</br></td>
</tr>
<tr>
<td>Savanna Plateau</td>
<td>animal, monster, savanna</br></td>
</tr>
<tr>
<td>Savanna Plateau M</td>
<td>animal, monster, savanna, plateau, mutated</br></td>
</tr>
<tr>
<td>Snowy Beach</td>
<td>monster, beach, cold</br></td>
</tr>
<tr>
<td>Snowy Mountains</td>
<td>frozen, ice, mountain</br></td>
</tr>
<tr>
<td>Snowy Taiga</td>
<td>animal, monster, taiga, cold</br></td>
</tr>
<tr>
<td>Snowy Taiga Hills</td>
<td>animal, monster, taiga, cold, hills</br></td>
</tr>
<tr>
<td>Snowy Tundra</td>
<td>frozen, ice_plain, ice</br></td>
</tr>
<tr>
<td>Snowy Tundra M</td>
<td>monster, frozen, ice_plains, mutated</br></td>
</tr>
<tr>
<td>Stone Shore</td>
<td>monster, beach, stone</br></td>
</tr>
<tr>
<td>Swamp</td>
<td>animal, monster, swamp</br></td>
</tr>
<tr>
<td>Swamp M</td>
<td>animal, monster, swamp, mutated</br></td>
</tr>
<tr>
<td>Taiga</td>
<td>animal, monster, taiga</br></td>
</tr>
<tr>
<td>Taiga Hills</td>
<td>animal, monster, taiga, hills</br></td>
</tr>
<tr>
<td>Taiga M</td>
<td>animal, monster, taiga, mutated</br></td>
</tr>
<tr>
<td>The End</td>
<td>the_end</br></td>
</tr>
<tr>
<td>Warm Ocean</td>
<td>ocean, warm, monster</br></td>
</tr>
<tr>
<td>Wooded Mountain</td>
<td>animal, monster, extreme_hills, forest, mountain</br></td>
</tr>
</table><p>
<br>

<br><br>


Example Spawn Rules for the zombie<br / ></p>

```json
"format_version": "1.8.0",
  "minecraft:spawn_rules": {
    "description": {
      "identifier": "minecraft:zombie",
      "population_control": "monster"
    },
    "conditions": [
      {
        "minecraft:spawns_on_surface": {},
        "minecraft:brightness_filter": {
          "min": 0,
          "max": 7,
          "adjust_for_weather": true
        },
        "minecraft:difficulty_filter": {
          "min": "easy",
          "max": "hard"
        },
        "minecraft:weight": {
          "default": 100
        },
        "minecraft:herd": {
          "min_size": 2,
          "max_size": 4
        },
        "minecraft:permute_type": [
          {
            "weight": 95
          },
          {
            "weight": 5,
            "entity_type": "minecraft:zombie_villager"
          }
        ],
        "minecraft:biome_filter": {
          "test": "has_biome_tag", "operator": "==", "value": "monster"
        }
      }
    ]
  }
```

 </br>
<br><br>

<h1><p id="Filters">Filters</p></h1>

<p>Filters allow data objects to specify test criteria which allows their use.</br></br>For example, a model that includes a filter will only be used when the filter criteria is true.</br></br></br></br>A typical filter consists of four parameters:</br></br> name: the name of the test to apply.</br></br> domain: the domain the test should be performed in. An armor slot, for example. This parameter is only used by a few tests.</br></br> operator: the comparison to apply with the value, such as 'equal' or 'greater'.</br></br> value: the value being compared with the test.</br></br></br></br>A typical filter looks like the following:</br></br> { "test" : "moon_intensity", "subject" : "self", "operator" : "greater", "value" : "0.5" } </br></br>Which results in the calling entity (self) calculating the moon_intensity at its location and returning true if the result is greater than 0.5.</br></br></br></br>Tests can be combined into groups using the collections 'all_of', 'any_of', or 'none_of'.</br></br> All tests in an 'all_of' group must pass in order for the group to pass.</br></br> One or more tests in an 'any_of' group must pass in order for the group to pass.</br></br> All tests in a 'none_of' group must fail in order for the group to pass.</br></br></p><h1><p id="actor_has_item_with_enchantment_in_slot">actor_has_item_with_enchantment_in_slot</p></h1>

<p>Tests that an actor has an item equipped with a given enchantment.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) A string value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "actor_has_item_with_enchantment_in_slot", "subject": "self", "domain": "any", "operator": "equals", "value": "" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "actor_has_item_with_enchantment_in_slot", "value": "" }
```

 </br>
<br>

<h1><p id="actor_health">actor_health</p></h1>

<p>Tests the health of the subject.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "actor_health", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "actor_health", "value": "0" }
```

 </br>
<br>

<h1><p id="all_slots_empty">all_slots_empty</p></h1>

<p>Returns true when the designated equipment location for the subject entity is completely empty.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "all_slots_empty", "subject": "self", "operator": "equals", "value": "any" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "all_slots_empty" }
```

 </br>
<br>

<h1><p id="any_slot_empty">any_slot_empty</p></h1>

<p>Returns true when the designated equipment location for the subject entity has any empty slot.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "any_slot_empty", "subject": "self", "operator": "equals", "value": "any" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "any_slot_empty" }
```

 </br>
<br>

<h1><p id="bool_property">bool_property</p></h1>

<p>Returns true when the bool actor property matches the value provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td></td>
<td>(Required) The property name to look for</br></td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "bool_property", "subject": "self", "domain": "minecraft:can_climb", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "bool_property", "domain": "minecraft:can_climb" }
```

 </br>
<br>

<h1><p id="clock_time">clock_time</p></h1>

<p>Compares the current time with a float value in the range (0.0, 1.0).0.0= Noon0.25= Sunset0.5= Midnight0.75= Sunrise</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "clock_time", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "clock_time", "value": "0.00" }
```

 </br>
<br>

<h1><p id="distance_to_nearest_player">distance_to_nearest_player</p></h1>

<p>Compares the distance to the nearest Player with a float value.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "distance_to_nearest_player", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "distance_to_nearest_player", "value": "0.00" }
```

 </br>
<br>

<h1><p id="enum_property">enum_property</p></h1>

<p>Returns true when the enum actor property matches the value provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td></td>
<td>(Required) The property name to look for</br></td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) A string value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "enum_property", "subject": "self", "domain": "minecraft:can_climb", "operator": "equals", "value": "" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "enum_property", "domain": "minecraft:can_climb", "value": "" }
```

 </br>
<br>

<h1><p id="float_property">float_property</p></h1>

<p>Returns true when the float actor property matches the value provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td></td>
<td>(Required) The property name to look for</br></td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "float_property", "subject": "self", "domain": "minecraft:can_climb", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "float_property", "domain": "minecraft:can_climb", "value": "0.00" }
```

 </br>
<br>

<h1><p id="has_ability">has_ability</p></h1>

<p>Returns true when the subject entity has the named ability.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Ability type to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>flySpeed</td>
<td></td>
</tr>
<tr>
<td>flying</td>
<td></td>
</tr>
<tr>
<td>instabuild</td>
<td></td>
</tr>
<tr>
<td>invulnerable</td>
<td></td>
</tr>
<tr>
<td>lightning</td>
<td></td>
</tr>
<tr>
<td>mayfly</td>
<td></td>
</tr>
<tr>
<td>mute</td>
<td></td>
</tr>
<tr>
<td>noclip</td>
<td></td>
</tr>
<tr>
<td>verticalFlySpeed</td>
<td></td>
</tr>
<tr>
<td>walkSpeed</td>
<td></td>
</tr>
<tr>
<td>worldbuilder</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_ability", "subject": "self", "operator": "equals", "value": "instabuild" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_ability", "value": "instabuild" }
```

 </br>
<br>

<h1><p id="has_biome_tag">has_biome_tag</p></h1>

<p>Tests whether the biome the subject is in has the specified tag.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The tag to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_biome_tag", "subject": "self", "operator": "equals", "value": " " }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_biome_tag", "value": " " }
```

 </br>
<br>

<h1><p id="has_component">has_component</p></h1>

<p>Returns true when the subject entity contains the named component.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The component name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_component", "subject": "self", "operator": "equals", "value": "minecraft:explode" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_component", "value": "minecraft:explode" }
```

 </br>
<br>

<h1><p id="has_container_open">has_container_open</p></h1>

<p>Returns true when the subject Player entity has opened a container.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_container_open", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_container_open" }
```

 </br>
<br>

<h1><p id="has_damage">has_damage</p></h1>

<p>Returns true when the subject entity receives the named damage type.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Damage type to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>anvil</td>
<td></td>
</tr>
<tr>
<td>attack</td>
<td></td>
</tr>
<tr>
<td>block_explosion</td>
<td></td>
</tr>
<tr>
<td>contact</td>
<td></td>
</tr>
<tr>
<td>drowning</td>
<td></td>
</tr>
<tr>
<td>entity_explosion</td>
<td></td>
</tr>
<tr>
<td>fall</td>
<td></td>
</tr>
<tr>
<td>falling_block</td>
<td></td>
</tr>
<tr>
<td>fatal</td>
<td>Any damage which kills the subject</br></td>
</tr>
<tr>
<td>fire</td>
<td></td>
</tr>
<tr>
<td>fire_tick</td>
<td></td>
</tr>
<tr>
<td>fly_into_wall</td>
<td></td>
</tr>
<tr>
<td>lava</td>
<td></td>
</tr>
<tr>
<td>magic</td>
<td></td>
</tr>
<tr>
<td>none</td>
<td></td>
</tr>
<tr>
<td>override</td>
<td></td>
</tr>
<tr>
<td>piston</td>
<td></td>
</tr>
<tr>
<td>projectile</td>
<td></td>
</tr>
<tr>
<td>self_destruct</td>
<td></td>
</tr>
<tr>
<td>sonic_boom</td>
<td></td>
</tr>
<tr>
<td>stalactite</td>
<td></td>
</tr>
<tr>
<td>stalagmite</td>
<td></td>
</tr>
<tr>
<td>starve</td>
<td></td>
</tr>
<tr>
<td>suffocation</td>
<td></td>
</tr>
<tr>
<td>thorns</td>
<td></td>
</tr>
<tr>
<td>void</td>
<td></td>
</tr>
<tr>
<td>wither</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_damage", "subject": "self", "operator": "equals", "value": "fatal" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_damage", "value": "fatal" }
```

 </br>
<br>

<h1><p id="has_damaged_equipment">has_damaged_equipment</p></h1>

<p>Tests for the presence of a damaged named item in the designated slot of the subject entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The item name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_damaged_equipment", "subject": "self", "domain": "any", "operator": "equals", "value": "dirt" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_damaged_equipment", "value": "dirt" }
```

 </br>
<br>

<h1><p id="has_equipment">has_equipment</p></h1>

<p>Tests for the presence of a named item in the designated slot of the subject entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The item name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_equipment", "subject": "self", "domain": "any", "operator": "equals", "value": "dirt" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_equipment", "value": "dirt" }
```

 </br>
<br>

<h1><p id="has_equipment_tag">has_equipment_tag</p></h1>

<p>Tests for the presence of an item with the named tag in the designated slot of the subject entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The item name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_equipment_tag", "subject": "self", "domain": "any", "operator": "equals", "value": "dirt" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_equipment_tag", "value": "dirt" }
```

 </br>
<br>

<h1><p id="has_item_with_component">has_item_with_component</p></h1>

<p>Returns true when the subject entity is holding a item with the specified component.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The component name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_item_with_component", "subject": "self", "operator": "equals", "value": "minecraft:explode" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_item_with_component", "value": "minecraft:explode" }
```

 </br>
<br>

<h1><p id="has_mob_effect">has_mob_effect</p></h1>

<p>Tests whether the Subject has the specified mob effect.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Optional) A string value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_mob_effect", "subject": "self", "operator": "equals", "value": "" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_mob_effect" }
```

 </br>
<br>

<h1><p id="has_nametag">has_nametag</p></h1>

<p>Tests if the subject has been given a custom name.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_nametag", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_nametag" }
```

 </br>
<br>

<h1><p id="has_property">has_property</p></h1>

<p>Tests for the presence of a property of the subject entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The property name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_property", "subject": "self", "operator": "equals", "value": "minecraft:can_climb" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_property", "value": "minecraft:can_climb" }
```

 </br>
<br>

<h1><p id="has_ranged_weapon">has_ranged_weapon</p></h1>

<p>Returns true when the subject entity is holding a ranged weapon like a bow or crossbow.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_ranged_weapon", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_ranged_weapon" }
```

 </br>
<br>

<h1><p id="has_same_equipment_in_slot_as">has_same_equipment_in_slot_as</p></h1>

<p>Returns whether the subject entity has the same item equipped in the specified slot as calling entity. Only supports specified slots: "main_hand", "head", "torso", "leg", "feet", and "body".</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td>any</td>
<td>(Optional) The equipment location to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>any</td>
<td></td>
</tr>
<tr>
<td>armor</td>
<td></td>
</tr>
<tr>
<td>body</td>
<td></td>
</tr>
<tr>
<td>feet</td>
<td></td>
</tr>
<tr>
<td>hand</td>
<td></td>
</tr>
<tr>
<td>head</td>
<td></td>
</tr>
<tr>
<td>interaction_hand</td>
<td></td>
</tr>
<tr>
<td>inventory</td>
<td></td>
</tr>
<tr>
<td>leg</td>
<td></td>
</tr>
<tr>
<td>main_hand</td>
<td></td>
</tr>
<tr>
<td>torso</td>
<td></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td></td>
<td>(Required) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_same_equipment_in_slot_as", "subject": "self", "domain": "any", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_same_equipment_in_slot_as", "value": "true" }
```

 </br>
<br>

<h1><p id="has_silk_touch">has_silk_touch</p></h1>

<p>Tests if the subject is holding an item with silk touch.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_silk_touch", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_silk_touch" }
```

 </br>
<br>

<h1><p id="has_tag">has_tag</p></h1>

<p>Returns true if the subject entity has the tag provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Optional) A string value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_tag", "subject": "self", "operator": "equals", "value": "" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_tag" }
```

 </br>
<br>

<h1><p id="has_target">has_target</p></h1>

<p>Returns true if the subject entity has a valid target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_target", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_target" }
```

 </br>
<br>

<h1><p id="has_trade_supply">has_trade_supply</p></h1>

<p>Tests whether the target has any trade supply left. Will return false if the target cannot be traded with.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "has_trade_supply", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "has_trade_supply" }
```

 </br>
<br>

<h1><p id="home_distance">home_distance</p></h1>

<p>Tests the distance between the subject and its home. Returns false if the subject has no home or if their home is in a different dimension.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "home_distance", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "home_distance", "value": "0.00" }
```

 </br>
<br>

<h1><p id="hourly_clock_time">hourly_clock_time</p></h1>

<p>Compares the current 24 hour time with an int value in the range[0, 24000]</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "hourly_clock_time", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "hourly_clock_time", "value": "0" }
```

 </br>
<br>

<h1><p id="in_block">in_block</p></h1>

<p>Returns true when the subject entity is inside a specified Block type.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Optional) A string value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_block", "subject": "self", "operator": "equals", "value": "" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_block" }
```

 </br>
<br>

<h1><p id="in_caravan">in_caravan</p></h1>

<p>Returns true if the subject entity is in a caravan.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_caravan", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_caravan" }
```

 </br>
<br>

<h1><p id="in_clouds">in_clouds</p></h1>

<p>Returns true when the subject entity is in the clouds.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_clouds", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_clouds" }
```

 </br>
<br>

<h1><p id="in_contact_with_water">in_contact_with_water</p></h1>

<p>Returns true when the subject entity in contact with any water: water, rain, splash water bottle.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_contact_with_water", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_contact_with_water" }
```

 </br>
<br>

<h1><p id="in_lava">in_lava</p></h1>

<p>Returns true when the subject entity is in lava.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_lava", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_lava" }
```

 </br>
<br>

<h1><p id="in_nether">in_nether</p></h1>

<p>Returns true when the subject entity is in Nether.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_nether", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_nether" }
```

 </br>
<br>

<h1><p id="in_overworld">in_overworld</p></h1>

<p>Returns true when the subject entity is in Overworld.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_overworld", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_overworld" }
```

 </br>
<br>

<h1><p id="in_water">in_water</p></h1>

<p>Returns true when the subject entity is in water.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_water", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_water" }
```

 </br>
<br>

<h1><p id="in_water_or_rain">in_water_or_rain</p></h1>

<p>Returns true when the subject entity is in water or rain.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "in_water_or_rain", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "in_water_or_rain" }
```

 </br>
<br>

<h1><p id="inactivity_timer">inactivity_timer</p></h1>

<p>Tests if the specified duration in seconds of inactivity for despawning has been reached.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "inactivity_timer", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "inactivity_timer", "value": "0" }
```

 </br>
<br>

<h1><p id="int_property">int_property</p></h1>

<p>Returns true when the int actor property matches the value provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td></td>
<td>(Required) The property name to look for</br></td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "int_property", "subject": "self", "domain": "minecraft:can_climb", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "int_property", "domain": "minecraft:can_climb", "value": "0" }
```

 </br>
<br>

<h1><p id="is_altitude">is_altitude</p></h1>

<p>Tests the current altitude against a provided value. 0= bedrock elevation.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) The altitude value to compare with</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_altitude", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_altitude", "value": "0" }
```

 </br>
<br>

<h1><p id="is_avoiding_mobs">is_avoiding_mobs</p></h1>

<p>Returns true if the subject entity is fleeing from other mobs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_avoiding_mobs", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_avoiding_mobs" }
```

 </br>
<br>

<h1><p id="is_baby">is_baby</p></h1>

<p>Returns true when the subject entity is a baby.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_baby", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_baby" }
```

 </br>
<br>

<h1><p id="is_biome">is_biome</p></h1>

<p>Tests whether the Subject is currently in the named biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Biome type to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>beach</td>
<td></td>
</tr>
<tr>
<td>desert</td>
<td></td>
</tr>
<tr>
<td>extreme_hills</td>
<td></td>
</tr>
<tr>
<td>flat</td>
<td></td>
</tr>
<tr>
<td>forest</td>
<td></td>
</tr>
<tr>
<td>ice</td>
<td></td>
</tr>
<tr>
<td>jungle</td>
<td></td>
</tr>
<tr>
<td>mesa</td>
<td></td>
</tr>
<tr>
<td>mushroom_island</td>
<td></td>
</tr>
<tr>
<td>ocean</td>
<td></td>
</tr>
<tr>
<td>plain</td>
<td></td>
</tr>
<tr>
<td>river</td>
<td></td>
</tr>
<tr>
<td>savanna</td>
<td></td>
</tr>
<tr>
<td>stone_beach</td>
<td></td>
</tr>
<tr>
<td>swamp</td>
<td></td>
</tr>
<tr>
<td>taiga</td>
<td></td>
</tr>
<tr>
<td>the_end</td>
<td></td>
</tr>
<tr>
<td>the_nether</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_biome", "subject": "self", "operator": "equals", "value": "beach" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_biome", "value": "beach" }
```

 </br>
<br>

<h1><p id="is_block">is_block</p></h1>

<p>Returns true when the block has the given name.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_block", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_block", "value": "player" }
```

 </br>
<br>

<h1><p id="is_bound_to_creaking_heart">is_bound_to_creaking_heart</p></h1>

<p>Tests that the Creaking Heart that spawned the subject Creaking still exists.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_bound_to_creaking_heart", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_bound_to_creaking_heart" }
```

 </br>
<br>

<h1><p id="is_brightness">is_brightness</p></h1>

<p>Tests the current brightness against a provided value in the range (0.0f, 1.0f).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) The brightness value to compare with.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_brightness", "subject": "self", "operator": "equals", "value": "0.50" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_brightness", "value": "0.50" }
```

 </br>
<br>

<h1><p id="is_climbing">is_climbing</p></h1>

<p>Returns true if the subject entity is climbing.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_climbing", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_climbing" }
```

 </br>
<br>

<h1><p id="is_color">is_color</p></h1>

<p>Returns true if the subject entity is the named color.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Palette Color to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>black</td>
<td></td>
</tr>
<tr>
<td>blue</td>
<td></td>
</tr>
<tr>
<td>brown</td>
<td></td>
</tr>
<tr>
<td>cyan</td>
<td></td>
</tr>
<tr>
<td>gray</td>
<td></td>
</tr>
<tr>
<td>green</td>
<td></td>
</tr>
<tr>
<td>light_blue</td>
<td></td>
</tr>
<tr>
<td>light_green</td>
<td></td>
</tr>
<tr>
<td>magenta</td>
<td></td>
</tr>
<tr>
<td>orange</td>
<td></td>
</tr>
<tr>
<td>pink</td>
<td></td>
</tr>
<tr>
<td>purple</td>
<td></td>
</tr>
<tr>
<td>red</td>
<td></td>
</tr>
<tr>
<td>silver</td>
<td></td>
</tr>
<tr>
<td>white</td>
<td></td>
</tr>
<tr>
<td>yellow</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_color", "subject": "self", "operator": "equals", "value": "white" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_color", "value": "white" }
```

 </br>
<br>

<h1><p id="is_controlling_passenger_family">is_controlling_passenger_family</p></h1>

<p>Returns true when the subject entity's controlling passenger is a member of the named family.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_controlling_passenger_family", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_controlling_passenger_family", "value": "player" }
```

 </br>
<br>

<h1><p id="is_daytime">is_daytime</p></h1>

<p>Returns true during the daylight hours.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_daytime", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_daytime" }
```

 </br>
<br>

<h1><p id="is_difficulty">is_difficulty</p></h1>

<p>Tests the current difficulty level of the game.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The game's difficulty level to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>easy</td>
<td></td>
</tr>
<tr>
<td>hard</td>
<td></td>
</tr>
<tr>
<td>normal</td>
<td></td>
</tr>
<tr>
<td>peaceful</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_difficulty", "subject": "self", "operator": "equals", "value": "normal" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_difficulty", "value": "normal" }
```

 </br>
<br>

<h1><p id="is_family">is_family</p></h1>

<p>Returns true when the subject entity is a member of the named family.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_family", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_family", "value": "player" }
```

 </br>
<br>

<h1><p id="is_game_rule">is_game_rule</p></h1>

<p>Tests whether a named game rule is active.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>domain</td>
<td>String</td>
<td></td>
<td>(Required) The Game Rule to test.</br></td>
</tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_game_rule", "subject": "self", "domain": "domobspawning", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_game_rule", "domain": "domobspawning" }
```

 </br>
<br>

<h1><p id="is_humid">is_humid</p></h1>

<p>Tests whether the Subject is in an area with humidity</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_humid", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_humid" }
```

 </br>
<br>

<h1><p id="is_immobile">is_immobile</p></h1>

<p>Returns true if the subject entity is immobile. An entity is immobile if it lacks AI goals, has just changed dimensions or if it is a mob and has no health.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_immobile", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_immobile" }
```

 </br>
<br>

<h1><p id="is_in_same_vehicle">is_in_same_vehicle</p></h1>

<p>Returns whether the subject entity is in the same vehicle as the calling entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td></td>
<td>(Required) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_in_same_vehicle", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_in_same_vehicle", "value": "true" }
```

 </br>
<br>

<h1><p id="is_in_village">is_in_village</p></h1>

<p>Tests whether the Subject is inside the bounds of a village.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_in_village", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_in_village" }
```

 </br>
<br>

<h1><p id="is_leashed">is_leashed</p></h1>

<p>Returns true if the subject entity is leashed.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_leashed", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_leashed" }
```

 </br>
<br>

<h1><p id="is_leashed_to">is_leashed_to</p></h1>

<p>Returns true if the subject entity leashed to the calling entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_leashed_to", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_leashed_to" }
```

 </br>
<br>

<h1><p id="is_mark_variant">is_mark_variant</p></h1>

<p>Returns true if the subject entity is the mark variant number provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_mark_variant", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_mark_variant", "value": "0" }
```

 </br>
<br>

<h1><p id="is_missing_health">is_missing_health</p></h1>

<p>Tests if the subject is not at full health.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_missing_health", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_missing_health" }
```

 </br>
<br>

<h1><p id="is_moving">is_moving</p></h1>

<p>Returns true if the subject entity is moving.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_moving", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_moving" }
```

 </br>
<br>

<h1><p id="is_navigating">is_navigating</p></h1>

<p>Tests if the subject is currently pathfinding. Requires a "minecraft:navigation" component.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_navigating", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_navigating" }
```

 </br>
<br>

<h1><p id="is_owner">is_owner</p></h1>

<p>Returns true if the subject entity is the owner of the calling entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_owner", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_owner" }
```

 </br>
<br>

<h1><p id="is_panicking">is_panicking</p></h1>

<p>Tests if the subject is panicking.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_panicking", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_panicking" }
```

 </br>
<br>

<h1><p id="is_persistent">is_persistent</p></h1>

<p>Tests if the subject's persistence matches the bool value passed in.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_persistent", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_persistent" }
```

 </br>
<br>

<h1><p id="is_raider">is_raider</p></h1>

<p>Tests if the subject is a raider.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_raider", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_raider" }
```

 </br>
<br>

<h1><p id="is_riding">is_riding</p></h1>

<p>Returns true if the subject entity is riding on another entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_riding", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_riding" }
```

 </br>
<br>

<h1><p id="is_riding_self">is_riding_self</p></h1>

<p>Returns true if the subject entity is riding the calling entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_riding_self", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_riding_self" }
```

 </br>
<br>

<h1><p id="is_sitting">is_sitting</p></h1>

<p>Tests if the subject is sitting.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_sitting", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_sitting" }
```

 </br>
<br>

<h1><p id="is_skin_id">is_skin_id</p></h1>

<p>Returns true if the subject entity is the skin id number provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_skin_id", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_skin_id", "value": "0" }
```

 </br>
<br>

<h1><p id="is_sleeping">is_sleeping</p></h1>

<p>Tests whether the Subject is sleeping.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_sleeping", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_sleeping" }
```

 </br>
<br>

<h1><p id="is_sneak_held">is_sneak_held</p></h1>

<p>Returns true if the subject entity has the sneak input held.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_sneak_held", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_sneak_held" }
```

 </br>
<br>

<h1><p id="is_sneaking">is_sneaking</p></h1>

<p>Returns true if the subject entity is sneaking.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_sneaking", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_sneaking" }
```

 </br>
<br>

<h1><p id="is_snow_covered">is_snow_covered</p></h1>

<p>Tests whether the Subject is in an area with snow cover</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_snow_covered", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_snow_covered" }
```

 </br>
<br>

<h1><p id="is_sprinting">is_sprinting</p></h1>

<p>Tests if the subject is sprinting.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_sprinting", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_sprinting" }
```

 </br>
<br>

<h1><p id="is_tamed">is_tamed</p></h1>

<p>Tests whether the Subject is tamed.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_tamed", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_tamed" }
```

 </br>
<br>

<h1><p id="is_target">is_target</p></h1>

<p>Returns true if the subject entity is the target of the calling entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_target", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_target" }
```

 </br>
<br>

<h1><p id="is_temperature_type">is_temperature_type</p></h1>

<p>Tests whether the current temperature is a given type.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Biome temperature catagory to test</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>cold</td>
<td></td>
</tr>
<tr>
<td>mild</td>
<td></td>
</tr>
<tr>
<td>ocean</td>
<td></td>
</tr>
<tr>
<td>warm</td>
<td></td>
</tr>
</table>
</td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_temperature_type", "subject": "self", "operator": "equals", "value": "cold" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_temperature_type", "value": "cold" }
```

 </br>
<br>

<h1><p id="is_temperature_value">is_temperature_value</p></h1>

<p>Tests the current temperature against a provided value in the range (0.0, 1.0) where 0.0f is the coldest temp and 1.0f is the hottest.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) The Biome temperature value to compare with.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_temperature_value", "subject": "self", "operator": "equals", "value": "0.50" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_temperature_value", "value": "0.50" }
```

 </br>
<br>

<h1><p id="is_underground">is_underground</p></h1>

<p>Returns true when the subject entity is underground. An entity is considered underground if there are non-solid blocks above it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_underground", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_underground" }
```

 </br>
<br>

<h1><p id="is_underwater">is_underwater</p></h1>

<p>Returns true when the subject entity is under water. An entity is considered underwater if it is completely submerged in water blocks.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_underwater", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_underwater" }
```

 </br>
<br>

<h1><p id="is_variant">is_variant</p></h1>

<p>Returns true if the subject entity is the variant number provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_variant", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_variant", "value": "0" }
```

 </br>
<br>

<h1><p id="is_vehicle_family">is_vehicle_family</p></h1>

<p>Returns true when the subject entity's vehicle is a member of the named family.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_vehicle_family", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_vehicle_family", "value": "player" }
```

 </br>
<br>

<h1><p id="is_visible">is_visible</p></h1>

<p>Returns true if the subject entity is visible.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_visible", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_visible" }
```

 </br>
<br>

<h1><p id="is_waterlogged">is_waterlogged</p></h1>

<p>Tests if the subject block is submerged in water.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td></td>
<td>(Required) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_waterlogged", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_waterlogged", "value": "true" }
```

 </br>
<br>

<h1><p id="is_weather">is_weather</p></h1>

<p>DEPRECATED</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "is_weather", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "is_weather", "value": "player" }
```

 </br>
<br>

<h1><p id="light_level">light_level</p></h1>

<p>Tests is the mob is outside of the specified light level range (0, 16).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "light_level", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "light_level", "value": "0" }
```

 </br>
<br>

<h1><p id="moon_intensity">moon_intensity</p></h1>

<p>Compares the current moon intensity with a float value in the range (0.0, 1.0)</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "moon_intensity", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "moon_intensity", "value": "0.00" }
```

 </br>
<br>

<h1><p id="moon_phase">moon_phase</p></h1>

<p>Compares the current moon phase with an integer value in the range (0, 7).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "moon_phase", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "moon_phase", "value": "0" }
```

 </br>
<br>

<h1><p id="on_fire">on_fire</p></h1>

<p>Tests if the subject is on fire.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "on_fire", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "on_fire" }
```

 </br>
<br>

<h1><p id="on_ground">on_ground</p></h1>

<p>Returns true when the subject entity is on ground.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "on_ground", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "on_ground" }
```

 </br>
<br>

<h1><p id="on_hot_block">on_hot_block</p></h1>

<p>Tests if the subject is on a hot block.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "on_hot_block", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "on_hot_block" }
```

 </br>
<br>

<h1><p id="on_ladder">on_ladder</p></h1>

<p>Returns true when the subject entity is on a ladder.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "on_ladder", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "on_ladder" }
```

 </br>
<br>

<h1><p id="owner_distance">owner_distance</p></h1>

<p>Tests the distance between the subject and its owner. Returns false if there is no owner.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "owner_distance", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "owner_distance", "value": "0.00" }
```

 </br>
<br>

<h1><p id="random_chance">random_chance</p></h1>

<p>Returns true if the random chance rolls 0 out of a specified max range.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "random_chance", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "random_chance", "value": "0" }
```

 </br>
<br>

<h1><p id="redstone_strength_at_position">redstone_strength_at_position</p></h1>

<p>Tests the redstone strength at the subject's position.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "redstone_strength_at_position", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "redstone_strength_at_position", "value": "0" }
```

 </br>
<br>

<h1><p id="rider_count">rider_count</p></h1>

<p>Returns the number of riders on this entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td></td>
<td>(Required) An integer value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "rider_count", "subject": "self", "operator": "equals", "value": "0" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "rider_count", "value": "0" }
```

 </br>
<br>

<h1><p id="surface_mob">surface_mob</p></h1>

<p>Tests if the subject is a surface mob.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "surface_mob", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "surface_mob" }
```

 </br>
<br>

<h1><p id="taking_fire_damage">taking_fire_damage</p></h1>

<p>Tests if the subject is taking fire damage. Requires the damage_sensor component</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "taking_fire_damage", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "taking_fire_damage" }
```

 </br>
<br>

<h1><p id="target_distance">target_distance</p></h1>

<p>Tests the distance between the calling entity and its target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "target_distance", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "target_distance", "value": "0.00" }
```

 </br>
<br>

<h1><p id="trusts">trusts</p></h1>

<p>Returns true if the subject is trusted by entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "trusts", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "trusts" }
```

 </br>
<br>

<h1><p id="was_last_hurt_by">was_last_hurt_by</p></h1>

<p>Tests if the subject is the last player who attacked the entity in the last 400 seconds, or the last mob to do so in the last 60 seconds.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Boolean</td>
<td>true</td>
<td>(Optional) true or false.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "was_last_hurt_by", "subject": "self", "operator": "equals", "value": "true" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "was_last_hurt_by" }
```

 </br>
<br>

<h1><p id="weather">weather</p></h1>

<p>Tests the current weather in the dimension against a provided weather value.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "weather", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "weather", "value": "player" }
```

 </br>
<br>

<h1><p id="weather_at_position">weather_at_position</p></h1>

<p>Tests the current weather, at the actor's position, against a provided weather value.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>String</td>
<td></td>
<td>(Required) The Family name to look for</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "weather_at_position", "subject": "self", "operator": "equals", "value": "player" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "weather_at_position", "value": "player" }
```

 </br>
<br>

<h1><p id="y_rotation">y_rotation</p></h1>

<p>Returns the Y rotation of this entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default</th> <th>Description</th> </tr>
<tr>
<td>operator</td>
<td>String</td>
<td>equals</td>
<td>(Optional) The comparison to apply with 'value'.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>!=</td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td><</td>
<td>Test for less-than the value.</br></td>
</tr>
<tr>
<td><=</td>
<td>Test for less-than or equal to the value.</br></td>
</tr>
<tr>
<td><></td>
<td>Test for inequality.</br></td>
</tr>
<tr>
<td>=</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>==</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>></td>
<td>Test for greater-than the value.</br></td>
</tr>
<tr>
<td>>=</td>
<td>Test for greater-than or equal to the value.</br></td>
</tr>
<tr>
<td>equals</td>
<td>Test for equality.</br></td>
</tr>
<tr>
<td>not</td>
<td>Test for inequality.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>subject</td>
<td>String</td>
<td>self</td>
<td>(Optional) The subject of this filter test.</br><table>
<tr> <th>Options</th> <th>Description</th> </tr>
<tr>
<td>block</td>
<td>The block involved with the interaction.</br></td>
</tr>
<tr>
<td>damager</td>
<td>The damaging actor involved with the interaction.</br></td>
</tr>
<tr>
<td>other</td>
<td>The other member of an interaction, not the caller.</br></td>
</tr>
<tr>
<td>parent</td>
<td>The caller's current parent.</br></td>
</tr>
<tr>
<td>player</td>
<td>The player involved with the interaction.</br></td>
</tr>
<tr>
<td>self</td>
<td>The entity or object calling the test</br></td>
</tr>
<tr>
<td>target</td>
<td>The caller's current target.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td></td>
<td>(Required) A floating point value.</br></td>
</tr>
</table>
<h2>Examples</h2>
<p>Full..<br / ></p>

```json
{ "test": "y_rotation", "subject": "self", "operator": "equals", "value": "0.00" }
```

<p> </br>
Short (using Defaults)..<br / ></p>

```json
{ "test": "y_rotation", "value": "0.00" }
```

 </br>
<br>

<h2>Example:</h2>
<p>This filter group will pass only when the moon_intensity is greater than 0.5 AND the caller's target entity is standing in water.<br / ></p>

```json
"all_of" : [

:   { "test" : "moon_intensity", "subject" : "self", "operator" : "greater", "value" : "0.5" }, 

:   { "test" : "in_water", "subject" : "target", "operator" : "equal", "value" : "true" } 

: ]
```

 </br>
<br><br>

<h1><p id="Server Entity Documentation">Server Entity Documentation</p></h1>

<h1><p id="AI Goals">AI Goals</p></h1>



<h2><p id="minecraft:behavior.admire_item">minecraft:behavior.admire_item</p></h2>

<p>Enables the mob to admire items that have been configured as admirable. Must be used in combination with the admire_item component</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>admire_item_sound</td>
<td>String</td>
<td></td>
<td>The sound event to play when admiring the item</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>0</td>
<td>The range of time in seconds to randomly wait before playing the sound again.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.avoid_block (See JSON Schema since 1.21.120)">minecraft:behavior.avoid_block (See JSON Schema since 1.21.120)</p></h2>

<p>Allows this entity to avoid certain blocks.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_block_sound</td>
<td>String</td>
<td></td>
<td>The sound event to play when the mob is avoiding a block.</br></td>
</tr>
<tr>
<td>on_escape</td>
<td>Array</td>
<td></td>
<td>Escape trigger.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>0</td>
<td>Maximum distance to look for a block in y.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>Maximum distance to look for a block in xz.</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>[3, 8]</td>
<td>The range of time in seconds to randomly wait before playing the sound again.</br></td>
</tr>
<tr>
<td>sprint_speed_modifier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Modifier for sprint speed. 1.0 means keep the regular speed, while higher numbers make the sprint speed faster.</br></td>
</tr>
<tr>
<td>target_blocks</td>
<td>Array</td>
<td></td>
<td>List of block types this mob avoids.</br></td>
</tr>
<tr>
<td>target_selection_method</td>
<td>String</td>
<td>nearest</td>
<td>Block search method.</br></td>
</tr>
<tr>
<td>tick_interval</td>
<td>Integer</td>
<td>1</td>
<td>Should start tick interval.</br></td>
</tr>
<tr>
<td>walk_speed_modifier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Modifier for walking speed. 1.0 means keep the regular speed, while higher numbers make the walking speed faster.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.avoid_mob_type (See JSON Schema since 1.21.120)">minecraft:behavior.avoid_mob_type (See JSON Schema since 1.21.120)</p></h2>

<p>Allows the entity to run away from other entities that meet the criteria specified.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_mob_sound</td>
<td>String</td>
<td></td>
<td>The sound event to play when the mob is avoiding another mob.</br></td>
</tr>
<tr>
<td>avoid_target_xz</td>
<td>Integer</td>
<td>16</td>
<td>The next target position the entity chooses to avoid another entity will be chosen within this XZ Distance.</br></td>
</tr>
<tr>
<td>avoid_target_y</td>
<td>Integer</td>
<td>7</td>
<td>The next target position the entity chooses to avoid another entity will be chosen within this Y Distance.</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions another entity must meet to be a valid target to avoid.</br></td>
</tr>
<tr>
<td>ignore_visibility</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not to ignore direct line of sight while this entity is running away from other specified entities.</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>3.0</td>
<td>Maximum distance to look for an avoid target for the entity.</br></td>
</tr>
<tr>
<td>max_flee</td>
<td>Decimal</td>
<td>10.0</td>
<td>How many blocks away from its avoid target the entity must be for it to stop fleeing from the avoid target.</br></td>
</tr>
<tr>
<td>on_escape_event</td>
<td>Trigger</td>
<td></td>
<td>Event that is triggered when escaping from a mob.</br></td>
</tr>
<tr>
<td>probability_per_strength</td>
<td>Decimal</td>
<td>1.0</td>
<td>Percent chance this entity will stop avoiding another entity based on that entity's strength, where 1.0 = 100%.</br></td>
</tr>
<tr>
<td>remove_target</td>
<td>Boolean</td>
<td>false</td>
<td>Determine if we should remove target when fleeing or not.</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>[3, 8]</td>
<td>The range of time in seconds to randomly wait before playing the sound again.</br></td>
</tr>
<tr>
<td>sprint_distance</td>
<td>Decimal</td>
<td>7.0</td>
<td>How many blocks within range of its avoid target the entity must be for it to begin sprinting away from the avoid target.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for sprint speed. 1.0 means keep the regular speed, while higher numbers make the sprint speed faster.</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for walking speed. 1.0 means keep the regular speed, while higher numbers make the walking speed faster.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.barter">minecraft:behavior.barter</p></h2>

<p>Enables the mob to barter for items that have been configured as barter currency. Must be used in combination with the barter component</br><br></p>

<h2><p id="minecraft:behavior.beg">minecraft:behavior.beg</p></h2>

<p>Allows this mob to look at and follow the player that holds food they like.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>items</td>
<td>List</td>
<td></td>
<td>List of items that this mob likes</br></td>
</tr>
<tr>
<td>look_distance</td>
<td>Decimal</td>
<td>8.0</td>
<td>Distance in blocks the mob will beg from</br></td>
</tr>
<tr>
<td>look_time</td>
<td>Range [a, b]</td>
<td>[2, 4]</td>
<td>The range of time in seconds this mob will stare at the player holding a food they like, begging for it</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.break_door">minecraft:behavior.break_door</p></h2>

<p>Allows this mob to break doors.</br><br></p>

<h2><p id="minecraft:behavior.breed">minecraft:behavior.breed</p></h2>

<p>Allows this mob to breed with other mobs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.celebrate (See JSON Schema since 1.26.10)">minecraft:behavior.celebrate (See JSON Schema since 1.26.10)</p></h2>

<p>Allows this entity to celebrate surviving a raid by making celebration sounds and jumping.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>celebration_sound</td>
<td>String</td>
<td></td>
<td>The sound event to trigger during the celebration.</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>30.000000</td>
<td>The duration in seconds that the celebration lasts for.</br></td>
</tr>
<tr>
<td>jump_interval</td>
<td>Range [a, b]</td>
<td>[1, 3.5]</td>
<td>Minimum and maximum time between jumping (positive, in seconds).</br></td>
</tr>
<tr>
<td>on_celebration_end_event</td>
<td>Trigger</td>
<td></td>
<td>The event to trigger when the goal's duration expires.</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>[2, 7]</td>
<td>Minimum and maximum time between sound events (positive, in seconds).</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.celebrate_survive (See JSON Schema since 1.26.10)">minecraft:behavior.celebrate_survive (See JSON Schema since 1.26.10)</p></h2>

<p>Allows this entity to celebrate surviving a raid by shooting fireworks.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>30.000000</td>
<td>The duration in seconds that the celebration lasts for.</br></td>
</tr>
<tr>
<td>fireworks_interval</td>
<td>Range [a, b]</td>
<td>[10, 20]</td>
<td>Minimum and maximum time between firework (positive, in seconds).</br></td>
</tr>
<tr>
<td>on_celebration_end_event</td>
<td>Trigger</td>
<td></td>
<td>The event to trigger when the goal's duration expires.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.charge_attack (See JSON Schema since 1.21.100)">minecraft:behavior.charge_attack (See JSON Schema since 1.21.100)</p></h2>

<p>Allows this entity to damage a target by using a running attack.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>max_distance</td>
<td>Decimal</td>
<td>3</td>
<td>A charge attack cannot start if the entity is farther than this distance to the target.</br></td>
</tr>
<tr>
<td>min_distance</td>
<td>Decimal</td>
<td>2</td>
<td>A charge attack cannot start if the entity is closer than this distance to the target.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>Modifies the entity's speed when charging toward the target.</br></td>
</tr>
<tr>
<td>success_rate</td>
<td>Decimal</td>
<td>0.1428</td>
<td>Percent chance this entity will start a charge attack, if not already attacking (1.0 = 100%)</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.charge_held_item (See JSON Schema since 1.26.40)">minecraft:behavior.charge_held_item (See JSON Schema since 1.26.40)</p></h2>

<p>Allows an entity to charge and use their held item.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>items</td>
<td>Array</td>
<td>NA</td>
<td>The list of items that can be used to charge the held item. This list is required and must have at least one item in it.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.circle_around_anchor (See JSON Schema since 1.21.100)">minecraft:behavior.circle_around_anchor (See JSON Schema since 1.21.100)</p></h2>

<p>Causes an entity to circle around an anchor point placed near a point or target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>angle_change</td>
<td>Decimal</td>
<td>15.0</td>
<td>Number of degrees to change this entity's facing by, when the entity selects its next anchor point.</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Maximum distance from the anchor-point in which this entity considers itself to have reached the anchor point. This is to prevent the entity from bouncing back and forth trying to reach a specific spot.</br></td>
</tr>
<tr>
<td>height_above_target_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>The number of blocks above the target that the next anchor point can be set. This value is used only when the entity is tracking a target.</br></td>
</tr>
<tr>
<td>height_adjustment_chance</td>
<td>Decimal</td>
<td>0.002857</td>
<td>Percent chance to determine how often to increase or decrease the current height around the anchor point. 1 = 100%. "height_change_chance" is deprecated and has been replaced with "height_adjustment_chance".</br></td>
</tr>
<tr>
<td>height_offset_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Vertical distance from the anchor point this entity must stay within, upon a successful height adjustment.</br></td>
</tr>
<tr>
<td>radius_adjustment_chance</td>
<td>Decimal</td>
<td>0.004</td>
<td>Percent chance to determine how often to increase the size of the current movement radius around the anchor point. 1 = 100%. "radius_change_chance" is deprecated and has been replaced with "radius_adjustment_chance".</br></td>
</tr>
<tr>
<td>radius_change</td>
<td>Decimal</td>
<td>1.0</td>
<td>The number of blocks to increase the current movement radius by, upon successful "radius_adjustment_chance". If the current radius increases over the range maximum, the current radius will be set back to the range minimum and the entity will change between clockwise and counter-clockwise movement.</br></td>
</tr>
<tr>
<td>radius_range</td>
<td>Range [a, b]</td>
<td>[5, 15]</td>
<td>Horizontal distance from the anchor point this entity must stay within upon a successful radius adjustment.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplies the speed at which this entity travels to its next desired position.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.controlled_by_player (See JSON Schema since 1.21.100)">minecraft:behavior.controlled_by_player (See JSON Schema since 1.21.100)</p></h2>

<p>Allows the entity to be controlled by the player using an item in the item_controllable property (required). Also requires the minecraft:movement property, and the minecraft:rideable property. On every tick, the entity will attempt to rotate towards where the player is facing with the control item whilst simultaneously moving forward. </br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>fractional_rotation</td>
<td>Decimal</td>
<td>0.5</td>
<td>The entity will attempt to rotate to face where the player is facing each tick. The entity will target this percentage of their difference in their current facing angles each tick (from 0.0 to 1.0 where 1.0 = 100%). This is limited by FractionalRotationLimit. A value of 0.0 will result in the entity no longer turning to where the player is facing.</br></td>
</tr>
<tr>
<td>fractional_rotation_limit</td>
<td>Decimal</td>
<td>5.0</td>
<td>Limits the total degrees the entity can rotate to face where the player is facing on each tick.</br></td>
</tr>
<tr>
<td>mount_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Speed multiplier of mount when controlled by player.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.croak (See JSON Schema since 1.26.30)">minecraft:behavior.croak (See JSON Schema since 1.26.30)</p></h2>

<p>Allows the entity to croak at a random time interval with configurable conditions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>duration</td>
<td>Range [a, b]</td>
<td>[4.5, 4.5]</td>
<td>Random range in seconds after which the croaking stops. Can also be a constant.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions for the behavior to start and keep running. The interval between runs only starts after passing the filters.</br></td>
</tr>
<tr>
<td>interval</td>
<td>Range [a, b]</td>
<td>[10, 20]</td>
<td>Random range in seconds between runs of this behavior. Can also be a constant.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.defend_trusted_target">minecraft:behavior.defend_trusted_target</p></h2>

<p>Allows the mob to target another mob that hurts an entity it trusts.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>aggro_sound</td>
<td>String</td>
<td></td>
<td>Sound to occasionally play while defending.</br></td>
</tr>
<tr>
<td>attack_interval</td>
<td>Integer</td>
<td>0</td>
<td>Time in seconds between attacks</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types that this mob considers valid targets</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, only entities in this mob's viewing range can be selected as targets</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks that the target can be within to launch an attack</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.defend_village_target (See JSON Schema since 1.26.0)">minecraft:behavior.defend_village_target (See JSON Schema since 1.26.0)</p></h2>

<p>Allows the entity to stay in a village and defend the village from aggressors. If a player is in bad standing with the village this goal will cause the entity to attack the player regardless of filter conditions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_chance</td>
<td>Decimal</td>
<td>0.05</td>
<td>The percentage chance that the entity has to attack aggressors of its village, where 1.0 = 100%.</br></td>
</tr>
<tr>
<td>attack_owner</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity can attack its owner.</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>Minecraft Filter</td>
<td></td>
<td>Filters which types of targets are valid for this entity.</br></td>
</tr>
<tr>
<td>must_reach</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity requires a path to the target.</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>Determines if target-validity requires this entity to be in range only, or both in range and in sight.</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Time (in seconds) the target must not be seen by this entity to become invalid. Used only if "must_see" is true.</br></td>
</tr>
<tr>
<td>persist_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time (in seconds) this entity can continue attacking the target after the target is no longer valid.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Maximum distance this entity can be from the target when following it, otherwise the target becomes invalid. This value is only used if the entity doesn't declare "minecraft:follow_range".</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.delayed_attack (See JSON Schema since 1.26.0)">minecraft:behavior.delayed_attack (See JSON Schema since 1.26.0)</p></h2>

<p>Allows an entity to attack, while also delaying the damage-dealt until a specific time in the attack animation.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_duration</td>
<td>Decimal</td>
<td>0.75</td>
<td>The entity's attack animation will play out over this duration (in seconds). Also controls attack cooldown.</br></td>
</tr>
<tr>
<td>attack_once</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to use this attack behavior, only once EVER.</br></td>
</tr>
<tr>
<td>attack_types</td>
<td>String</td>
<td>N/A</td>
<td>Defines the entity types this entity will attack.</br></td>
</tr>
<tr>
<td>can_spread_on_fire</td>
<td>Boolean</td>
<td>false</td>
<td>If the entity is on fire, this allows the entity's target to catch on fire after being hit.</br></td>
</tr>
<tr>
<td>hit_delay_pct</td>
<td>Decimal</td>
<td>0.5</td>
<td>The percentage into the attack animation to apply the damage of the attack (1.0 = 100%).</br></td>
</tr>
<tr>
<td>inner_boundary_time_increase</td>
<td>Decimal</td>
<td>0.25</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".</br></td>
</tr>
<tr>
<td>max_path_time</td>
<td>Decimal</td>
<td>0.55</td>
<td>Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>melee_fov</td>
<td>Decimal</td>
<td>90</td>
<td>Field of view (in degrees) when using the sensing component to detect an attack target.</br></td>
</tr>
<tr>
<td>min_path_time</td>
<td>Decimal</td>
<td>0.2</td>
<td>Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>on_attack</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity successfully attacks.</br></td>
</tr>
<tr>
<td>on_kill</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity kills the target.</br></td>
</tr>
<tr>
<td>outer_boundary_time_increase</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".</br></td>
</tr>
<tr>
<td>path_fail_time_increase</td>
<td>Decimal</td>
<td>0.75</td>
<td>Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.</br></td>
</tr>
<tr>
<td>path_inner_boundary</td>
<td>Decimal</td>
<td>16</td>
<td>Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>path_outer_boundary</td>
<td>Decimal</td>
<td>32</td>
<td>Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>random_stop_interval</td>
<td>Integer</td>
<td>0</td>
<td>This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".</br></td>
</tr>
<tr>
<td>reach_multiplier</td>
<td>Decimal</td>
<td>1.5</td>
<td>Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.</br></td>
</tr>
<tr>
<td>require_complete_path</td>
<td>Boolean</td>
<td>false</td>
<td>Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>This multiplier modifies the attacking entity's speed when moving toward the target.</br></td>
</tr>
<tr>
<td>track_target</td>
<td>Boolean</td>
<td>true</td>
<td>Allows the entity to track the attack target, even if the entity has no sensing.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.dig (See JSON Schema since 1.21.120)">minecraft:behavior.dig (See JSON Schema since 1.21.120)</p></h2>

<p>Allows this entity to dig into the ground before despawning.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>allow_dig_when_named</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this behavior can run when this entity is named. Otherwise not.</br></td>
</tr>
<tr>
<td>digs_in_daylight</td>
<td>Boolean</td>
<td>false</td>
<td>Indicates that the actor should start digging when it sees daylight</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>0.0</td>
<td>Goal duration in seconds</br></td>
</tr>
<tr>
<td>idle_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>The minimum idle time in seconds between the last detected disturbance to the start of digging.</br></td>
</tr>
<tr>
<td>on_start</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal starts.</br></td>
</tr>
<tr>
<td>suspicion_is_disturbance</td>
<td>Boolean</td>
<td>false</td>
<td>If true, finding new suspicious locations count as disturbances that may delay the start of this goal.</br></td>
</tr>
<tr>
<td>vibration_is_disturbance</td>
<td>Boolean</td>
<td>false</td>
<td>If true, vibrations count as disturbances that may delay the start of this goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.door_interact">minecraft:behavior.door_interact</p></h2>

<p>Allows the mob to open and close doors.</br><br></p>

<h2><p id="minecraft:behavior.dragonchargeplayer (See JSON Schema since 1.26.0)">minecraft:behavior.dragonchargeplayer (See JSON Schema since 1.26.0)</p></h2>

<p>Allows this entity to attack a player by charging at them. The player is chosen by the "minecraft:behavior.dragonscanning". Can only be used by the Ender Dragon.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>active_speed</td>
<td>Decimal</td>
<td>3</td>
<td>The speed this entity moves when this behavior has started or while it's active.</br></td>
</tr>
<tr>
<td>continue_charge_threshold_time</td>
<td>Decimal</td>
<td>0.5</td>
<td>If the dragon is outside the "target_zone" for longer than "continue_charge_threshold_time" seconds, the charge is canceled.</br></td>
</tr>
<tr>
<td>flight_speed</td>
<td>Decimal</td>
<td>0.6</td>
<td>The speed this entity moves while this behavior is not active.</br></td>
</tr>
<tr>
<td>target_zone</td>
<td>Range [a, b]</td>
<td>[10, 150]</td>
<td>Minimum and maximum distance, from the target, this entity can use this behavior.</br></td>
</tr>
<tr>
<td>turn_speed</td>
<td>Decimal</td>
<td>0.7</td>
<td>The speed at which this entity turns while using this behavior.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.dragondeath">minecraft:behavior.dragondeath</p></h2>

<p>Allows the dragon to go out with glory. This controls the Ender Dragon's death animation and can't be used by other mobs.</br><br></p>

<h2><p id="minecraft:behavior.dragonflaming (See JSON Schema since 1.21.100)">minecraft:behavior.dragonflaming (See JSON Schema since 1.21.100)</p></h2>

<p>Allows this entity to use a flame-breath attack. Can only be used by the Ender Dragon.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>10</td>
<td>Time (in seconds) between each start of the cycle to roar, then breath flame.</br></td>
</tr>
<tr>
<td>flame_time</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds), after roar, to breath flame.</br></td>
</tr>
<tr>
<td>ground_flame_count</td>
<td>Integer</td>
<td>4</td>
<td>Number of ground flame-breath attacks to use before flight-takeoff.</br></td>
</tr>
<tr>
<td>roar_time</td>
<td>Decimal</td>
<td>2</td>
<td>Time (in seconds) to roar, before breathing flame.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.dragonholdingpattern">minecraft:behavior.dragonholdingpattern</p></h2>

<p>Allows the Dragon to fly around in a circle around the center podium. Can only be used by the Ender Dragon.</br><br></p>

<h2><p id="minecraft:behavior.dragonlanding">minecraft:behavior.dragonlanding</p></h2>

<p>Allows the Dragon to stop flying and transition into perching mode. Can only be used by the Ender Dragon.</br><br></p>

<h2><p id="minecraft:behavior.dragonscanning">minecraft:behavior.dragonscanning</p></h2>

<p>Allows the dragon to look around for a player to attack while in perch mode. Can only be used by the Ender Dragon.</br><br></p>

<h2><p id="minecraft:behavior.dragonstrafeplayer (See JSON Schema since 1.26.0)">minecraft:behavior.dragonstrafeplayer (See JSON Schema since 1.26.0)</p></h2>

<p>Allows this entity to fly around looking for a player to shoot fireballs at. Can only be used by the Ender Dragon.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>active_speed</td>
<td>Decimal</td>
<td>0.6</td>
<td>The speed this entity moves when this behavior has started or while it's active.</br></td>
</tr>
<tr>
<td>fireball_range</td>
<td>Decimal</td>
<td>64</td>
<td>Maximum distance of this entity's fireball attack while strafing.</br></td>
</tr>
<tr>
<td>flight_speed</td>
<td>Decimal</td>
<td>0.6</td>
<td>The speed this entity moves while this behavior is not active.</br></td>
</tr>
<tr>
<td>switch_direction_probability</td>
<td>Decimal</td>
<td>0.125</td>
<td>Percent chance to to switch this entity's strafe direction between clockwise and counterclockwise. Switch direction chance occurs each time a new target is chosen (1.0 = 100%).</br></td>
</tr>
<tr>
<td>target_in_range_and_in_view_time</td>
<td>Decimal</td>
<td>0.25</td>
<td>Time (in seconds) the target must be in fireball range, and in view [ie, no solid terrain in-between the target and this entity], before a fireball can be shot.</br></td>
</tr>
<tr>
<td>target_zone</td>
<td>Range [a, b]</td>
<td>[10, 150]</td>
<td>Minimum and maximum distance, from the target, this entity can use this behavior.</br></td>
</tr>
<tr>
<td>turn_speed</td>
<td>Decimal</td>
<td>0.7</td>
<td>The speed at which this entity turns while using this behavior.</br></td>
</tr>
<tr>
<td>view_angle</td>
<td>Decimal</td>
<td>10</td>
<td>The target must be within "view_angle" degrees of the dragon's current rotation before a fireball can be shot.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.dragontakeoff">minecraft:behavior.dragontakeoff</p></h2>

<p>Allows the dragon to leave perch mode and go back to flying around. Can only be used by the Ender Dragon.</br><br></p>

<h2><p id="minecraft:behavior.drink_milk (See JSON Schema since 1.21.120)">minecraft:behavior.drink_milk (See JSON Schema since 1.21.120)</p></h2>

<p>Allows the mob to drink milk based on specified environment conditions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_seconds</td>
<td>Decimal</td>
<td>5.00</td>
<td>Time (in seconds) that the goal is on cooldown before it can be used again.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.drink_potion">minecraft:behavior.drink_potion</p></h2>

<p>Allows the mob to drink potions based on specified environment conditions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>potions</td>
<td>List</td>
<td></td>
<td>A list of potions that this entity can drink. Each potion entry has the following parameters:</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>chance</td>
<td>Decimal</td>
<td>1.0</td>
<td>The percent chance (from 0.0 to 1.0) of this potion being selected when searching for a potion to use.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The filters to use when determining if this potion can be selected.</br></td>
</tr>
<tr>
<td>id</td>
<td>Integer</td>
<td>-1</td>
<td>The registry ID of the potion to use</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>speed_modifier</td>
<td>Decimal</td>
<td>0.0</td>
<td>The movement speed modifier to apply to the entity while it is drinking a potion. A value of 0 represents no change in speed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.drop_item_for (See JSON Schema since 1.26.10)">minecraft:behavior.drop_item_for (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the entity to move toward a target, and drop an item near the target. This goal requires a "minecraft:navigation" to execute.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.2</td>
<td>Total time that the goal is on cooldown before it can be used again.</br></td>
</tr>
<tr>
<td>drop_item_chance</td>
<td>Decimal</td>
<td>1.0</td>
<td>The percent chance the entity will drop an item when using this goal.</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions another entity must meet to be a valid target to drop an item for.</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot.</br></td>
</tr>
<tr>
<td>loot_table</td>
<td>String</td>
<td></td>
<td>The loot table that contains the possible loot the entity can drop with this goal.</br></td>
</tr>
<tr>
<td>max_head_look_at_height</td>
<td>Decimal</td>
<td>10.0</td>
<td>The maximum height the entities head will look at when dropping the item. The entity will always be looking at its target.</br></td>
</tr>
<tr>
<td>minimum_teleport_distance</td>
<td>Decimal</td>
<td>2.0</td>
<td>If the target position is farther away than this distance on any tick, the entity will teleport to the target position.</br></td>
</tr>
<tr>
<td>offering_distance</td>
<td>Decimal</td>
<td>1.0</td>
<td>The preferred distance the entity tries to be from the target it is dropping an item for.</br></td>
</tr>
<tr>
<td>on_drop_attempt</td>
<td>Trigger</td>
<td></td>
<td>The event to trigger when the entity attempts to drop an item.</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>0</td>
<td>The number of randomly selected blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>The height in blocks the entity will search within to find a valid target position.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks the entity will search within to find a valid target position.</br></td>
</tr>
<tr>
<td>seconds_before_pickup</td>
<td>Decimal</td>
<td>0.0</td>
<td>The numbers of seconds that will pass before the dropped entity can be picked up from the ground.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this goal.</br></td>
</tr>
<tr>
<td>target_range</td>
<td>Vector [a, b, c]</td>
<td>[1, 1, 1]</td>
<td>The range in blocks within which the entity searches to find a target to drop an item for.</br></td>
</tr>
<tr>
<td>teleport_offset</td>
<td>Vector [a, b, c]</td>
<td>[0, 1, 0]</td>
<td>When the entity teleports, offset the teleport position by this many blocks in the X, Y, and Z coordinate.</br></td>
</tr>
<tr>
<td>time_of_day_range</td>
<td>Range [a, b]</td>
<td>[0, 1]</td>
<td>The valid times of day that this goal can be used. For reference: noon is 0.0, sunset is 0.25, midnight is 0.5, and sunrise is 0.75, and back to noon for 1.0.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.eat_block (See JSON Schema since 1.26.40)">minecraft:behavior.eat_block (See JSON Schema since 1.26.40)</p></h2>

<p>Allows the entity to consume a block, replace the eaten block with another block, and trigger an event as a result.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>eat_and_replace_block_pairs</td>
<td>Array</td>
<td>[{"grass", "dirt"}, {"short_grass", "air"}, {"fern", "air"}]</td>
<td>A collection of pairs of blocks; the first ("eat_block") is the block the entity should eat, the second ("replace_block") is the block that should replace the eaten block.</br></td>
</tr>
<tr>
<td>on_eat</td>
<td>Trigger</td>
<td>N/A</td>
<td>The event to trigger when the block eating animation has completed.</br></td>
</tr>
<tr>
<td>success_chance</td>
<td>Molang</td>
<td>0.02</td>
<td>A molang expression defining the success chance the entity has to consume a block.</br></td>
</tr>
<tr>
<td>time_until_eat</td>
<td>Decimal</td>
<td>1.8</td>
<td>The amount of time (in seconds) it takes for the block to be eaten upon a successful eat attempt.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.eat_carried_item">minecraft:behavior.eat_carried_item</p></h2>

<p>If the mob is carrying a food item, the mob will eat it and the effects will be applied to the mob.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>delay_before_eating</td>
<td>Decimal</td>
<td></td>
<td>Time in seconds the mob should wait before eating the item.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.eat_mob (See JSON Schema since 1.21.100)">minecraft:behavior.eat_mob (See JSON Schema since 1.21.100)</p></h2>

<p>Allows the entity to eat a specified Mob.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>eat_animation_time</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the time in seconds the eat animation should play for.</br></td>
</tr>
<tr>
<td>eat_mob_sound</td>
<td>String</td>
<td></td>
<td>Sets the sound that should play when eating a mob.</br></td>
</tr>
<tr>
<td>loot_table</td>
<td>String</td>
<td></td>
<td>The loot table for loot to be dropped when eating a mob.</br></td>
</tr>
<tr>
<td>pull_in_force</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the force which the mob-to-be-eaten is pulled towards the eating mob.</br></td>
</tr>
<tr>
<td>reach_mob_distance</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the desired distance to be reached before eating the mob.</br></td>
</tr>
<tr>
<td>run_speed</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the entity's speed when running toward the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.emerge (See JSON Schema since 1.26.30)">minecraft:behavior.emerge (See JSON Schema since 1.26.30)</p></h2>

<p>Allows this entity to emerge from the ground</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.50</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>5.00</td>
<td>Goal duration in seconds</br></td>
</tr>
<tr>
<td>on_done</td>
<td>Trigger</td>
<td></td>
<td>Trigger to be executed when the goal execution is about to end</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.enderman_leave_block">minecraft:behavior.enderman_leave_block</p></h2>

<p>Allows the enderman to drop a block they are carrying. Can only be used by Endermen.</br><br></p>

<h2><p id="minecraft:behavior.enderman_take_block">minecraft:behavior.enderman_take_block</p></h2>

<p>Allows the enderman to take a block and carry it around. Can only be used by Endermen.</br><br></p>

<h2><p id="minecraft:behavior.equip_item (See JSON Schema since 1.26.20)">minecraft:behavior.equip_item (See JSON Schema since 1.26.20)</p></h2>

<p>The entity puts on the desired equipment.</br><br></p>

<h2><p id="minecraft:behavior.explore_outskirts (See JSON Schema since 1.21.130)">minecraft:behavior.explore_outskirts (See JSON Schema since 1.21.130)</p></h2>

<p>Allows the entity to first travel to a random point on the outskirts of the village, and then explore random points within a small distance. This goal requires "minecraft:dweller" and "minecraft:navigation" to execute.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>dist_from_boundary</td>
<td>Vector [a, b, c]</td>
<td>[5, 0, 5]</td>
<td>The distance from the boundary the villager must be within in to explore the outskirts.</br></td>
</tr>
<tr>
<td>explore_dist</td>
<td>Decimal</td>
<td>5.00</td>
<td>Total distance in blocks the entity will explore beyond the village bounds when choosing its travel point.</br></td>
</tr>
<tr>
<td>max_travel_time</td>
<td>Decimal</td>
<td>60.0</td>
<td>This is the maximum amount of time an entity will attempt to reach its travel point on the outskirts of the village before the goal exits.</br></td>
</tr>
<tr>
<td>max_wait_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>The wait time in seconds between choosing new explore points will be chosen on a random interval between this value and the minimum wait time. This value is also the total amount of time the entity will explore random points before the goal stops.</br></td>
</tr>
<tr>
<td>min_dist_from_target</td>
<td>Decimal</td>
<td>2.2</td>
<td>The entity must be within this distance for it to consider it has successfully reached its target.</br></td>
</tr>
<tr>
<td>min_perimeter</td>
<td>Decimal</td>
<td>1.0</td>
<td>The minimum perimeter of the village required to run this goal.</br></td>
</tr>
<tr>
<td>min_wait_time</td>
<td>Decimal</td>
<td>3.0</td>
<td>The wait time in seconds between choosing new explore points will be chosen on a random interval between this value and the maximum wait time.</br></td>
</tr>
<tr>
<td>next_xz</td>
<td>Integer</td>
<td>5</td>
<td>A new explore point will randomly be chosen within this XZ distance of the current target position when navigation has finished and the wait timer has elapsed.</br></td>
</tr>
<tr>
<td>next_y</td>
<td>Integer</td>
<td>3</td>
<td>A new explore point will randomly be chosen within this Y distance of the current target position when navigation has finished and the wait timer has elapsed.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>The multiplier for speed while using this goal. 1.0 maintains the speed.</br></td>
</tr>
<tr>
<td>timer_ratio</td>
<td>Decimal</td>
<td>2.0</td>
<td>Each new explore point will be chosen on a random interval between the minimum and the maximum wait time, divided by this value. This does not apply to the first explore point chosen when the goal runs.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.fertilize_farm_block (See JSON Schema since 1.26.10)">minecraft:behavior.fertilize_farm_block (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the mob to search within an area for a growable crop block. If found, the mob will use any available fertilizer in their inventory on the crop. This goal will not execute if the mob does not have a fertilizer item in its inventory.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>1.5</td>
<td>Distance in blocks within the mob considers it has reached it's target position.</br></td>
</tr>
<tr>
<td>max_fertilizer_usage</td>
<td>Integer</td>
<td>1</td>
<td>The maximum number of times the mob will use fertilzer on the target block.</br></td>
</tr>
<tr>
<td>search_cooldown_max_seconds</td>
<td>Decimal</td>
<td>8.0</td>
<td>The maximum amount of time in seconds that the goal can take before searching again. The time is chosen between 0 and this number.</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>9</td>
<td>The number of randomly selected blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>The height in blocks the mob will search within to find a valid target position.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>1</td>
<td>The distance in blocks the mob will search within to find a valid target position.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.5</td>
<td>Movement speed multiplier of the mob when using this goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.find_cover">minecraft:behavior.find_cover</p></h2>

<p>Allows the mob to seek shade.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.find_mount">minecraft:behavior.find_mount</p></h2>

<p>Allows the mob to look around for another mob to ride atop it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will not go into water blocks when going towards a mount</br></td>
</tr>
<tr>
<td>mount_distance</td>
<td>Decimal</td>
<td>-1.0</td>
<td>This is the distance the mob needs to be, in blocks, from the desired mount to mount it. If the value is below 0, the mob will use its default attack distance</br></td>
</tr>
<tr>
<td>start_delay</td>
<td>Integer</td>
<td>0</td>
<td>Time the mob will wait before starting to move towards the mount</br></td>
</tr>
<tr>
<td>target_needed</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will only look for a mount if it has a target</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks within which the mob will look for a mount</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.find_underwater_treasure">minecraft:behavior.find_underwater_treasure</p></h2>

<p>Allows the mob to move towards the nearest underwater ruin or shipwreck.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The range that the mob will search for a treasure chest within a ruin or shipwreck to move towards.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>2</td>
<td>The distance the mob will move before stopping.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.fire_at_target (See JSON Schema since 1.26.30)">minecraft:behavior.fire_at_target (See JSON Schema since 1.26.30)</p></h2>

<p>Allows an entity to attack by firing a shot with a delay. Anchor and offset parameters of this component overrides the anchor and offset from projectile component.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_cooldown</td>
<td>Decimal</td>
<td>0.500000</td>
<td>The cooldown time in seconds before this goal can be used again.</br></td>
</tr>
<tr>
<td>attack_range</td>
<td>Range [a, b]</td>
<td>[2.000000, 16.000000]</td>
<td>Target needs to be within this range for the attack to happen.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
<tr>
<td>max_head_rotation_x</td>
<td>Decimal</td>
<td>30.000000</td>
<td>Maximum head rotation (in degrees), on the X-axis, that this entity can apply while trying to look at the target.</br></td>
</tr>
<tr>
<td>max_head_rotation_y</td>
<td>Decimal</td>
<td>30.000000</td>
<td>Maximum head rotation (in degrees), on the Y-axis, that this entity can apply while trying to look at the target.</br></td>
</tr>
<tr>
<td>owner_anchor</td>
<td>Integer</td>
<td>2</td>
<td>Entity anchor for the projectile spawn location.</br></td>
</tr>
<tr>
<td>owner_offset</td>
<td>Vector [a, b, c]</td>
<td>[0.000, 0.000, 0.000]</td>
<td>Offset vector from the owner_anchor.</br></td>
</tr>
<tr>
<td>post_shoot_delay</td>
<td>Decimal</td>
<td>0.200000</td>
<td>Time in seconds between firing the projectile and ending the goal.</br></td>
</tr>
<tr>
<td>pre_shoot_delay</td>
<td>Decimal</td>
<td>0.750000</td>
<td>Time in seconds before firing the projectile.</br></td>
</tr>
<tr>
<td>projectile_def</td>
<td>String</td>
<td></td>
<td>Actor definition to use as projectile for the ranged attack. The actor must be a projectile. This field is required for the goal to be usable.</br></td>
</tr>
<tr>
<td>ranged_fov</td>
<td>Decimal</td>
<td>90.000000</td>
<td>Field of view (in degrees) when using sensing to detect a target for attack.</br></td>
</tr>
<tr>
<td>target_anchor</td>
<td>Integer</td>
<td>2</td>
<td>Entity anchor for projectile target.</br></td>
</tr>
<tr>
<td>target_offset</td>
<td>Vector [a, b, c]</td>
<td>[0.000, 0.000, 0.000]</td>
<td>Offset vector from the target_anchor.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.flee_sun">minecraft:behavior.flee_sun</p></h2>

<p>Allows the mob to run away from direct sunlight and seek shade.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.float">minecraft:behavior.float</p></h2>

<p>Allows the mob to stay afloat while swimming. Passengers will be kicked out the moment the mob's head goes underwater, which may not happen for tall mobs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>chance_per_tick_to_float</td>
<td>Decimal</td>
<td>0.8</td>
<td>The chance per tick to cause an upward impulse.</br></td>
</tr>
<tr>
<td>sink_with_passengers</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will keep sinking as long as it has passengers.</br></td>
</tr>
<tr>
<td>time_under_water_to_dismount_passengers</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds that a floating vehicles head can be underwater before it causes its passengers to dismount.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.float_tempt">minecraft:behavior.float_tempt</p></h2>

<p>Allows a mob to be tempted by a player holding a specific item. Uses point-to-point movement. Designed for mobs that are floating (e.g. use the "minecraft:navigation.float" component).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_get_scared</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob can stop being tempted if the player moves too fast while close to this mob.</br></td>
</tr>
<tr>
<td>can_tempt_vertically</td>
<td>Boolean</td>
<td>false</td>
<td>If true, vertical distance to the player will be considered when tempting.</br></td>
</tr>
<tr>
<td>can_tempt_while_ridden</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob can be tempted even if it has a passenger (i.e. if being ridden).</br></td>
</tr>
<tr>
<td>items</td>
<td>Array</td>
<td>[]</td>
<td>List of items that can tempt the mob.</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>[0.0, 0.0]</td>
<td>Range of random ticks to wait between tempt sounds.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>1.5</td>
<td>The distance at which the mob will stop following the player.</br></td>
</tr>
<tr>
<td>tempt_sound</td>
<td>String</td>
<td></td>
<td>Sound to play while the mob is being tempted.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks this mob can get tempted by a player holding an item they like.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.float_wander">minecraft:behavior.float_wander</p></h2>

<p>Allows the mob to float around like the Ghast.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>additional_collision_buffer</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will have an additional buffer zone around it to avoid collisions with blocks when picking a position to wander to.</br></td>
</tr>
<tr>
<td>allow_navigating_through_liquids</td>
<td>Boolean</td>
<td>false</td>
<td>If true allows the mob to navigate through liquids on its way to the target position.</br></td>
</tr>
<tr>
<td>float_duration</td>
<td>Range [a, b]</td>
<td>[0.0, 0.0]</td>
<td>Range of time in seconds the mob will float around before landing and choosing to do something else</br></td>
</tr>
<tr>
<td>float_wander_has_move_control</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the MoveControl flag will be added to the behavior which means that it can no longer be active at the same time as other behaviors with MoveControl.</br></td>
</tr>
<tr>
<td>must_reach</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the point has to be reachable to be a valid target</br></td>
</tr>
<tr>
<td>navigate_around_surface</td>
<td>Boolean</td>
<td>false</td>
<td>If true, will prioritize finding random positions in the vicinity of surfaces, i.e. blocks that are not Air or Liquid.</br></td>
</tr>
<tr>
<td>random_reselect</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will randomly pick a new point while moving to the previously selected one</br></td>
</tr>
<tr>
<td>surface_xz_dist</td>
<td>Integer</td>
<td>0</td>
<td>The horizontal distance in blocks that the goal will check for a surface from a candidate position. Only valid when `navigate_around_surface` is true.</br></td>
</tr>
<tr>
<td>surface_y_dist</td>
<td>Integer</td>
<td>0</td>
<td>The vertical distance in blocks that the goal will check for a surface from a candidate position. Only valid when `navigate_around_surface` is true.</br></td>
</tr>
<tr>
<td>use_home_position_restriction</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will respect home position restrictions when choosing new target positions. If false, it will choose target position without considering home restrictions</br></td>
</tr>
<tr>
<td>xz_dist</td>
<td>Integer</td>
<td>10</td>
<td>Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_dist</td>
<td>Integer</td>
<td>7</td>
<td>Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_offset</td>
<td>Decimal</td>
<td>0.0</td>
<td>Height in blocks to add to the selected target position</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.follow_caravan">minecraft:behavior.follow_caravan</p></h2>

<p>Allows the mob to follow mobs that are in a caravan.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_count</td>
<td>Integer</td>
<td>1</td>
<td>Number of entities that can be in the caravan</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types that this mob can follow in a caravan</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.follow_mob">minecraft:behavior.follow_mob</p></h2>

<p>Allows the mob to follow other mobs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>If non-empty, provides criteria for filtering which nearby Mobs can be followed. If empty default criteria will be used, which will exclude Players, Squid variants, Fish variants, Tadpoles, Dolphins, and mobs of the same type as the owner of the Goal.</br></td>
</tr>
<tr>
<td>preferred_actor_type</td>
<td>String</td>
<td></td>
<td>The type of actor to prefer following. If left unspecified, a random actor among those in range will be chosen.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for a mob to follow</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>2</td>
<td>The distance in blocks this mob stops from the mob it is following</br></td>
</tr>
<tr>
<td>use_home_position_restriction</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will respect the 'minecraft:home' component's 'restriction_radius' field when choosing a target to follow. If false, it will choose target position without considering home restrictions.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.follow_owner">minecraft:behavior.follow_owner</p></h2>

<p>Allows a mob to follow the player that owns it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_teleport</td>
<td>Boolean</td>
<td>true</td>
<td>Defines if the mob will teleport to its owner when too far away.</br></td>
</tr>
<tr>
<td>ignore_vibration</td>
<td>Boolean</td>
<td>true</td>
<td>Defines if the mob should disregard following its owner after detecting a recent vibration.</br></td>
</tr>
<tr>
<td>max_distance</td>
<td>Decimal</td>
<td>60.0</td>
<td>The maximum distance the mob can be from its owner to start following it. Applicable only when "can_teleport" is set to false.</br></td>
</tr>
<tr>
<td>post_teleport_distance</td>
<td>Boolean</td>
<td>"stop_distance" + 1</td>
<td>Defines how far (in blocks) the entity will be from its owner after teleporting. If not specified, it defaults to "stop_distance" + 1, allowing the entity to seamlessly resume navigation.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>start_distance</td>
<td>Decimal</td>
<td>10.0</td>
<td>The minimum distance the mob must be from its owner to start following it.</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>2</td>
<td>The distance at which the mob will stop following its owner.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.follow_parent">minecraft:behavior.follow_parent</p></h2>

<p>Allows the mob to follow their parent around.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.follow_target_leader">minecraft:behavior.follow_target_leader</p></h2>

<p>Allows mob to move towards its target leader.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>always_look_for_leader</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will always search for a valid leader to follow if none is found or current leader is not valid anymore</br></td>
</tr>
<tr>
<td>follow_distance</td>
<td>Decimal</td>
<td>0.0</td>
<td>Defines the distance in blocks the mob will stay from its target while following.</br></td>
</tr>
<tr>
<td>leader_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The filters to use when determining if a mob is a suitable leader or not.</br></td>
</tr>
<tr>
<td>search_cooldown</td>
<td>Integer</td>
<td>20</td>
<td>Number of ticks that must pass before a new search is initiated after a target is not found, lost, or becomes invalid.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Defines the maximum distance in blocks a mob can get from its target leader before giving up trying to follow it.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.go_and_give_items_to_noteblock (See JSON Schema since 1.26.20)">minecraft:behavior.go_and_give_items_to_noteblock (See JSON Schema since 1.26.20)</p></h2>

<p>The entity will attempt to toss the items from its inventory to a nearby recently played noteblock.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>listen_time</td>
<td>Integer</td>
<td>30</td>
<td>Sets the time an entity should continue delivering items to a noteblock after hearing it.</br></td>
</tr>
<tr>
<td>on_item_throw</td>
<td>Array</td>
<td></td>
<td>Event(s) to run when this mob throws items.</br></td>
</tr>
<tr>
<td>reach_block_distance</td>
<td>Decimal</td>
<td>3.000000</td>
<td>Sets the desired distance to be reached before throwing the items towards the block.</br></td>
</tr>
<tr>
<td>run_speed</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the entity's speed when running toward the block.</br></td>
</tr>
<tr>
<td>throw_force</td>
<td>Decimal</td>
<td>0.200000</td>
<td>Sets the throw force.</br></td>
</tr>
<tr>
<td>throw_sound</td>
<td>String</td>
<td></td>
<td>Sound to play when this mob throws an item.</br></td>
</tr>
<tr>
<td>vertical_throw_mul</td>
<td>Decimal</td>
<td>1.500000</td>
<td>Sets the vertical throw multiplier that is applied on top of the throw force in the vertical direction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.go_and_give_items_to_owner (See JSON Schema since 1.26.20)">minecraft:behavior.go_and_give_items_to_owner (See JSON Schema since 1.26.20)</p></h2>

<p>The entity will attempt to toss the items from its inventory to its owner.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>on_item_throw</td>
<td>Array</td>
<td></td>
<td>Event(s) to run when this mob throws items.</br></td>
</tr>
<tr>
<td>reach_mob_distance</td>
<td>Decimal</td>
<td>3.000000</td>
<td>Sets the desired distance to be reached before giving items to owner.</br></td>
</tr>
<tr>
<td>run_speed</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the entity's speed when running toward the owner.</br></td>
</tr>
<tr>
<td>throw_force</td>
<td>Decimal</td>
<td>0.200000</td>
<td>Sets the throw force.</br></td>
</tr>
<tr>
<td>throw_sound</td>
<td>String</td>
<td>charge</td>
<td>Sound to play when this mob throws an item.</br></td>
</tr>
<tr>
<td>vertical_throw_mul</td>
<td>Decimal</td>
<td>1.500000</td>
<td>Sets the vertical throw multiplier that is applied on top of the throw force in the vertical direction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.go_home (See JSON Schema since 1.26.20)">minecraft:behavior.go_home (See JSON Schema since 1.26.20)</p></h2>

<p>Allows the mob to move back to the position they were spawned.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>calculate_new_path_radius</td>
<td>Decimal</td>
<td>2.00</td>
<td>Distance in blocks that the mob is considered close enough to the end of the current path. A new path will then be calculated to continue toward home.</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.50</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot.</br></td>
</tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal.</br></td>
</tr>
<tr>
<td>on_failed</td>
<td>Array</td>
<td></td>
<td>Event(s) to run when this goal fails.</br></td>
</tr>
<tr>
<td>on_home</td>
<td>Array</td>
<td></td>
<td>Event(s) to run when this mob gets home.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.guardian_attack (See JSON Schema since 1.26.0)">minecraft:behavior.guardian_attack (See JSON Schema since 1.26.0)</p></h2>

<p>Allows this entity to use a laser beam attack. Can only be used by Guardians and Elder Guardians.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>elder_extra_magic_damage</td>
<td>Integer</td>
<td>2</td>
<td>Amount of additional damage dealt from an elder guardian's magic attack.</br></td>
</tr>
<tr>
<td>hard_mode_extra_magic_damage</td>
<td>Integer</td>
<td>2</td>
<td>In hard difficulty, amount of additional damage dealt from a guardian's magic attack.</br></td>
</tr>
<tr>
<td>magic_damage</td>
<td>Integer</td>
<td>1</td>
<td>Amount of damage dealt from a guardian's magic attack. Magic attack damage is added to the guardian's base attack damage.</br></td>
</tr>
<tr>
<td>min_distance</td>
<td>Decimal</td>
<td>3</td>
<td>Guardian attack behavior stops if the target is closer than this distance (doesn't apply to elders).</br></td>
</tr>
<tr>
<td>sound_delay_time</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds) to wait after starting an attack before playing the guardian attack sound.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>90</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>90</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.harvest_farm_block (See JSON Schema since 1.26.10)">minecraft:behavior.harvest_farm_block (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the entity to search within an area for farmland with air above it. If found, the entity will replace the air block by planting a seed item from its inventory on the farmland block. This goal requires "minecraft:inventory" and "minecraft:navigation" to execute. This goal will not execute if the entity does not have an item in its inventory.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>1.5</td>
<td>Distance in blocks within the entity considers it has reached it's target position.</br></td>
</tr>
<tr>
<td>max_seconds_before_search</td>
<td>Decimal</td>
<td>1.0</td>
<td>The maximum amount of time in seconds that the goal can take before searching for the first harvest block. The time is chosen between 0 and this number.</br></td>
</tr>
<tr>
<td>search_cooldown_max_seconds</td>
<td>Decimal</td>
<td>8.0</td>
<td>The maximum amount of time in seconds that the goal can take before searching again, after failing to find a a harvest block already. The time is chosen between 0 and this number.</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>0</td>
<td>The number of randomly selected blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>The height in blocks the entity will search within to find a valid target position.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>16</td>
<td>The distance in blocks the entity will search within to find a valid target position.</br></td>
</tr>
<tr>
<td>seconds_until_new_task</td>
<td>Decimal</td>
<td>0.5</td>
<td>The amount of time in seconds that the goal will cooldown after a successful reap/sow, before it can start again.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.5</td>
<td>Movement speed multiplier of the mob when using this goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.hide">minecraft:behavior.hide</p></h2>

<p>Allows a mob with the hide component to attempt to move to - and hide at - an owned or nearby POI.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1.0</td>
<td>Amount of time in seconds that the mob reacts.</br></td>
</tr>
<tr>
<td>poi_type</td>
<td>String</td>
<td></td>
<td>Defines what POI type to hide at.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>timeout_cooldown</td>
<td>Decimal</td>
<td>8.0</td>
<td>The cooldown time in seconds before the goal can be reused after a internal failure or timeout condition.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.hold_ground">minecraft:behavior.hold_ground</p></h2>

<p>The mob freezes and looks at the mob they are targeting.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>broadcast</td>
<td>Boolean</td>
<td>false</td>
<td>Whether to broadcast out the mob's target to other mobs of the same type.</br></td>
</tr>
<tr>
<td>broadcast_range</td>
<td>Decimal</td>
<td>0.0f</td>
<td>Range in blocks for how far to broadcast.</br></td>
</tr>
<tr>
<td>min_radius</td>
<td>Decimal</td>
<td>10.0f</td>
<td>Minimum distance the target must be for the mob to run this goal.</br></td>
</tr>
<tr>
<td>within_radius_event</td>
<td>String</td>
<td></td>
<td>Event to run when target is within the radius. This event is broadcasted if broadcast is true.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.hurt_by_target">minecraft:behavior.hurt_by_target</p></h2>

<p>Allows the mob to target another mob that hurts them.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>alert_same_type</td>
<td>Boolean</td>
<td>false</td>
<td>If true, nearby mobs of the same type will be alerted about the damage</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types that this mob can target when hurt by them</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>hurt_owner</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will hurt its owner and other mobs with the same owner as itself</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.inspect_bookshelf">minecraft:behavior.inspect_bookshelf</p></h2>

<p>Allows the mob to inspect bookshelves.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>10</td>
<td>The number of blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>The height that the mob will search for bookshelves</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>Distance in blocks the mob will look for books to inspect</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.investigate_suspicious_location (See JSON Schema since 1.21.130)">minecraft:behavior.investigate_suspicious_location (See JSON Schema since 1.21.130)</p></h2>

<p>Allows this entity to move towards a "suspicious" position based on data gathered in minecraft:suspect_tracking</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>1.5</td>
<td>Distance in blocks within the entity considers it has reached its target position.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>Movement speed multiplier</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.jump_around_target (See JSON Schema since 1.26.20)">minecraft:behavior.jump_around_target (See JSON Schema since 1.26.20)</p></h2>

<p>Allows an entity to jump around a target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>check_collision</td>
<td>Boolean</td>
<td>false</td>
<td>Enables collision checks when calculating the jump. Setting check_collision to true may affect performance and should be used with care.</br></td>
</tr>
<tr>
<td>entity_bounding_box_scale</td>
<td>Decimal</td>
<td>0.700000</td>
<td>Scaling temporarily applied to the entity's AABB bounds when jumping. A smaller bounding box reduces the risk of collisions during the jump. When check_collision is true it also increases the chance of being able to jump when close to obstacles.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
<tr>
<td>jump_angles</td>
<td>Array</td>
<td>[ 40.0, 55.0, 60.0, 75.0, 80.0 ]</td>
<td>The jump angles in float degrees that are allowed when performing the jump. The order in which the angles are chosen is randomized.</br></td>
</tr>
<tr>
<td>jump_cooldown_duration</td>
<td>Decimal</td>
<td>0.500000</td>
<td>The time in seconds to spend in cooldown before this goal can be used again.</br></td>
</tr>
<tr>
<td>jump_cooldown_when_hurt_duration</td>
<td>Decimal</td>
<td>0.100000</td>
<td>The time in seconds to spend in cooldown after being hurt before this goal can be used again.</br></td>
</tr>
<tr>
<td>landing_distance_from_target</td>
<td>Range [a, b]</td>
<td>[4.000000, 8.000000]</td>
<td>The range deciding how close to and how far away from the target the landing position can be when jumping.</br></td>
</tr>
<tr>
<td>landing_position_spread_degrees</td>
<td>Integer</td>
<td>90</td>
<td>This angle (in degrees) is used for controlling the spread when picking a landing position behind the target. A zero spread angle means the landing position will be straight behind the target with no variance. A 90 degree spread angle means the landing position can be up to 45 degrees to the left and to the right of the position straight behind the target's view direction.</br></td>
</tr>
<tr>
<td>last_hurt_duration</td>
<td>Decimal</td>
<td>2.000000</td>
<td>If the entity was hurt within these last seconds, the jump_cooldown_when_hurt_duration will be used instead of jump_cooldown_duration.</br></td>
</tr>
<tr>
<td>line_of_sight_obstruction_height_ignore</td>
<td>Integer</td>
<td>4</td>
<td>If the entity's line of sight towards its target is obstructed by an obstacle with a height below this number, the obstacle will be ignored, and the goal will try to find a valid landing position.</br></td>
</tr>
<tr>
<td>max_jump_velocity</td>
<td>Decimal</td>
<td>1.400000</td>
<td>Maximum velocity a jump can be performed at.</br></td>
</tr>
<tr>
<td>prepare_jump_duration</td>
<td>Decimal</td>
<td>0.500000</td>
<td>The time in seconds to spend preparing for the jump.</br></td>
</tr>
<tr>
<td>required_vertical_space</td>
<td>Integer</td>
<td>4</td>
<td>The number of blocks above the entity's head that has to be air for this goal to be usable.</br></td>
</tr>
<tr>
<td>snap_to_surface_block_range</td>
<td>Integer</td>
<td>10</td>
<td>The number of blocks above and below from the jump target position that will be checked to find a surface to land on.</br></td>
</tr>
<tr>
<td>valid_distance_to_target</td>
<td>Range [a, b]</td>
<td>[4.000000, 20.000000]</td>
<td>Target needs to be within this range for the jump to happen.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.jump_to_block (See JSON Schema since 1.26.20)">minecraft:behavior.jump_to_block (See JSON Schema since 1.26.20)</p></h2>

<p>Allows an entity to jump to another random block.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[10, 20]</td>
<td>Minimum and maximum cooldown time-range (positive, in seconds) between each attempted jump.</br></td>
</tr>
<tr>
<td>forbidden_blocks</td>
<td>Array</td>
<td></td>
<td>Blocks that the mob can't jump to.</br></td>
</tr>
<tr>
<td>max_velocity</td>
<td>Decimal</td>
<td>1.500000</td>
<td>The maximum velocity with which the mob can jump.</br></td>
</tr>
<tr>
<td>minimum_distance</td>
<td>Integer</td>
<td>2</td>
<td>The minimum distance (in blocks) from the mob to a block, in order to consider jumping to it.</br></td>
</tr>
<tr>
<td>minimum_path_length</td>
<td>Integer</td>
<td>5</td>
<td>The minimum length (in blocks) of the mobs path to a block, in order to consider jumping to it.</br></td>
</tr>
<tr>
<td>preferred_blocks</td>
<td>Array</td>
<td></td>
<td>Blocks that the mob prefers jumping to.</br></td>
</tr>
<tr>
<td>preferred_blocks_chance</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Chance (between 0.0 and 1.0) that the mob will jump to a preferred block, if in range. Only matters if preferred blocks are defined.</br></td>
</tr>
<tr>
<td>scale_factor</td>
<td>Decimal</td>
<td>0.700000</td>
<td>The scalefactor of the bounding box of the mob while it is jumping.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>10</td>
<td>The height (in blocks, in range [1, 15]) of the search box, centered around the mob.</br></td>
</tr>
<tr>
<td>search_width</td>
<td>Integer</td>
<td>8</td>
<td>The width (in blocks, in range [1, 15]) of the search box, centered around the mob.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.knockback_roar (See JSON Schema since 1.26.40)">minecraft:behavior.knockback_roar (See JSON Schema since 1.26.40)</p></h2>

<p>Allows the mob to perform a damaging knockback that affects all nearby entities.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_time</td>
<td>Decimal</td>
<td>0.5</td>
<td>The delay after which the knockback occurs (in seconds).</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.1</td>
<td>Time (in seconds) the mob has to wait before using the goal again.</br></td>
</tr>
<tr>
<td>damage_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions another entity must meet to be a valid target to apply damage to.</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1.0</td>
<td>The max duration of the roar (in seconds).</br></td>
</tr>
<tr>
<td>knockback_damage</td>
<td>Integer</td>
<td>6</td>
<td>The damage dealt by the knockback roar.</br></td>
</tr>
<tr>
<td>knockback_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions another entity must meet to be a valid target to apply knockback to.</br></td>
</tr>
<tr>
<td>knockback_height_cap</td>
<td>Decimal</td>
<td>0.40</td>
<td>The maximum height for vertical knockback.</br></td>
</tr>
<tr>
<td>knockback_horizontal_strength</td>
<td>Integer</td>
<td>4</td>
<td>The strength of the horizontal knockback.</br></td>
</tr>
<tr>
<td>knockback_range</td>
<td>Integer</td>
<td>4</td>
<td>The radius (in blocks) of the knockback effect.</br></td>
</tr>
<tr>
<td>knockback_vertical_strength</td>
<td>Integer</td>
<td>4</td>
<td>The strength of the vertical knockback.</br></td>
</tr>
<tr>
<td>on_roar_end</td>
<td>Trigger</td>
<td></td>
<td>Event that is triggered when the roar ends.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.lay_down">minecraft:behavior.lay_down</p></h2>

<p>Allows mobs to lay down at times</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine at what intervals something can occur. This has a 1/interval chance to choose this goal</br></td>
</tr>
<tr>
<td>random_stop_interval</td>
<td>Integer</td>
<td>120</td>
<td>a random value in which the goal can use to pull out of the behavior. This is a 1/interval chance to play the sound</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.lay_egg">minecraft:behavior.lay_egg</p></h2>

<p>Allows the mob to lay an egg block on certain types of blocks if the mob is pregnant.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>allow_laying_from_below</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the mob to lay its eggs from below the target if it can't get there. This is useful if the target block is water with air above, since mobs may not be able to get to the air block above water.</br></td>
</tr>
<tr>
<td>egg_type</td>
<td>String</td>
<td>minecraft:turtle_egg</td>
<td>Block type for the egg to lay. If this is a turtle egg, the number of eggs in the block is randomly set.</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>lay_egg_sound</td>
<td>String</td>
<td>lay_egg</td>
<td>Name of the sound event played when laying the egg. Defaults to lay_egg, which is used for Turtles.</br></td>
</tr>
<tr>
<td>lay_seconds</td>
<td>Decimal</td>
<td>10.0f</td>
<td>Duration of the laying egg process in seconds.</br></td>
</tr>
<tr>
<td>on_lay</td>
<td>Trigger</td>
<td></td>
<td>Event to run when this mob lays the egg.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks the mob will look for a target block to move towards</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for a target block to move towards</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>target_blocks</td>
<td>Array</td>
<td>[ minecraft:sand ]</td>
<td>Blocks that the mob can lay its eggs on top of.</br></td>
</tr>
<tr>
<td>target_materials_above_block</td>
<td>Array</td>
<td>[ Air ]</td>
<td>Types of materials that can exist above the target block. Valid types are Air, Water, and Lava.</br></td>
</tr>
<tr>
<td>use_default_animation</td>
<td>Boolean</td>
<td>true</td>
<td>Specifies if the default lay-egg animation should be played when the egg is placed or not.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.leap_at_target">minecraft:behavior.leap_at_target</p></h2>

<p>Allows monsters to jump at and attack their target. Can only be used by hostile mobs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>must_be_on_ground</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will only jump at its target if its on the ground. Setting it to false will allow it to jump even if its already in the air</br></td>
</tr>
<tr>
<td>set_persistent</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the actor to be set to persist upon targeting a player</br></td>
</tr>
<tr>
<td>yd</td>
<td>Decimal</td>
<td>0.0</td>
<td>The height in blocks the mob jumps when leaping at its target</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.make_love">minecraft:behavior.make_love</p></h2>

<p>Allows the villager to look for a mate to spawn other villagers with. Can only be used by Villagers.</br><br></p>

<h2><p id="minecraft:behavior.melee_attack (See JSON Schema since 1.26.0)">minecraft:behavior.melee_attack (See JSON Schema since 1.26.0)</p></h2>

<p>Allows an entity to deal damage through a melee attack.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_once</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to use this attack behavior, only once EVER.</br></td>
</tr>
<tr>
<td>attack_types</td>
<td>String</td>
<td>N/A</td>
<td>Defines the entity types this entity will attack.</br></td>
</tr>
<tr>
<td>can_spread_on_fire</td>
<td>Boolean</td>
<td>false</td>
<td>If the entity is on fire, this allows the entity's target to catch on fire after being hit.</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>1</td>
<td>Cooldown time (in seconds) between attacks.</br></td>
</tr>
<tr>
<td>inner_boundary_time_increase</td>
<td>Decimal</td>
<td>0.25</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".</br></td>
</tr>
<tr>
<td>max_path_time</td>
<td>Decimal</td>
<td>0.55</td>
<td>Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>melee_fov</td>
<td>Decimal</td>
<td>90</td>
<td>Field of view (in degrees) when using the sensing component to detect an attack target.</br></td>
</tr>
<tr>
<td>min_path_time</td>
<td>Decimal</td>
<td>0.2</td>
<td>Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>on_attack</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity successfully attacks.</br></td>
</tr>
<tr>
<td>on_kill</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity kills the target.</br></td>
</tr>
<tr>
<td>outer_boundary_time_increase</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".</br></td>
</tr>
<tr>
<td>path_fail_time_increase</td>
<td>Decimal</td>
<td>0.75</td>
<td>Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.</br></td>
</tr>
<tr>
<td>path_inner_boundary</td>
<td>Decimal</td>
<td>16</td>
<td>Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>path_outer_boundary</td>
<td>Decimal</td>
<td>32</td>
<td>Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>random_stop_interval</td>
<td>Integer</td>
<td>0</td>
<td>This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".</br></td>
</tr>
<tr>
<td>reach_multiplier</td>
<td>Decimal</td>
<td>2</td>
<td>Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.</br></td>
</tr>
<tr>
<td>require_complete_path</td>
<td>Boolean</td>
<td>false</td>
<td>Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>This multiplier modifies the attacking entity's speed when moving toward the target.</br></td>
</tr>
<tr>
<td>track_target</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to track the attack target, even if the entity has no sensing.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.melee_box_attack (See JSON Schema since 1.26.0)">minecraft:behavior.melee_box_attack (See JSON Schema since 1.26.0)</p></h2>

<p>Allows an entity to deal damage through a melee attack with reach calculations based on bounding boxes.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_once</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to use this attack behavior, only once EVER.</br></td>
</tr>
<tr>
<td>attack_types</td>
<td>String</td>
<td>N/A</td>
<td>Defines the entity types this entity will attack.</br></td>
</tr>
<tr>
<td>can_spread_on_fire</td>
<td>Boolean</td>
<td>false</td>
<td>If the entity is on fire, this allows the entity's target to catch on fire after being hit.</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>1</td>
<td>Cooldown time (in seconds) between attacks.</br></td>
</tr>
<tr>
<td>horizontal_reach</td>
<td>Decimal</td>
<td>0.8</td>
<td>The attack reach of the mob will be a box with the size of the mobs bounds increased by this value in all horizontal directions.</br></td>
</tr>
<tr>
<td>inner_boundary_time_increase</td>
<td>Decimal</td>
<td>0.25</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".</br></td>
</tr>
<tr>
<td>max_path_time</td>
<td>Decimal</td>
<td>0.55</td>
<td>Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>melee_fov</td>
<td>Decimal</td>
<td>90</td>
<td>Field of view (in degrees) when using the sensing component to detect an attack target.</br></td>
</tr>
<tr>
<td>min_path_time</td>
<td>Decimal</td>
<td>0.2</td>
<td>Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>on_attack</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity successfully attacks.</br></td>
</tr>
<tr>
<td>on_kill</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity kills the target.</br></td>
</tr>
<tr>
<td>outer_boundary_time_increase</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".</br></td>
</tr>
<tr>
<td>path_fail_time_increase</td>
<td>Decimal</td>
<td>0.75</td>
<td>Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.</br></td>
</tr>
<tr>
<td>path_inner_boundary</td>
<td>Decimal</td>
<td>16</td>
<td>Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>path_outer_boundary</td>
<td>Decimal</td>
<td>32</td>
<td>Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>random_stop_interval</td>
<td>Integer</td>
<td>0</td>
<td>This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".</br></td>
</tr>
<tr>
<td>require_complete_path</td>
<td>Boolean</td>
<td>false</td>
<td>Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>This multiplier modifies the attacking entity's speed when moving toward the target.</br></td>
</tr>
<tr>
<td>track_target</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to track the attack target, even if the entity has no sensing.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.mingle">minecraft:behavior.mingle</p></h2>

<p>Allows an entity to go to the village bell and mingle with other entities</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1.0</td>
<td>Amount of time in seconds that the entity will chat with another entity</br></td>
</tr>
<tr>
<td>mingle_distance</td>
<td>Decimal</td>
<td>2.0f</td>
<td>The distance from its partner that this entity will mingle. If the entity type is not the same as the entity, this value needs to be identical on both entities.</br></td>
</tr>
<tr>
<td>mingle_partner_type</td>
<td>List</td>
<td>empty</td>
<td>The entity type that this entity is allowed to mingle with</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.mount_pathing">minecraft:behavior.mount_pathing</p></h2>

<p>Allows the mob to move around on its own while mounted seeking a target to attack.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>target_dist</td>
<td>Decimal</td>
<td>0.0</td>
<td>The distance at which this mob wants to be away from its target</br></td>
</tr>
<tr>
<td>track_target</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this mob will chase after the target as long as it's a valid target</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_around_target (See JSON Schema since 1.26.20)">minecraft:behavior.move_around_target (See JSON Schema since 1.26.20)</p></h2>

<p>Allows an entity to move around a target. If the entity is too close (i.e. closer than destination range min and height difference limit) it will try to move away from its target. If the entity is too far away from its target it will try to move closer to a random position within the destination range. A randomized amount of those positions will be behind the target, and the spread can be tweaked with 'destination_pos_spread_degrees'.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>destination_pos_spread_degrees</td>
<td>Decimal</td>
<td>90.000000</td>
<td>This angle (in degrees) is used for controlling the spread when picking a destination position behind the target. A zero spread angle means the destination position will be straight behind the target with no variance. A 90 degree spread angle means the destination position can be up to 45 degrees to the left and to the right of the position straight behind the target's view direction..</br></td>
</tr>
<tr>
<td>destination_position_range</td>
<td>Range [a, b]</td>
<td>[4.000000, 8.000000]</td>
<td>The range of distances from the target entity within which the goal should look for a position to move the owner entity to.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
<tr>
<td>height_difference_limit</td>
<td>Decimal</td>
<td>10.000000</td>
<td>Distance in height (in blocks) between the owner entity and the target has to be less than this value when owner checks if it is too close and should move away from the target. This value needs to be bigger than zero for the move away logic to trigger.</br></td>
</tr>
<tr>
<td>horizontal_search_distance</td>
<td>Integer</td>
<td>5</td>
<td>Horizontal search distance (in blocks) when searching for a position to move away from target.</br></td>
</tr>
<tr>
<td>movement_speed</td>
<td>Decimal</td>
<td>0.600000</td>
<td>The speed with which the entity should move to its target position.</br></td>
</tr>
<tr>
<td>vertical_search_distance</td>
<td>Integer</td>
<td>5</td>
<td>Vertical search distance (in blocks) when searching for a position to move away from target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_indoors (See JSON Schema since 1.26.20)">minecraft:behavior.move_indoors (See JSON Schema since 1.26.20)</p></h2>

<p>Allows this entity to move indoors.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.800000</td>
<td>The movement speed modifier to apply to the entity while it is moving indoors.</br></td>
</tr>
<tr>
<td>timeout_cooldown</td>
<td>Decimal</td>
<td>8.000000</td>
<td>The cooldown time in seconds before the goal can be reused after pathfinding fails</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_outdoors (See JSON Schema since 1.26.20)">minecraft:behavior.move_outdoors (See JSON Schema since 1.26.20)</p></h2>

<p>Allows this entity to move outdoors.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>2.000000</td>
<td>The radius away from the target block to count as reaching the goal.</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>10</td>
<td>The amount of times to try finding a random outdoors position before failing.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>5</td>
<td>The y range to search for an outdoors position for.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>15</td>
<td>The x and z range to search for an outdoors position for.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.500000</td>
<td>The movement speed modifier to apply to the entity while it is moving outdoors.</br></td>
</tr>
<tr>
<td>timeout_cooldown</td>
<td>Decimal</td>
<td>8.000000</td>
<td>The cooldown time in seconds before the goal can be reused after pathfinding fails</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_through_village">minecraft:behavior.move_through_village</p></h2>

<p>Can only be used by Villagers. Allows the villagers to create paths around the village.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>only_at_night</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will only move through the village during night time</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_block">minecraft:behavior.move_to_block</p></h2>

<p>Allows mob to move towards a block.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>on_reach</td>
<td>Trigger</td>
<td></td>
<td>Event to run on block reached.</br></td>
</tr>
<tr>
<td>on_stay_completed</td>
<td>Trigger</td>
<td></td>
<td>Event to run on completing a stay of stay_duration at the block.</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>The height in blocks that the mob will look for the block.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks that the mob will look for the block.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>start_chance</td>
<td>Decimal</td>
<td>1.0</td>
<td>Chance to start the behavior (applied after each random tick_interval).</br></td>
</tr>
<tr>
<td>stay_duration</td>
<td>Decimal</td>
<td>0.0</td>
<td>Number of ticks needed to complete a stay at the block.</br></td>
</tr>
<tr>
<td>target_blocks</td>
<td>List</td>
<td></td>
<td>Block types to move to.</br></td>
</tr>
<tr>
<td>target_offset</td>
<td>Vector [a, b, c]</td>
<td>[0, 0, 0]</td>
<td>Offset to add to the selected target position.</br></td>
</tr>
<tr>
<td>target_selection_method</td>
<td>String</td>
<td>nearest</td>
<td>Kind of block to find fitting the specification. Valid values are "random" and "nearest".</br></td>
</tr>
<tr>
<td>tick_interval</td>
<td>Integer</td>
<td>20</td>
<td>Average interval in ticks to try to run this behavior.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_land">minecraft:behavior.move_to_land</p></h2>

<p>Allows the mob to move back onto land when in water.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>10</td>
<td>The number of blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks the mob will look for land to move towards</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for land to move towards</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_lava">minecraft:behavior.move_to_lava</p></h2>

<p>Allows the mob to move back into lava when on land.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>10</td>
<td>The number of blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks the mob will look for lava to move towards</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for lava to move towards</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_liquid">minecraft:behavior.move_to_liquid</p></h2>

<p>Allows the mob to move into a liquid when on land.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>material_type</td>
<td>String</td>
<td>Any</td>
<td>The material type of the liquid block to find. Valid values are "Any", "Water", and "Lava".</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>10</td>
<td>The number of blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks the mob will look for the liquid block to move towards</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for the liquid block to move towards</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_poi">minecraft:behavior.move_to_poi</p></h2>

<p>Allows the mob to move to a POI if able to</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>poi_type</td>
<td>String</td>
<td></td>
<td>Tells the goal what POI type it should be looking for</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_random_block">minecraft:behavior.move_to_random_block</p></h2>

<p>Allows mob to move towards a random block.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>block_distance</td>
<td>Decimal</td>
<td>16.0</td>
<td>Defines the distance from the mob, in blocks, that the block to move to will be chosen.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Defines the distance in blocks the mob has to be from the block for the movement to be finished.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_village">minecraft:behavior.move_to_village</p></h2>

<p>Allows the mob to move into a random location within a village.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks to search for villages. If <= 0, find the closest village regardless of distance.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_to_water">minecraft:behavior.move_to_water</p></h2>

<p>Allows the mob to move back into water when on land.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_count</td>
<td>Integer</td>
<td>10</td>
<td>The number of blocks each tick that the mob will check within its search range and height for a valid block to move to. A value of 0 will have the mob check every block within range in one tick</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks the mob will look for water to move towards</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for water to move towards</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_towards_dwelling_restriction (See JSON Schema since 1.26.0)">minecraft:behavior.move_towards_dwelling_restriction (See JSON Schema since 1.26.0)</p></h2>

<p>Allows entities with the "minecraft:dweller" component to move toward their Village area that the entity should be restricted to.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>This multiplier modifies the entity's speed when moving towards its restriction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_towards_home_restriction (See JSON Schema since 1.26.0)">minecraft:behavior.move_towards_home_restriction (See JSON Schema since 1.26.0)</p></h2>

<p></br>		Allows entities with a "minecraft:home" component to move towards their home position. </br>		If "restriction_radius" is set, entities will be able to run this behavior only if outside of it.</br>	</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>This multiplier modifies the entity's speed when moving towards its restriction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.move_towards_target">minecraft:behavior.move_towards_target</p></h2>

<p>Allows mob to move towards its current target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Defines the radius in blocks that the mob tries to be from the target. A value of 0 means it tries to occupy the same block as the target</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.nap">minecraft:behavior.nap</p></h2>

<p>Allows mobs to occassionally stop and take a nap under certain conditions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_max</td>
<td>Decimal</td>
<td>0.0</td>
<td>Maximum time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>cooldown_min</td>
<td>Decimal</td>
<td>0.0</td>
<td>Minimum time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>mob_detect_dist</td>
<td>Decimal</td>
<td>6.0</td>
<td>The block distance in x and z that will be checked for mobs that this mob detects</br></td>
</tr>
<tr>
<td>mob_detect_height</td>
<td>Decimal</td>
<td>6.0</td>
<td>The block distance in y that will be checked for mobs that this mob detects</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.nearest_attackable_target (See JSON Schema since 1.26.0)">minecraft:behavior.nearest_attackable_target (See JSON Schema since 1.26.0)</p></h2>

<p>Allows an entity to attack the closest target within a given subset of specific target types.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_interval</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Time range (in seconds) between searching for an attack target, range is in (0, "attack_interval"]. Only used if "attack_interval" is greater than 0, otherwise "scan_interval" is used.</br></td>
</tr>
<tr>
<td>attack_owner</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity can attack its owner.</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>Minecraft Filter</td>
<td></td>
<td>Filters which types of targets are valid for this entity.</br></td>
</tr>
<tr>
<td>must_reach</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity requires a path to the target.</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>Determines if target-validity requires this entity to be in range only, or both in range and in sight.</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Time (in seconds) the target must not be seen by this entity to become invalid. Used only if "must_see" is true.</br></td>
</tr>
<tr>
<td>persist_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time (in seconds) this entity can continue attacking the target after the target is no longer valid.</br></td>
</tr>
<tr>
<td>reselect_targets</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the attacking entity to update the nearest target, otherwise a target is only reselected after each "scan_interval" or "attack_interval".</br></td>
</tr>
<tr>
<td>scan_interval</td>
<td>Integer</td>
<td>10</td>
<td>If "attack_interval" is 0 or isn't declared, then between attacks: scanning for a new target occurs every amount of ticks equal to "scan_interval", minimum value is 1. Values under 10 can affect performance.</br></td>
</tr>
<tr>
<td>set_persistent</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the actor to be set to persist upon targeting a player</br></td>
</tr>
<tr>
<td>target_acquisition_probability</td>
<td>Decimal</td>
<td>1.00</td>
<td>Probability (0.0 to 1.0) that this entity will accept a found target. Checked each time a valid target is found during scanning. </br></td>
</tr>
<tr>
<td>target_invisible_multiplier</td>
<td>Decimal</td>
<td>0.70</td>
<td>Multiplied with the target's armor coverage percentage to modify "max_dist" when detecting an invisible target.</br></td>
</tr>
<tr>
<td>target_search_height</td>
<td>Decimal</td>
<td>-1.00</td>
<td>Maximum vertical target-search distance, if it's greater than the target type's "max_dist". A negative value defaults to "entity_types" greatest "max_dist".</br></td>
</tr>
<tr>
<td>target_sneak_visibility_multiplier</td>
<td>Decimal</td>
<td>0.80</td>
<td>Multiplied with the target type's "max_dist" when trying to detect a sneaking target.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Maximum distance this entity can be from the target when following it, otherwise the target becomes invalid. This value is only used if the entity doesn't declare "minecraft:follow_range".</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.nearest_prioritized_attackable_target">minecraft:behavior.nearest_prioritized_attackable_target</p></h2>

<p>Allows the mob to check for and pursue the nearest valid target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_interval</td>
<td>Integer</td>
<td>0</td>
<td>Time in seconds before selecting a target</br></td>
</tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types that this mob considers valid targets</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>must_reach</td>
<td>Boolean</td>
<td>false</td>
<td>If true, only entities that this mob can path to can be selected as targets</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, only entities in this mob's viewing range can be selected as targets</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>persist_time</td>
<td>Decimal</td>
<td>0.0f</td>
<td>Time in seconds for a valid target to stay targeted when it becomes and invalid target.</br></td>
</tr>
<tr>
<td>priority</td>
<td>Integer</td>
<td>0</td>
<td>Specifies the priority in which filtered enemy types should be attacked. Lower number means higher priority.</br></td>
</tr>
<tr>
<td>reselect_targets</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the target will change to the current closest entity whenever a different entity is closer</br></td>
</tr>
<tr>
<td>scan_interval</td>
<td>Integer</td>
<td>10</td>
<td>How many ticks to wait between scanning for a target.</br></td>
</tr>
<tr>
<td>set_persistent</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the actor to be set to persist upon targeting a player</br></td>
</tr>
<tr>
<td>target_search_height</td>
<td>Decimal</td>
<td>-1.0f</td>
<td>Height in blocks to search for a target mob. -1.0f means the height does not matter.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks that the target can be within to launch an attack</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.ocelot_sit_on_block">minecraft:behavior.ocelot_sit_on_block</p></h2>

<p>Allows to mob to be able to sit in place like the ocelot.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.ocelotattack (See JSON Schema since 1.26.10)">minecraft:behavior.ocelotattack (See JSON Schema since 1.26.10)</p></h2>

<p>Allows an entity to attack by sneaking and pouncing.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>1</td>
<td>Time (in seconds) between attacks.</br></td>
</tr>
<tr>
<td>max_distance</td>
<td>Decimal</td>
<td>15</td>
<td>Max distance from the target, this entity will use this attack behavior.</br></td>
</tr>
<tr>
<td>max_sneak_range</td>
<td>Decimal</td>
<td>15</td>
<td>Max distance from the target, this entity starts sneaking.</br></td>
</tr>
<tr>
<td>max_sprint_range</td>
<td>Decimal</td>
<td>4</td>
<td>Max distance from the target, this entity starts sprinting (sprinting takes priority over sneaking).</br></td>
</tr>
<tr>
<td>reach_multiplier</td>
<td>Decimal</td>
<td>2</td>
<td>Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.</br></td>
</tr>
<tr>
<td>sneak_speed_multiplier</td>
<td>Decimal</td>
<td>0.6</td>
<td>Modifies the attacking entity's movement speed while sneaking.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.33</td>
<td>Modifies the attacking entity's movement speed while sprinting.</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>0.8</td>
<td>Modifies the attacking entity's movement speed when not sneaking or sprinting, but still within attack range.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.offer_flower (See JSON Schema since 1.26.10)">minecraft:behavior.offer_flower (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the mob to offer a flower to another mob with the minecraft:take_flower behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>chance_to_start</td>
<td>Decimal</td>
<td>0.00</td>
<td>Percent chance that the mob will start this goal from 0.0 to 1.0 (where 1.0 = 100%).</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
<tr>
<td>max_head_rotation_y</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
<tr>
<td>max_offer_flower_duration</td>
<td>Decimal</td>
<td>20.00</td>
<td>The max amount of time (in seconds) that the mob will offer the flower for before exiting the Goal.</br></td>
</tr>
<tr>
<td>max_rotation_x</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>search_area</td>
<td>Vector [a, b, c]</td>
<td>[6, 2, 6]</td>
<td>The dimensions of the AABB used to search for a potential mob to offer flower to.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.open_door">minecraft:behavior.open_door</p></h2>

<p>Allows the mob to open doors. Requires the mob to be able to path through doors, otherwise the mob won't even want to try opening them.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>close_door_after</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will close the door after opening it and going through it</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.owner_hurt_by_target">minecraft:behavior.owner_hurt_by_target</p></h2>

<p>Allows the mob to target another mob that hurts their owner.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types that this mob can target if they hurt their owner</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.owner_hurt_target">minecraft:behavior.owner_hurt_target</p></h2>

<p>Allows the mob to target a mob that is hurt by their owner.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types that this entity can target if the potential target is hurt by this mob's owner</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.panic">minecraft:behavior.panic</p></h2>

<p>Allows the mob to enter the panic state, which makes it run around and away from the damage source that made it enter this state.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>damage_sources</td>
<td>List</td>
<td>[campfire, fire, fire_tick, freezing, lava, lightning, magma, soul_campfire, temperature, entity_attack, entity_explosion, fireworks, magic, projectile, ram_attack, sonic_boom, wither, mace_smash]</td>
<td>The list of Entity Damage Sources that will cause this mob to panic</br></td>
</tr>
<tr>
<td>force</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this mob will not stop panicking until it can't move anymore or the goal is removed from it</br></td>
</tr>
<tr>
<td>ignore_mob_damage</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will not panic in response to damage from other mobs. This overrides the damage types in "damage_sources"</br></td>
</tr>
<tr>
<td>prefer_water</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will prefer water over land</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.pet_sleep_with_owner">minecraft:behavior.pet_sleep_with_owner</p></h2>

<p>Allows the pet mob to move onto a bed with its owner while sleeping.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks from the owner the pet can be to sleep with owner.</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks from the owner the pet can be to sleep with owner.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.pickup_items">minecraft:behavior.pickup_items</p></h2>

<p>Allows the mob to pick up items on the ground.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_pickup_any_item</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob can pickup any item</br></td>
</tr>
<tr>
<td>can_pickup_to_hand_or_equipment</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob can pickup items to its hand or armor slots</br></td>
</tr>
<tr>
<td>excluded_items</td>
<td>List</td>
<td></td>
<td>List of items this mob will not pick up</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>0.0</td>
<td>Maximum distance this mob will look for items to pick up</br></td>
</tr>
<tr>
<td>on_pickup_item_end</td>
<td>Trigger</td>
<td></td>
<td>Event to run when this mob either finishes or loses interest in picking up an item</br></td>
</tr>
<tr>
<td>on_pickup_item_start</td>
<td>Trigger</td>
<td></td>
<td>Event to run when this mob moves to pick up an item</br></td>
</tr>
<tr>
<td>pickup_based_on_chance</td>
<td>Boolean</td>
<td>false</td>
<td>If true, depending on the difficulty, there is a random chance that the mob may not be able to pickup items</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>track_target</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this mob will chase after the target as long as it's a valid target</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.place_block (See JSON Schema since 1.26.30)">minecraft:behavior.place_block (See JSON Schema since 1.26.30)</p></h2>

<p>Allows the entity to place a block.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>affected_by_griefing_rule</td>
<td>Boolean</td>
<td></td>
<td>If true, whether the goal is affected by the mob griefing game rule.</br></td>
</tr>
<tr>
<td>can_place</td>
<td>Minecraft Filter</td>
<td></td>
<td>Filters for if the entity should try to place its block. Self and Target are set.</br></td>
</tr>
<tr>
<td>chance</td>
<td>Decimal</td>
<td></td>
<td>Chance each tick for the entity to try and place a block.</br></td>
</tr>
<tr>
<td>on_place</td>
<td>Trigger</td>
<td></td>
<td>Trigger ran if the entity does place its block. Self, Target, and Block are set.</br></td>
</tr>
<tr>
<td>placeable_carried_blocks</td>
<td>Array</td>
<td></td>
<td>Block descriptors for which blocks are valid to be placed from the entity's carried item, if empty all blocks are valid.</br></td>
</tr>
<tr>
<td>randomly_placeable_blocks</td>
<td>Array</td>
<td></td>
<td>Weighted block descriptors for which blocks should be randomly placed, if empty the entity will try to place its carried block from placeable_carried_blocks.</br></td>
</tr>
<tr>
<td>xz_range</td>
<td>Range [a, b]</td>
<td></td>
<td>XZ range from which the entity will try and place blocks in.</br></td>
</tr>
<tr>
<td>y_range</td>
<td>Range [a, b]</td>
<td></td>
<td>Y range from which the entity will try and place blocks in.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.play (See JSON Schema since 1.26.10)">minecraft:behavior.play (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the mob to play with other mobs by chasing each other and moving around randomly.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>chance_to_start</td>
<td>Decimal</td>
<td>0.00</td>
<td>Percent chance that the mob will start this goal, from 0 to 1.</br></td>
</tr>
<tr>
<td>follow_distance</td>
<td>Integer</td>
<td>2</td>
<td>The distance (in blocks) that the mob tries to be in range of the friend it's following.</br></td>
</tr>
<tr>
<td>friend_search_area</td>
<td>Vector [a, b, c]</td>
<td>[6, 3, 6]</td>
<td>The dimensions of the AABB used to search for a potential friend to play with.</br></td>
</tr>
<tr>
<td>friend_types</td>
<td>Minecraft Filter</td>
<td></td>
<td>The entity type(s) to consider when searching for a potential friend to play with.</br></td>
</tr>
<tr>
<td>max_play_duration_seconds</td>
<td>Decimal</td>
<td>50.00</td>
<td>The max amount of seconds that the mob will play for before exiting the Goal.</br></td>
</tr>
<tr>
<td>random_pos_search_height</td>
<td>Integer</td>
<td>3</td>
<td>The height (in blocks) that the mob will search within to find a random position position to move to. Must be at least 1.</br></td>
</tr>
<tr>
<td>random_pos_search_range</td>
<td>Integer</td>
<td>16</td>
<td>The distance (in blocks) on ground that the mob will search within to find a random position to move to. Must be at least 1.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.00</td>
<td>Movement speed multiplier of the mob when using this AI Goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.play_dead (See JSON Schema since 1.26.10)">minecraft:behavior.play_dead (See JSON Schema since 1.26.10)</p></h2>

<p>Allows this entity to pretend to be dead to avoid being targeted by attackers.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>apply_regeneration</td>
<td>Boolean</td>
<td>false</td>
<td>Whether the mob will receive the regeneration effect while playing dead.</br></td>
</tr>
<tr>
<td>damage_sources</td>
<td>Enumerator</td>
<td>all</td>
<td>The list of Entity Damage Sources that will cause this mob to play dead.</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1.000000</td>
<td>The amount of time the mob will remain playing dead (in seconds).</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of other triggers that are required for the mob to activate play dead</br></td>
</tr>
<tr>
<td>force_below_health</td>
<td>Integer</td>
<td>0</td>
<td>The amount of health at which damage will cause the mob to play dead.</br></td>
</tr>
<tr>
<td>random_damage_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>The range of damage that may cause the goal to start depending on randomness. Damage taken below the min will never cause the goal to start. Damage taken above the max will always cause the goal to start.</br></td>
</tr>
<tr>
<td>random_start_chance</td>
<td>Decimal</td>
<td>1.000000</td>
<td>The likelihood of this goal starting upon taking damage.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.player_ride_tamed">minecraft:behavior.player_ride_tamed</p></h2>

<p>Allows the mob to be ridden by the player after being tamed.</br><br></p>

<h2><p id="minecraft:behavior.raid_garden">minecraft:behavior.raid_garden</p></h2>

<p>Allows the mob to eat/raid crops out of farms until they are full.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>blocks</td>
<td>List</td>
<td></td>
<td>Blocks that the mob is looking for to eat/raid</br></td>
</tr>
<tr>
<td>eat_delay</td>
<td>Integer</td>
<td>2</td>
<td>Time in seconds between each time it eats/raids</br></td>
</tr>
<tr>
<td>full_delay</td>
<td>Integer</td>
<td>100</td>
<td>Amount of time in seconds before this mob wants to eat/raid again after eating its maximum</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>initial_eat_delay</td>
<td>Integer</td>
<td>0</td>
<td>Time in seconds before starting to eat/raid once it arrives at it</br></td>
</tr>
<tr>
<td>max_to_eat</td>
<td>Integer</td>
<td>6</td>
<td>Maximum number of crops this entity wants to eat/raid. If set to zero or less then it doesn't have a maximum</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>Distance in blocks the mob will look for crops to eat</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.ram_attack (See JSON Schema since 1.26.10)">minecraft:behavior.ram_attack (See JSON Schema since 1.26.10)</p></h2>

<p>Allows this entity to damage a target by using a running attack.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>baby_knockback_modifier</td>
<td>Decimal</td>
<td>0.333333</td>
<td>The modifier to knockback that babies have.</br></td>
</tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[10, 20]</td>
<td>Minimum and maximum cooldown time-range (positive, in seconds) between each attempted ram attack.</br></td>
</tr>
<tr>
<td>knockback_force</td>
<td>Decimal</td>
<td>5.000000</td>
<td>The force of the knockback of the ram attack.</br></td>
</tr>
<tr>
<td>knockback_height</td>
<td>Decimal</td>
<td>0.100000</td>
<td>The height of the knockback of the ram attack.</br></td>
</tr>
<tr>
<td>min_ram_distance</td>
<td>Integer</td>
<td>4</td>
<td>The minimum distance at which the mob can start a ram attack.</br></td>
</tr>
<tr>
<td>on_start</td>
<td>Array</td>
<td></td>
<td>The event to trigger when attacking</br></td>
</tr>
<tr>
<td>pre_ram_sound</td>
<td>String</td>
<td></td>
<td>The sound to play when an entity is about to perform a ram attack.</br></td>
</tr>
<tr>
<td>ram_distance</td>
<td>Integer</td>
<td>7</td>
<td>The distance at which the mob start to run with ram speed.</br></td>
</tr>
<tr>
<td>ram_impact_sound</td>
<td>String</td>
<td></td>
<td>The sound to play when an entity is impacting on a ram attack.</br></td>
</tr>
<tr>
<td>ram_speed</td>
<td>Decimal</td>
<td>2.000000</td>
<td>Sets the entity's speed when charging toward the target.</br></td>
</tr>
<tr>
<td>run_speed</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the entity's speed when running toward the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_breach">minecraft:behavior.random_breach</p></h2>

<p>Allows the mob to randomly break surface of the water.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>xz_dist</td>
<td>Integer</td>
<td>10</td>
<td>Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_dist</td>
<td>Integer</td>
<td>7</td>
<td>Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_fly">minecraft:behavior.random_fly</p></h2>

<p>Allows a mob to randomly fly around.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_land_on_trees</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob can stop flying and land on a tree instead of the ground</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>xz_dist</td>
<td>Integer</td>
<td>10</td>
<td>Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_dist</td>
<td>Integer</td>
<td>7</td>
<td>Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_hover">minecraft:behavior.random_hover</p></h2>

<p>Allows the mob to hover around randomly, close to the surface</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>hover_height</td>
<td>Range [a, b]</td>
<td></td>
<td>The height above the surface which the mob will try to maintain</br></td>
</tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>xz_dist</td>
<td>Integer</td>
<td>10</td>
<td>Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_dist</td>
<td>Integer</td>
<td>7</td>
<td>Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_offset</td>
<td>Decimal</td>
<td>0.0</td>
<td>Height in blocks to add to the selected target position</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_look_around">minecraft:behavior.random_look_around</p></h2>

<p>Allows the mob to randomly look around.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>look_time</td>
<td>Range [a, b]</td>
<td>[2, 4]</td>
<td>The range of time in seconds the mob will stay looking in a random direction before looking elsewhere</br></td>
</tr>
<tr>
<td>max_angle_of_view_horizontal</td>
<td>Integer</td>
<td>30</td>
<td>The rightmost angle a mob can look at on the horizontal plane with respect to its initial facing direction.</br></td>
</tr>
<tr>
<td>min_angle_of_view_horizontal</td>
<td>Integer</td>
<td>-30</td>
<td>The leftmost angle a mob can look at on the horizontal plane with respect to its initial facing direction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_look_around_and_sit">minecraft:behavior.random_look_around_and_sit</p></h2>

<p>Allows the mob to randomly sit and look around for a duration. Note: Must have a sitting animation set up to use this.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>continue_if_leashed</td>
<td>Boolean</td>
<td>false</td>
<td>If the goal should continue to be used as long as the mob is leashed.</br></td>
</tr>
<tr>
<td>continue_sitting_on_reload</td>
<td>Boolean</td>
<td>false</td>
<td>The mob will stay sitting on reload.</br></td>
</tr>
<tr>
<td>max_angle_of_view_horizontal</td>
<td>Decimal</td>
<td>30.0</td>
<td>The rightmost angle a mob can look at on the horizontal plane with respect to its initial facing direction.</br></td>
</tr>
<tr>
<td>max_look_count</td>
<td>Integer</td>
<td>2</td>
<td>The max amount of unique looks a mob will have while looking around.</br></td>
</tr>
<tr>
<td>max_look_time</td>
<td>Integer</td>
<td>40</td>
<td>The max amount of time (in ticks) a mob will stay looking at a direction while looking around.</br></td>
</tr>
<tr>
<td>min_angle_of_view_horizontal</td>
<td>Decimal</td>
<td>-30.0</td>
<td>The leftmost angle a mob can look at on the horizontal plane with respect to its initial facing direction.</br></td>
</tr>
<tr>
<td>min_look_count</td>
<td>Integer</td>
<td>1</td>
<td>The min amount of unique looks a mob will have while looking around.</br></td>
</tr>
<tr>
<td>min_look_time</td>
<td>Integer</td>
<td>20</td>
<td>The min amount of time (in ticks) a mob will stay looking at a direction while looking around.</br></td>
</tr>
<tr>
<td>probability</td>
<td>Decimal</td>
<td>0.02</td>
<td>The probability of randomly looking around/sitting.</br></td>
</tr>
<tr>
<td>random_look_around_cooldown</td>
<td>Integer</td>
<td>0</td>
<td>The cooldown in seconds before the goal can be used again.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_search_and_dig (See JSON Schema since 1.26.10)">minecraft:behavior.random_search_and_dig (See JSON Schema since 1.26.10)</p></h2>

<p>Allows this entity to locate a random target block that it can path find to. Once found, the entity will move towards it and dig up an item. [Default target block types: Dirt, Grass, Podzol, DirtWithRoots, MossBlock, Mud, MuddyMangroveRoots].</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[0.000000, 0.000000]</td>
<td>Goal cooldown range in seconds.</br></td>
</tr>
<tr>
<td>digging_duration_range</td>
<td>Range [a, b]</td>
<td>[8.000000, 10.000000]</td>
<td>Digging duration in seconds.</br></td>
</tr>
<tr>
<td>find_valid_position_retries</td>
<td>Integer</td>
<td>5</td>
<td>Amount of retries to find a valid target position within search range.</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>1.500000</td>
<td>Distance in blocks within the entity to considers it has reached it's target position.</br></td>
</tr>
<tr>
<td>item_table</td>
<td>String</td>
<td></td>
<td>File path relative to the resource pack root for items to spawn list (loot table format).</br></td>
</tr>
<tr>
<td>on_digging_start</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the goal ends searching has begins digging.</br></td>
</tr>
<tr>
<td>on_fail_during_digging</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the goal failed while in digging state.</br></td>
</tr>
<tr>
<td>on_fail_during_searching</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the goal failed while in searching state.</br></td>
</tr>
<tr>
<td>on_item_found</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the goal find a item.</br></td>
</tr>
<tr>
<td>on_searching_start</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the goal starts searching.</br></td>
</tr>
<tr>
<td>on_success</td>
<td>Trigger</td>
<td></td>
<td>Event to run when searching and digging has ended.</br></td>
</tr>
<tr>
<td>search_range_xz</td>
<td>Integer</td>
<td>10</td>
<td>Width and length of the volume around the entity used to find a valid target position</br></td>
</tr>
<tr>
<td>search_range_y</td>
<td>Integer</td>
<td>7</td>
<td>Height of the volume around the entity used to find a valid target position</br></td>
</tr>
<tr>
<td>spawn_item_after_seconds</td>
<td>Decimal</td>
<td>0.000000</td>
<td>Digging duration before spawning item in seconds.</br></td>
</tr>
<tr>
<td>spawn_item_pos_offset</td>
<td>Decimal</td>
<td>0.000000</td>
<td>Distance to offset the item's spawn location in the direction the mob is facing.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Searching movement speed multiplier.</br></td>
</tr>
<tr>
<td>target_blocks</td>
<td>Array</td>
<td></td>
<td>List of target block types the goal will look to dig on. Overrides the default list.</br></td>
</tr>
<tr>
<td>target_dig_position_offset</td>
<td>Decimal</td>
<td>2.250000</td>
<td>Dig target position offset from the feet position of the mob in their facing direction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_sitting">minecraft:behavior.random_sitting</p></h2>

<p>Allows the mob to randomly sit for a duration.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>min_sit_time</td>
<td>Decimal</td>
<td>10</td>
<td>The minimum amount of time in seconds before the mob can stand back up</br></td>
</tr>
<tr>
<td>start_chance</td>
<td>Decimal</td>
<td>0.1</td>
<td>This is the chance that the mob will start this goal, from 0 to 1</br></td>
</tr>
<tr>
<td>stop_chance</td>
<td>Decimal</td>
<td>0.3</td>
<td>This is the chance that the mob will stop this goal, from 0 to 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_stroll">minecraft:behavior.random_stroll</p></h2>

<p>Allows a mob to randomly stroll around.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>xz_dist</td>
<td>Integer</td>
<td>10</td>
<td>Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_dist</td>
<td>Integer</td>
<td>7</td>
<td>Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.random_swim">minecraft:behavior.random_swim</p></h2>

<p>Allows an entity to randomly move through water</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_surface</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will avoid surface water blocks by swimming below them</br></td>
</tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>xz_dist</td>
<td>Integer</td>
<td>10</td>
<td>Distance in blocks on ground that the mob will look for a new spot to move to. Must be at least 1</br></td>
</tr>
<tr>
<td>y_dist</td>
<td>Integer</td>
<td>7</td>
<td>Distance in blocks that the mob will look up or down for a new spot to move to. Must be at least 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.ranged_attack (See JSON Schema since 1.26.40)">minecraft:behavior.ranged_attack (See JSON Schema since 1.26.40)</p></h2>

<p>Allows an entity to attack by using ranged shots. "charge_shoot_trigger" must be greater than 0 to enable charged up burst-shot attacks. Requires minecraft:shooter to define projectile behaviour.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_interval</td>
<td>Decimal</td>
<td>0</td>
<td>Alternative to "attack_interval_min" & "attack_interval_max". Consistent reload-time (in seconds), when not using a charged shot. Does not scale with target-distance.</br></td>
</tr>
<tr>
<td>attack_interval_max</td>
<td>Decimal</td>
<td>0</td>
<td>Maximum bound for reload-time range (in seconds), when not using a charged shot. Reload-time range scales with target-distance.</br></td>
</tr>
<tr>
<td>attack_interval_min</td>
<td>Decimal</td>
<td>0</td>
<td>Minimum bound for reload-time range (in seconds), when not using a charged shot. Reload-time range scales with target-distance.</br></td>
</tr>
<tr>
<td>attack_radius</td>
<td>Decimal</td>
<td>0</td>
<td>Minimum distance to target before this entity will attempt to shoot.</br></td>
</tr>
<tr>
<td>attack_radius_min</td>
<td>Decimal</td>
<td>0</td>
<td>Minimum distance the target can be for this mob to fire. If the target is closer, this mob will move first before firing</br></td>
</tr>
<tr>
<td>burst_interval</td>
<td>Decimal</td>
<td>0</td>
<td>Time (in seconds) between each individual shot when firing a burst of shots from a charged up attack.</br></td>
</tr>
<tr>
<td>burst_shots</td>
<td>Integer</td>
<td>1</td>
<td>Number of shots fired every time the attacking entity uses a charged up attack.</br></td>
</tr>
<tr>
<td>charge_charged_trigger</td>
<td>Decimal</td>
<td>0</td>
<td>Time (in seconds, then add "charge_shoot_trigger"), before a charged up attack is done charging. Charge-time decays while target is not in sight.</br></td>
</tr>
<tr>
<td>charge_shoot_trigger</td>
<td>Decimal</td>
<td>0</td>
<td>Amount of time (in seconds, then doubled) a charged shot must be charging before reloading burst shots. Charge-time decays while target is not in sight.</br></td>
</tr>
<tr>
<td>ranged_fov</td>
<td>Decimal</td>
<td>90</td>
<td>Field of view (in degrees) when using sensing to detect a target for attack.</br></td>
</tr>
<tr>
<td>set_persistent</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the actor to be set to persist upon targeting a player</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>During attack behavior, this multiplier modifies the entity's speed when moving toward the target.</br></td>
</tr>
<tr>
<td>swing</td>
<td>Boolean</td>
<td>false</td>
<td>If a swing animation (using variable.attack_time) exists, this causes the actor to swing their arm(s) upon firing the ranged attack.</br></td>
</tr>
<tr>
<td>target_in_sight_time</td>
<td>Decimal</td>
<td>1</td>
<td>Minimum amount of time (in seconds) the attacking entity needs to see the target before moving toward it.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.receive_love">minecraft:behavior.receive_love</p></h2>

<p>Allows the villager to stop so another villager can breed with it. Can only be used by a Villager.</br><br></p>

<h2><p id="minecraft:behavior.restrict_open_door">minecraft:behavior.restrict_open_door</p></h2>

<p>Allows the mob to stay indoors during night time.</br><br></p>

<h2><p id="minecraft:behavior.restrict_sun">minecraft:behavior.restrict_sun</p></h2>

<p>Allows the mob to automatically start avoiding the sun when its a clear day out.</br><br></p>

<h2><p id="minecraft:behavior.rise_to_liquid_level">minecraft:behavior.rise_to_liquid_level</p></h2>

<p>Allows the mob to stay at a certain level when in liquid.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>liquid_y_offset</td>
<td>Decimal</td>
<td>0.0</td>
<td>Target distance down from the liquid surface. i.e. Positive values move the target Y down.</br></td>
</tr>
<tr>
<td>rise_delta</td>
<td>Decimal</td>
<td>0.0</td>
<td>Movement up in Y per tick when below the liquid surface.</br></td>
</tr>
<tr>
<td>sink_delta</td>
<td>Decimal</td>
<td>0.0</td>
<td>Movement down in Y per tick when above the liquid surface.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.roar (See JSON Schema since 1.21.110)">minecraft:behavior.roar (See JSON Schema since 1.21.110)</p></h2>

<p>Allows this entity to roar at another entity based on data in minecraft:anger_level. Once the anger threshold specified in minecraft:anger_level has been reached, this entity will roar for the specified amount of time, look at the other entity, apply anger boost towards it, and finally target it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time to roar for.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.roll">minecraft:behavior.roll</p></h2>

<p>This allows the mob to roll forward.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>probability</td>
<td>Decimal</td>
<td>[1.0]</td>
<td>The probability that the mob will use the goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.run_around_like_crazy">minecraft:behavior.run_around_like_crazy</p></h2>

<p>Allows the mob to run around aimlessly.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.scared">minecraft:behavior.scared</p></h2>

<p>Allows the a mob to become scared when the weather outside is thundering</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>sound_interval</td>
<td>Integer</td>
<td>0</td>
<td>The interval in which a sound will play when active in a 1/delay chance to kick off</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.send_event">minecraft:behavior.send_event</p></h2>

<p>Allows the mob to send an event to another mob.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cast_duration</td>
<td>Decimal</td>
<td>Total delay of the steps</td>
<td>Time in seconds for the entire event sending process</br></td>
</tr>
<tr>
<td>look_at_target</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will face the entity it sends an event to</br></td>
</tr>
<tr>
<td>sequence</td>
<td>List</td>
<td></td>
<td>List of events to send</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>base_delay</td>
<td>Decimal</td>
<td>0.0</td>
<td>Amount of time in seconds before starting this step</br></td>
</tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to send to the entity</br></td>
</tr>
<tr>
<td>sound_event</td>
<td>String</td>
<td></td>
<td>The sound event to play when this step happens</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.share_items">minecraft:behavior.share_items</p></h2>

<p>Allows the mob to give items it has to others.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entities this mob will share items with</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>0.0</td>
<td>Maximum distance in blocks this mob will look for entities to share items with</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.silverfish_merge_with_stone">minecraft:behavior.silverfish_merge_with_stone</p></h2>

<p>Allows the mob to go into stone blocks like Silverfish do. Currently it can only be used by Silverfish.</br><br></p>

<h2><p id="minecraft:behavior.silverfish_wake_up_friends">minecraft:behavior.silverfish_wake_up_friends</p></h2>

<p>Allows the mob to alert mobs in nearby blocks to come out. Currently it can only be used by Silverfish.</br><br></p>

<h2><p id="minecraft:behavior.skeleton_horse_trap">minecraft:behavior.skeleton_horse_trap</p></h2>

<p>Allows Equine mobs to be Horse Traps and be triggered like them, spawning a lightning bolt and a bunch of horses when a player is nearby. Can only be used by Horses, Mules, Donkeys and Skeleton Horses.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1.0</td>
<td>Amount of time in seconds the trap exists. After this amount of time is elapsed, the trap is removed from the world if it hasn't been activated</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks that the player has to be within to trigger the horse trap</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.sleep">minecraft:behavior.sleep</p></h2>

<p>Allows mobs that own a bed to in a village to move to and sleep in it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_sleep_while_riding</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will be able to use the sleep goal if riding something</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>sleep_collider_height</td>
<td>Decimal</td>
<td>1.0</td>
<td>The height of the mob's collider while sleeping</br></td>
</tr>
<tr>
<td>sleep_collider_width</td>
<td>Decimal</td>
<td>1.0</td>
<td>The width of the mob's collider while sleeping</br></td>
</tr>
<tr>
<td>sleep_y_offset</td>
<td>Decimal</td>
<td>1.0</td>
<td>The y offset of the mob's collider while sleeping</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>timeout_cooldown</td>
<td>Decimal</td>
<td>8.0</td>
<td>The cooldown time in seconds before the goal can be reused after a internal failure or timeout condition</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.slime_attack (See JSON Schema since 1.21.110)">minecraft:behavior.slime_attack (See JSON Schema since 1.21.110)</p></h2>

<p>Causes the entity to grow tired every once in a while, while attacking.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>set_persistent</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the actor to be set to persist upon targeting a player</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>During attack behavior, this multiplier modifies the entity's speed when moving toward the target.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>10</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_rotation</td>
<td>Decimal</td>
<td>10</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.slime_float (See JSON Schema since 1.21.110)">minecraft:behavior.slime_float (See JSON Schema since 1.21.110)</p></h2>

<p>Allow slimes to float in water / lava. Can only be used by Slime and Magma Cubes.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>jump_chance_percentage</td>
<td>Decimal</td>
<td>0.8</td>
<td>Percent chance a slime or magma cube has to jump while in water / lava.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.2</td>
<td>Determines the multiplier the entity's speed is modified by when moving through water / lava.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.slime_keep_on_jumping (See JSON Schema since 1.21.110)">minecraft:behavior.slime_keep_on_jumping (See JSON Schema since 1.21.110)</p></h2>

<p>Allows the entity to continuously jump around like a slime.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>Determines the multiplier this entity's speed is modified by when jumping around.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.slime_random_direction (See JSON Schema since 1.21.110)">minecraft:behavior.slime_random_direction (See JSON Schema since 1.21.110)</p></h2>

<p>Allows the entity to move in random directions like a slime.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>add_random_time_range</td>
<td>Integer</td>
<td>3</td>
<td>Additional time (in whole seconds), chosen randomly in the range of [0, "add_random_time_range"], to add to "min_change_direction_time".</br></td>
</tr>
<tr>
<td>min_change_direction_time</td>
<td>Decimal</td>
<td>2</td>
<td>Constant minimum time (in seconds) to wait before choosing a new direction.</br></td>
</tr>
<tr>
<td>turn_range</td>
<td>Integer</td>
<td>360</td>
<td>Maximum rotation angle range (in degrees) when randomly choosing a new direction.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.snacking">minecraft:behavior.snacking</p></h2>

<p>Allows the mob to take a load off and snack on food that it found nearby.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>items</td>
<td>List</td>
<td></td>
<td>Items that we are interested in snacking on</br></td>
</tr>
<tr>
<td>snacking_cooldown</td>
<td>Decimal</td>
<td>7.5</td>
<td>The cooldown time in seconds before the mob is able to snack again</br></td>
</tr>
<tr>
<td>snacking_cooldown_min</td>
<td>Decimal</td>
<td>0.5f</td>
<td>The minimum time in seconds before the mob is able to snack again</br></td>
</tr>
<tr>
<td>snacking_stop_chance</td>
<td>Decimal</td>
<td>0.0017</td>
<td>This is the chance that the mob will stop snacking, from 0 to 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.sneeze">minecraft:behavior.sneeze</p></h2>

<p>Allows the mob to stop and sneeze possibly startling nearby mobs and dropping an item.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>drop_item_chance</td>
<td>Decimal</td>
<td>1.0</td>
<td>The probability that the mob will drop an item when it sneezes.</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types this mob will startle (cause to jump) when it sneezes.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>loot_table</td>
<td>String</td>
<td></td>
<td>Loot table to select dropped items from.</br></td>
</tr>
<tr>
<td>prepare_sound</td>
<td>String</td>
<td></td>
<td>Sound to play when the sneeze is about to happen.</br></td>
</tr>
<tr>
<td>prepare_time</td>
<td>Decimal</td>
<td>1.0</td>
<td>The time in seconds that the mob takes to prepare to sneeze (while the prepare_sound is playing).</br></td>
</tr>
<tr>
<td>probability</td>
<td>Decimal</td>
<td>0.02</td>
<td>The probability of sneezing. A value of 1.00 is 100%</br></td>
</tr>
<tr>
<td>sound</td>
<td>String</td>
<td></td>
<td>Sound to play when the sneeze occurs.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks that mobs will be startled.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.sniff (See JSON Schema since 1.21.110)">minecraft:behavior.sniff (See JSON Schema since 1.21.110)</p></h2>

<p>Allows this entity to detect the nearest player within "sniffing_radius" and update its "minecraft:suspect_tracking" component state</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[3, 10]</td>
<td>Cooldown range between sniffs in seconds</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1.0</td>
<td>Sniffing duration in seconds</br></td>
</tr>
<tr>
<td>sniffing_radius</td>
<td>Decimal</td>
<td>5.0</td>
<td>Mob detection radius</br></td>
</tr>
<tr>
<td>suspicion_radius_horizontal</td>
<td>Decimal</td>
<td>3.0</td>
<td>Mob suspicion horizontal radius. When a player is within this radius horizontally, the anger level towards that player is increased</br></td>
</tr>
<tr>
<td>suspicion_radius_vertical</td>
<td>Decimal</td>
<td>3.0</td>
<td>Mob suspicion vertical radius. When a player is within this radius vertically, the anger level towards that player is increased</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.sonic_boom (See JSON Schema since 1.21.110)">minecraft:behavior.sonic_boom (See JSON Schema since 1.21.110)</p></h2>

<p>Allows this entity to perform a 'sonic boom' ranged attack</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_cooldown</td>
<td>Decimal</td>
<td>5.00</td>
<td>Cooldown in seconds required after using this attack until the entity can use sonic boom again.</br></td>
</tr>
<tr>
<td>attack_damage</td>
<td>Decimal</td>
<td>30.00</td>
<td>Attack damage of the sonic boom.</br></td>
</tr>
<tr>
<td>attack_range_horizontal</td>
<td>Decimal</td>
<td>15.00</td>
<td>Horizontal range (in blocks) at which the sonic boom can damage the target.</br></td>
</tr>
<tr>
<td>attack_range_vertical</td>
<td>Decimal</td>
<td>20.00</td>
<td>Vertical range (in blocks) at which the sonic boom can damage the target.</br></td>
</tr>
<tr>
<td>attack_sound</td>
<td>String</td>
<td></td>
<td>Sound event for the attack.</br></td>
</tr>
<tr>
<td>charge_sound</td>
<td>String</td>
<td></td>
<td>Sound event for the charge up.</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>0.00</td>
<td>Goal duration in seconds</br></td>
</tr>
<tr>
<td>duration_until_attack_sound</td>
<td>Decimal</td>
<td>1.70</td>
<td>Duration in seconds until the attack sound is played.</br></td>
</tr>
<tr>
<td>knockback_height_cap</td>
<td>Decimal</td>
<td>0.00</td>
<td>Height cap of the attack knockback's vertical delta.</br></td>
</tr>
<tr>
<td>knockback_horizontal_strength</td>
<td>Decimal</td>
<td>0.00</td>
<td>Horizontal strength of the attack's knockback applied to the attack target.</br></td>
</tr>
<tr>
<td>knockback_vertical_strength</td>
<td>Decimal</td>
<td>0.00</td>
<td>Vertical strength of the attack's knockback applied to the attack target.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.00</td>
<td>This multiplier modifies the attacking entity's speed when moving toward the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.squid_dive">minecraft:behavior.squid_dive</p></h2>

<p>Allows the squid to dive down in water. Can only be used by the Squid.</br><br></p>

<h2><p id="minecraft:behavior.squid_flee">minecraft:behavior.squid_flee</p></h2>

<p>Allows the squid to swim away. Can only be used by the Squid.</br><br></p>

<h2><p id="minecraft:behavior.squid_idle">minecraft:behavior.squid_idle</p></h2>

<p>Allows the squid to swim in place idly. Can only be used by the Squid.</br><br></p>

<h2><p id="minecraft:behavior.squid_move_away_from_ground">minecraft:behavior.squid_move_away_from_ground</p></h2>

<p>Allows the squid to move away from ground blocks and back to water. Can only be used by the Squid.</br><br></p>

<h2><p id="minecraft:behavior.squid_out_of_water">minecraft:behavior.squid_out_of_water</p></h2>

<p>Allows the squid to stick to the ground when outside water. Can only be used by the Squid.</br><br></p>

<h2><p id="minecraft:behavior.stalk_and_pounce_on_target">minecraft:behavior.stalk_and_pounce_on_target</p></h2>

<p>Allows a mob to stalk a target, then once within range pounce onto a target, on success the target will be attacked dealing damage defined by the attack component. On failure, the mob will risk getting stuck</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>interest_time</td>
<td>Decimal</td>
<td>2.0</td>
<td>The amount of time the mob will be interested before pouncing. This happens when the mob is within range of pouncing</br></td>
</tr>
<tr>
<td>leap_distance</td>
<td>Decimal</td>
<td>0.8</td>
<td>The distance in blocks the mob jumps in the direction of its target</br></td>
</tr>
<tr>
<td>leap_height</td>
<td>Decimal</td>
<td>0.9</td>
<td>The height in blocks the mob jumps when leaping at its target</br></td>
</tr>
<tr>
<td>max_stalk_dist</td>
<td>Decimal</td>
<td>10.0</td>
<td>The maximum distance away a target can be before the mob gives up on stalking</br></td>
</tr>
<tr>
<td>pounce_max_dist</td>
<td>Decimal</td>
<td>5.0</td>
<td>The maximum distance away from the target in blocks to begin pouncing at the target</br></td>
</tr>
<tr>
<td>set_persistent</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the actor to be set to persist upon targeting a player</br></td>
</tr>
<tr>
<td>stalk_speed</td>
<td>Decimal</td>
<td>1.2</td>
<td>The movement speed in which you stalk your target</br></td>
</tr>
<tr>
<td>strike_dist</td>
<td>Decimal</td>
<td>2.0</td>
<td>The max distance away from the target when landing from the pounce that will still result in damaging the target</br></td>
</tr>
<tr>
<td>stuck_time</td>
<td>Decimal</td>
<td>2.0</td>
<td>The amount of time the mob will be stuck if they fail and land on a block they can be stuck on</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.stay_near_noteblock (See JSON Schema since 1.21.110)">minecraft:behavior.stay_near_noteblock (See JSON Schema since 1.21.110)</p></h2>

<p>The entity will attempt to toss the items from its inventory to a nearby recently played noteblock.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>listen_time</td>
<td>Integer</td>
<td>30</td>
<td>Sets the time an entity should stay near a noteblock after hearing it.</br></td>
</tr>
<tr>
<td>speed</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Sets the entity's speed when moving toward the block.</br></td>
</tr>
<tr>
<td>start_distance</td>
<td>Decimal</td>
<td>10.000000</td>
<td>Sets the distance the entity needs to be away from the block to attempt to start the goal.</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>2.000000</td>
<td>Sets the distance from the block the entity will attempt to reach.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.stay_while_sitting">minecraft:behavior.stay_while_sitting</p></h2>

<p>Allows the mob to stay put while it is in a sitting state instead of doing something else.</br><br></p>

<h2><p id="minecraft:behavior.stomp_attack (See JSON Schema since 1.26.0)">minecraft:behavior.stomp_attack (See JSON Schema since 1.26.0)</p></h2>

<p>Allows an entity to attack using stomp AoE damage behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_once</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to use this attack behavior, only once EVER.</br></td>
</tr>
<tr>
<td>attack_types</td>
<td>String</td>
<td>N/A</td>
<td>Defines the entity types this entity will attack.</br></td>
</tr>
<tr>
<td>can_spread_on_fire</td>
<td>Boolean</td>
<td>false</td>
<td>If the entity is on fire, this allows the entity's target to catch on fire after being hit.</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>1</td>
<td>Cooldown time (in seconds) between attacks.</br></td>
</tr>
<tr>
<td>inner_boundary_time_increase</td>
<td>Decimal</td>
<td>0.25</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_inner_boundary".</br></td>
</tr>
<tr>
<td>max_path_time</td>
<td>Decimal</td>
<td>0.55</td>
<td>Maximum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>min_path_time</td>
<td>Decimal</td>
<td>0.2</td>
<td>Minimum base time (in seconds) to recalculate new attack path to target (before increases applied).</br></td>
</tr>
<tr>
<td>no_damage_range_multiplier</td>
<td>Decimal</td>
<td>2</td>
<td>Multiplied with the final AoE damage range to determine a no damage range. The stomp attack will go on cooldown if target is in this no damage range.</br></td>
</tr>
<tr>
<td>on_attack</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity successfully attacks.</br></td>
</tr>
<tr>
<td>on_kill</td>
<td>Trigger</td>
<td>N/A</td>
<td>Defines the event to trigger when this entity kills the target.</br></td>
</tr>
<tr>
<td>outer_boundary_time_increase</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds) to add to attack path recalculation when the target is beyond the "path_outer_boundary".</br></td>
</tr>
<tr>
<td>path_fail_time_increase</td>
<td>Decimal</td>
<td>0.75</td>
<td>Time (in seconds) to add to attack path recalculation when this entity cannot move along the current path.</br></td>
</tr>
<tr>
<td>path_inner_boundary</td>
<td>Decimal</td>
<td>16</td>
<td>Distance at which to increase attack path recalculation by "inner_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>path_outer_boundary</td>
<td>Decimal</td>
<td>32</td>
<td>Distance at which to increase attack path recalculation by "outer_boundary_tick_increase".</br></td>
</tr>
<tr>
<td>random_stop_interval</td>
<td>Integer</td>
<td>0</td>
<td>This entity will have a 1 in N chance to stop it's current attack, where N = "random_stop_interval".</br></td>
</tr>
<tr>
<td>reach_multiplier</td>
<td>Decimal</td>
<td>2</td>
<td>Used with the base size of the entity to determine minimum target-distance before trying to deal attack damage.</br></td>
</tr>
<tr>
<td>require_complete_path</td>
<td>Boolean</td>
<td>false</td>
<td>Toggles (on/off) the need to have a full path from the entity to the target when using this melee attack behavior.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>This multiplier modifies the attacking entity's speed when moving toward the target.</br></td>
</tr>
<tr>
<td>stomp_range_multiplier</td>
<td>Decimal</td>
<td>2</td>
<td>Multiplied with the base size of the entity to determine stomp AoE damage range.</br></td>
</tr>
<tr>
<td>track_target</td>
<td>Boolean</td>
<td>false</td>
<td>Allows the entity to track the attack target, even if the entity has no sensing.</br></td>
</tr>
<tr>
<td>x_max_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>y_max_head_rotation</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.stomp_turtle_egg">minecraft:behavior.stomp_turtle_egg</p></h2>

<p>Allows this mob to stomp turtle eggs</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>interval</td>
<td>Integer</td>
<td>120</td>
<td>A random value to determine when to randomly move somewhere. This has a 1/interval chance to choose this goal</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>1</td>
<td>Height in blocks the mob will look for turtle eggs to move towards</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks it will look for turtle eggs to move towards</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.stroll_towards_village">minecraft:behavior.stroll_towards_village</p></h2>

<p>Allows the mob to move into a random location within a village within the search range.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the goal again</br></td>
</tr>
<tr>
<td>goal_radius</td>
<td>Decimal</td>
<td>0.5</td>
<td>Distance in blocks within the mob considers it has reached the goal. This is the "wiggle room" to stop the AI from bouncing back and forth trying to reach a specific spot</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Integer</td>
<td>0</td>
<td>The distance in blocks to search for points inside villages. If <= 0, find the closest village regardless of distance.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>start_chance</td>
<td>Decimal</td>
<td>0.1</td>
<td>This is the chance that the mob will start this goal, from 0 to 1</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.summon_entity">minecraft:behavior.summon_entity</p></h2>

<p>Allows the mob to attack the player by summoning other entities.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>summon_choices</td>
<td>List</td>
<td></td>
<td>List of spells for the mob to use to summon entities. Each spell has the following parameters:</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cast_duration</td>
<td>Decimal</td>
<td>Total delay of the steps</td>
<td>Time in seconds the spell casting will take</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds the mob has to wait before using the spell again</br></td>
</tr>
<tr>
<td>do_casting</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the mob will do the casting animations and render spell particles</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td></td>
</tr>
<tr>
<td>max_activation_range</td>
<td>Decimal</td>
<td>32.0</td>
<td>Upper bound of the activation distance in blocks for this spell, must not be negative.</br></td>
</tr>
<tr>
<td>min_activation_range</td>
<td>Decimal</td>
<td>1.0</td>
<td>Lower bound of the activation distance in blocks for this spell, must not be negative.</br></td>
</tr>
<tr>
<td>particle_color</td>
<td>Integer</td>
<td>0</td>
<td>The color of the particles for this spell</br></td>
</tr>
<tr>
<td>sequence</td>
<td>List</td>
<td></td>
<td>List of steps for the spell. Each step has the following parameters:</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>base_delay</td>
<td>Decimal</td>
<td>0.0</td>
<td>Amount of time in seconds to wait before this step starts</br></td>
</tr>
<tr>
<td>delay_per_summon</td>
<td>Decimal</td>
<td>0.0</td>
<td>Amount of time in seconds before each entity is summoned in this step</br></td>
</tr>
<tr>
<td>entity_lifespan</td>
<td>Decimal</td>
<td>-1.0</td>
<td>Amount of time in seconds that the spawned entity will be alive for. A value of -1.0 means it will remain alive for as long as it can</br></td>
</tr>
<tr>
<td>entity_type</td>
<td>String</td>
<td></td>
<td>The entity type of the entities we will spawn in this step</br></td>
</tr>
<tr>
<td>num_entities_spawned</td>
<td>Integer</td>
<td>1</td>
<td>Number of entities that will be spawned in this step</br></td>
</tr>
<tr>
<td>shape</td>
<td>String</td>
<td>line</td>
<td>The base shape of this step. Valid values are circle and line</br></td>
</tr>
<tr>
<td>size</td>
<td>Decimal</td>
<td>1.0</td>
<td>The base size of the entity</br></td>
</tr>
<tr>
<td>sound_event</td>
<td>String</td>
<td></td>
<td>The sound event to play for this step</br></td>
</tr>
<tr>
<td>summon_cap</td>
<td>Integer</td>
<td>0</td>
<td>Maximum number of summoned entities at any given time</br></td>
</tr>
<tr>
<td>summon_cap_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td></td>
</tr>
<tr>
<td>summon_event</td>
<td>String</td>
<td></td>
<td>Event to invoke on each summoned entity on spawn</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the spell. This is where the spell will start (line will start here, circle will be centered here)</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>start_sound_event</td>
<td>String</td>
<td></td>
<td>The sound event to play when using this spell</br></td>
</tr>
<tr>
<td>weight</td>
<td>Decimal</td>
<td>0.0</td>
<td>The weight of this spell. Controls how likely the mob is to choose this spell when casting one</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.swell">minecraft:behavior.swell</p></h2>

<p>Allows the creeper to swell up when a player is nearby. It can only be used by Creepers.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>start_distance</td>
<td>Decimal</td>
<td>10.0</td>
<td>This mob starts swelling when a target is at least this many blocks away</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>2</td>
<td>This mob stops swelling when a target has moved away at least this many blocks</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.swim_idle (See JSON Schema since 1.21.110)">minecraft:behavior.swim_idle (See JSON Schema since 1.21.110)</p></h2>

<p>Allows the entity go idle, if swimming. Entity must be in water.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>idle_time</td>
<td>Decimal</td>
<td>5</td>
<td>Amount of time (in seconds) to stay idle.</br></td>
</tr>
<tr>
<td>success_rate</td>
<td>Decimal</td>
<td>0.1</td>
<td>Percent chance this entity will go idle, 1.0 = 100%.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.swim_up_for_breath (See JSON Schema since 1.21.110)">minecraft:behavior.swim_up_for_breath (See JSON Schema since 1.21.110)</p></h2>

<p>Allows the mob to try to move to air once it is close to running out of its total breathable supply. Requires "minecraft:breathable".</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>material_type</td>
<td>String</td>
<td>water</td>
<td>The material the mob is traveling in. An air block will only be considered valid to move to with a block of this material below it. Options are: "water", "lava", or "any".</br></td>
</tr>
<tr>
<td>search_height</td>
<td>Integer</td>
<td>16</td>
<td>The height (in blocks) above the mob's current position that it will search for a valid air block to move to. If a valid block cannot be found, the mob will move to the position this many blocks above it.</br></td>
</tr>
<tr>
<td>search_radius</td>
<td>Integer</td>
<td>4</td>
<td>The radius (in blocks) around the mob's current position that it will search for a valid air block to move to.</br></td>
</tr>
<tr>
<td>speed_mod</td>
<td>Decimal</td>
<td>1.40</td>
<td>Movement speed multiplier of the mob when using this Goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.swim_wander (See JSON Schema since 1.21.110)">minecraft:behavior.swim_wander (See JSON Schema since 1.21.110)</p></h2>

<p>Allows the entity to wander around while swimming, when not path-finding.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>interval</td>
<td>Decimal</td>
<td>0.00833</td>
<td>Percent chance to start wandering, when not path-finding. 1 = 100%</br></td>
</tr>
<tr>
<td>look_ahead</td>
<td>Decimal</td>
<td>5</td>
<td>Distance to look ahead for obstacle avoidance, while wandering.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>This multiplier modifies the entity's speed when wandering.</br></td>
</tr>
<tr>
<td>wander_time</td>
<td>Decimal</td>
<td>5</td>
<td>Amount of time (in seconds) to wander after wandering behavior was successfully started.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.swim_with_entity (See JSON Schema since 1.26.10)">minecraft:behavior.swim_with_entity (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the entity follow another entity. Both entities must be swimming [ie, in water].</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>catch_up_multiplier</td>
<td>Decimal</td>
<td>2.5</td>
<td>The multiplier this entity's speed is modified by when matching another entity's direction.</br></td>
</tr>
<tr>
<td>catch_up_threshold</td>
<td>Decimal</td>
<td>12</td>
<td>Distance, from the entity being followed, at which this entity will speed up to reach that entity.</br></td>
</tr>
<tr>
<td>chance_to_stop</td>
<td>Decimal</td>
<td>0.0333</td>
<td>Percent chance to stop following the current entity, if they're riding another entity or they're not swimming. 1.0 = 100%</br></td>
</tr>
<tr>
<td>entity_types</td>
<td>Array</td>
<td></td>
<td>Filters which types of entities are valid to follow.</br></td>
</tr>
<tr>
<td>match_direction_threshold</td>
<td>Decimal</td>
<td>2</td>
<td>Distance, from the entity being followed, at which this entity will try to match that entity's direction</br></td>
</tr>
<tr>
<td>search_range</td>
<td>Decimal</td>
<td>20</td>
<td>Radius around this entity to search for another entity to follow.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.5</td>
<td>The multiplier this entity's speed is modified by when trying to catch up to the entity being followed.</br></td>
</tr>
<tr>
<td>state_check_interval</td>
<td>Decimal</td>
<td>0.5</td>
<td>Time (in seconds) between checks to determine if this entity should catch up to the entity being followed or match the direction of the entity being followed.</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>5</td>
<td>Distance, from the entity being followed, at which this entity will stop following that entity.</br></td>
</tr>
<tr>
<td>success_rate</td>
<td>Decimal</td>
<td>0.1</td>
<td>Percent chance to start following another entity, if not already doing so. 1.0 = 100%</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.swoop_attack (See JSON Schema since 1.21.110)">minecraft:behavior.swoop_attack (See JSON Schema since 1.21.110)</p></h2>

<p>Allows an entity to attack using swoop attack behavior; Ideal for use with flying mobs. The behavior ends if the entity has a horizontal collision or gets hit.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>damage_reach</td>
<td>Decimal</td>
<td>0.2</td>
<td>Added to the base size of the entity, to determine the target's maximum allowable distance, when trying to deal attack damage.</br></td>
</tr>
<tr>
<td>delay_range</td>
<td>Range [a, b]</td>
<td>[10, 20]</td>
<td>Minimum and maximum cooldown time-range (in seconds) between each attempted swoop attack.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1</td>
<td>During swoop attack behavior, this determines the multiplier the entity's speed is modified by when moving toward the target.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.take_block (See JSON Schema since 1.26.30)">minecraft:behavior.take_block (See JSON Schema since 1.26.30)</p></h2>

<p>Allows the entity to take a block from the world and carry it around.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>affected_by_griefing_rule</td>
<td>Boolean</td>
<td></td>
<td>If true, whether the goal is affected by the mob griefing game rule.</br></td>
</tr>
<tr>
<td>blocks</td>
<td>Array</td>
<td></td>
<td>Block descriptors for which blocks are valid to be taken by the entity, if empty all blocks are valid.</br></td>
</tr>
<tr>
<td>can_take</td>
<td>Minecraft Filter</td>
<td></td>
<td>Filters for if the entity should try to take a block. Self and Target are set.</br></td>
</tr>
<tr>
<td>chance</td>
<td>Decimal</td>
<td></td>
<td>Chance each tick for the entity to try and take a block.</br></td>
</tr>
<tr>
<td>on_take</td>
<td>Trigger</td>
<td></td>
<td>Trigger ran if the entity does take a block. Self, Target, and Block are set.</br></td>
</tr>
<tr>
<td>requires_line_of_sight</td>
<td>Boolean</td>
<td></td>
<td>If true, whether the entity needs line of sight to the block they are trying to take.</br></td>
</tr>
<tr>
<td>xz_range</td>
<td>Range [a, b]</td>
<td></td>
<td>XZ range from which the entity will try and take blocks from.</br></td>
</tr>
<tr>
<td>y_range</td>
<td>Range [a, b]</td>
<td></td>
<td>Y range from which the entity will try and take blocks from.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.take_flower (See JSON Schema since 1.26.10)">minecraft:behavior.take_flower (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the mob to accept flowers from another mob with the minecraft:offer_flower behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
<tr>
<td>max_head_rotation_y</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the Y-axis, this entity can rotate its head while trying to look at the target.</br></td>
</tr>
<tr>
<td>max_rotation_x</td>
<td>Decimal</td>
<td>30</td>
<td>Maximum rotation (in degrees), on the X-axis, this entity can rotate while trying to look at the target.</br></td>
</tr>
<tr>
<td>max_wait_time</td>
<td>Decimal</td>
<td>20.00</td>
<td>The maximum amount of time (in seconds) for the mob to randomly wait for before taking the flower.</br></td>
</tr>
<tr>
<td>min_distance_to_target</td>
<td>Decimal</td>
<td>2.00</td>
<td>Minimum distance (in blocks) for the entity to be considered having reached its target.</br></td>
</tr>
<tr>
<td>min_wait_time</td>
<td>Decimal</td>
<td>4.00</td>
<td>The minimum amount of time (in seconds) for the mob to randomly wait for before taking the flower.</br></td>
</tr>
<tr>
<td>on_take_flower</td>
<td>Trigger</td>
<td></td>
<td>Event triggered when the entity takes a flower from another entity.</br></td>
</tr>
<tr>
<td>search_area</td>
<td>Vector [a, b, c]</td>
<td>[6, 2, 6]</td>
<td>The dimensions of the AABB used to search for a potential mob to take a flower from.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.50</td>
<td>Movement speed multiplier of the mob when using this AI Goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.teleport_to_owner (See JSON Schema since 1.26.10)">minecraft:behavior.teleport_to_owner (See JSON Schema since 1.26.10)</p></h2>

<p>Allows an entity to teleport to its owner.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>1.00</td>
<td>The time in seconds that must pass for the entity to be able to try to teleport again.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions to be satisfied for the entity to teleport to its owner.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.tempt">minecraft:behavior.tempt</p></h2>

<p>Allows a mob to be tempted by a player holding a specific item. Uses pathfinding for movement.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_get_scared</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob can stop being tempted if the player moves too fast while close to this mob.</br></td>
</tr>
<tr>
<td>can_tempt_vertically</td>
<td>Boolean</td>
<td>false</td>
<td>If true, vertical distance to the player will be considered when tempting.</br></td>
</tr>
<tr>
<td>can_tempt_while_ridden</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob can be tempted even if it has a passenger (i.e. if being ridden).</br></td>
</tr>
<tr>
<td>items</td>
<td>Array</td>
<td>[]</td>
<td>List of items that can tempt the mob.</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>[0.0, 0.0]</td>
<td>Range of random ticks to wait between tempt sounds.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>stop_distance</td>
<td>Decimal</td>
<td>1.5</td>
<td>The distance at which the mob will stop following the player.</br></td>
</tr>
<tr>
<td>tempt_sound</td>
<td>String</td>
<td></td>
<td>Sound to play while the mob is being tempted.</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks this mob can get tempted by a player holding an item they like.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.timer_flag_1 (See JSON Schema since 1.26.0)">minecraft:behavior.timer_flag_1 (See JSON Schema since 1.26.0)</p></h2>

<p>Fires an event when this behavior starts, then waits for a duration before stopping. When stopping due to that timeout or due to being interrupted by another behavior, fires another event. query.timer_flag_1 will return 1.0 on both the client and server when this behavior is running, and 0.0 otherwise.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Goal cooldown range in seconds. If specified, the cooldown will have to elapse even before the goal can be selected for the first time.</br></td>
</tr>
<tr>
<td>duration_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Goal duration range in seconds.</br></td>
</tr>
<tr>
<td>on_end</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal ends.</br></td>
</tr>
<tr>
<td>on_start</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal starts.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.timer_flag_2 (See JSON Schema since 1.26.0)">minecraft:behavior.timer_flag_2 (See JSON Schema since 1.26.0)</p></h2>

<p>Fires an event when this behavior starts, then waits for a duration before stopping. When stopping due to that timeout or due to being interrupted by another behavior, fires another event. query.timer_flag_2 will return 1.0 on both the client and server when this behavior is running, and 0.0 otherwise.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Goal cooldown range in seconds. If specified, the cooldown will have to elapse even before the goal can be selected for the first time.</br></td>
</tr>
<tr>
<td>duration_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Goal duration range in seconds.</br></td>
</tr>
<tr>
<td>on_end</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal ends.</br></td>
</tr>
<tr>
<td>on_start</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal starts.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.timer_flag_3 (See JSON Schema since 1.26.0)">minecraft:behavior.timer_flag_3 (See JSON Schema since 1.26.0)</p></h2>

<p>Fires an event when this behavior starts, then waits for a duration before stopping. When stopping due to that timeout or due to being interrupted by another behavior, fires another event. query.timer_flag_3 will return 1.0 on both the client and server when this behavior is running, and 0.0 otherwise.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Goal cooldown range in seconds. If specified, the cooldown will have to elapse even before the goal can be selected for the first time.</br></td>
</tr>
<tr>
<td>duration_range</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Goal duration range in seconds.</br></td>
</tr>
<tr>
<td>on_end</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal ends.</br></td>
</tr>
<tr>
<td>on_start</td>
<td>Trigger</td>
<td></td>
<td>Event(s) to run when the goal starts.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.trade_interest">minecraft:behavior.trade_interest</p></h2>

<p>Allows the mob to look at a player that is holding a tradable item.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>carried_item_switch_time</td>
<td>Decimal</td>
<td>2.0</td>
<td>The max time in seconds that the trader will hold an item before attempting to switch for a different item that takes the same trade</br></td>
</tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>2.0</td>
<td>The time in seconds before the trader can use this goal again</br></td>
</tr>
<tr>
<td>interest_time</td>
<td>Decimal</td>
<td>45.0</td>
<td>The max time in seconds that the trader will be interested with showing its trade items</br></td>
</tr>
<tr>
<td>remove_item_time</td>
<td>Decimal</td>
<td>1.0</td>
<td>The max time in seconds that the trader will wait when you no longer have items to trade</br></td>
</tr>
<tr>
<td>within_radius</td>
<td>Decimal</td>
<td>0.0</td>
<td>Distance in blocks this mob can be interested by a player holding an item they like</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.trade_with_player (See JSON Schema since 1.26.10)">minecraft:behavior.trade_with_player (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the player to trade with this mob. When the goal starts, it will stop the mob's navigation.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that need to be met for the behavior to start.</br></td>
</tr>
<tr>
<td>max_distance_from_player</td>
<td>Decimal</td>
<td>8.00</td>
<td>The max distance that the mob can be from the player before exiting the goal.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.vex_copy_owner_target">minecraft:behavior.vex_copy_owner_target</p></h2>

<p>Allows the mob to target the same entity its owner is targeting.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entities this mob can copy the owner from</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.vex_random_move">minecraft:behavior.vex_random_move</p></h2>

<p>Allows the mob to move around randomly like the Vex.</br><br></p>

<h2><p id="minecraft:behavior.wither_random_attack_pos_goal">minecraft:behavior.wither_random_attack_pos_goal</p></h2>

<p>Allows the wither to launch random attacks. Can only be used by the Wither Boss.</br><br></p>

<h2><p id="minecraft:behavior.wither_target_highest_damage">minecraft:behavior.wither_target_highest_damage</p></h2>

<p>Allows the wither to focus its attacks on whichever mob has dealt the most damage to it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_types</td>
<td>JSON Object</td>
<td></td>
<td>List of entity types the wither takes into account to find who dealt the most damage to it</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>The amount of time in seconds that the mob has to wait before selecting a target of the same type again</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>max_dist</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance this mob can be away to be a valid choice</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob has to be visible to be a valid choice</br></td>
</tr>
<tr>
<td>must_see_forget_duration</td>
<td>Decimal</td>
<td>3.0</td>
<td>Determines the amount of time in seconds that this mob will look for a target before forgetting about it and looking for a new one when the target isn't visible any more</br></td>
</tr>
<tr>
<td>reevaluate_description</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the mob will stop being targeted if it stops meeting any conditions.</br></td>
</tr>
<tr>
<td>sprint_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the running speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
<tr>
<td>walk_speed_multiplier</td>
<td>Decimal</td>
<td>1.0</td>
<td>Multiplier for the walking speed. A value of 1.0 means the speed is unchanged</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.work (See JSON Schema since 1.26.10)">minecraft:behavior.work (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the NPC to use the POI</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>active_time</td>
<td>Integer</td>
<td>0</td>
<td>The amount of ticks the NPC will stay in their the work location</br></td>
</tr>
<tr>
<td>can_work_in_rain</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity can work when their jobsite POI is being rained on.</br></td>
</tr>
<tr>
<td>goal_cooldown</td>
<td>Integer</td>
<td>0</td>
<td>The amount of ticks the goal will be on cooldown before it can be used again</br></td>
</tr>
<tr>
<td>on_arrival</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the mob reaches their jobsite.</br></td>
</tr>
<tr>
<td>sound_delay_max</td>
<td>Integer</td>
<td>0</td>
<td>The max interval in which a sound will play.</br></td>
</tr>
<tr>
<td>sound_delay_min</td>
<td>Integer</td>
<td>0</td>
<td>The min interval in which a sound will play.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.50</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>work_in_rain_tolerance</td>
<td>Integer</td>
<td>-1</td>
<td>If "can_work_in_rain" is false, this is the maximum number of ticks left in the goal where rain will not interrupt the goal</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:behavior.work_composter (See JSON Schema since 1.26.10)">minecraft:behavior.work_composter (See JSON Schema since 1.26.10)</p></h2>

<p>Allows the NPC to use the composter POI to convert excess seeds into bone meal.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>active_time</td>
<td>Integer</td>
<td>0</td>
<td>The amount of ticks the NPC will stay in their the work location</br></td>
</tr>
<tr>
<td>block_interaction_max</td>
<td>Integer</td>
<td>1</td>
<td>The maximum number of times the mob will interact with the composter.</br></td>
</tr>
<tr>
<td>can_empty_composter</td>
<td>Boolean</td>
<td>true</td>
<td>Determines whether the mob can empty a full composter.</br></td>
</tr>
<tr>
<td>can_fill_composter</td>
<td>Boolean</td>
<td>true</td>
<td>Determines whether the mob can add items to a composter given that it is not full.</br></td>
</tr>
<tr>
<td>can_work_in_rain</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity can work when their jobsite POI is being rained on.</br></td>
</tr>
<tr>
<td>goal_cooldown</td>
<td>Integer</td>
<td>0</td>
<td>The amount of ticks the goal will be on cooldown before it can be used again</br></td>
</tr>
<tr>
<td>items_per_use_max</td>
<td>Integer</td>
<td>20</td>
<td>The maximum number of items which can be added to the composter per block interaction.</br></td>
</tr>
<tr>
<td>min_item_count</td>
<td>Integer</td>
<td>10</td>
<td>Limits the amount of each compostable item the mob can use. Any amount held over this number will be composted if possible</br></td>
</tr>
<tr>
<td>on_arrival</td>
<td>Trigger</td>
<td></td>
<td>Event to run when the mob reaches their jobsite.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>0.50</td>
<td>Movement speed multiplier of the mob when using this AI Goal</br></td>
</tr>
<tr>
<td>use_block_max</td>
<td>Integer</td>
<td>200</td>
<td>The maximum interval in which the mob will interact with the composter.</br></td>
</tr>
<tr>
<td>use_block_min</td>
<td>Integer</td>
<td>100</td>
<td>The minimum interval in which the mob will interact with the composter.</br></td>
</tr>
<tr>
<td>work_in_rain_tolerance</td>
<td>Integer</td>
<td>-1</td>
<td>If "can_work_in_rain" is false, this is the maximum number of ticks left in the goal where rain will not interrupt the goal</br></td>
</tr>
</table>
<br>

<br><br>

<h1><p id="Attributes">Attributes</p></h1>



<h2><p id="minecraft:attack">minecraft:attack</p></h2>

<p>Defines an entity's melee attack and any additional effects on it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>damage</td>
<td>Range [a, b]</td>
<td></td>
<td>Range of the random amount of damage the melee attack deals. A negative value can heal the entity instead of hurting it</br></td>
</tr>
<tr>
<td>effect_amplifier</td>
<td>Integer</td>
<td>0</td>
<td>Amplifier level (potion tier) of the status ailment applied to the damaged entity. Higher values increase the strength of the effect.</br></td>
</tr>
<tr>
<td>effect_duration</td>
<td>Decimal</td>
<td>0.0</td>
<td>Duration in seconds of the status ailment applied to the damaged entity. Can also be "infinite"</br></td>
</tr>
<tr>
<td>effect_name</td>
<td>String</td>
<td></td>
<td>Identifier of the status ailment to apply to an entity attacked by this entity's melee attack</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:spell_effects">minecraft:spell_effects</p></h2>

<p>Defines what mob effects to add and remove to the entity when adding this component.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>add_effects</td>
<td>List</td>
<td></td>
<td>List of effects to add to this entity after adding this component</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>effect</td>
<td>String</td>
<td></td>
<td>Effect to add to this entity. Includes 'duration' in seconds, 'amplifier' level, 'ambient' if it is to be considered an ambient effect, and 'visible' if the effect should be visible</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>remove_effects</td>
<td>String</td>
<td></td>
<td>List of identifiers of effects to be removed from this entity after adding this component</br></td>
</tr>
</table>
<br>

<br><br>

<h1><p id="Built-in Events">Built-in Events</p></h1>



<table>
<tr> <th>Name</th> <th>Description</th> </tr>
<tr>
<td>minecraft:entity_born</td>
<td>Event called on an entity that is spawned through two entities breeding.</br></td>
</tr>
<tr>
<td>minecraft:entity_spawned</td>
<td>Event called on an entity that is placed in the level.</br></td>
</tr>
<tr>
<td>minecraft:entity_transformed</td>
<td>Event called on an entity that transforms into another entity.</br></td>
</tr>
<tr>
<td>minecraft:on_prime</td>
<td>Event called on an entity whose fuse is lit and is ready to explode.</br></td>
</tr>
</table>
<br>

<h1><p id="Components">Components</p></h1>



<br><br>

<h2><p id="minecraft:addrider">minecraft:addrider</p></h2>

<p>Adds a rider to the entity. Requires minecraft:rideable.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>entity_type</td>
<td>String</td>
<td></td>
<td>The entity type that will be riding this entity.</br></td>
</tr>
<tr>
<td>spawn_event</td>
<td>String</td>
<td></td>
<td>The spawn event that will be used when the riding entity is created.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:admire_item">minecraft:admire_item</p></h2>

<p>Causes the mob to ignore attackable targets for a given duration.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown_after_being_attacked</td>
<td>Integer</td>
<td>10</td>
<td>Duration, in seconds, for which mob won't admire items if it was hurt</br></td>
</tr>
<tr>
<td>duration</td>
<td>Integer</td>
<td>10</td>
<td>Duration, in seconds, that the mob admires an item.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:ageable">minecraft:ageable</p></h2>

<p>Adds a timer for the entity to grow up. It can be accelerated by giving the entity the items it likes as defined by feedItems.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>drop_items</td>
<td>List</td>
<td></td>
<td>List of items that the entity drops when it grows up.</br></td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>1200.0</td>
<td>Amount of time before the entity grows up, -1 for always a baby.</br></td>
</tr>
<tr>
<td>feed_items</td>
<td>List</td>
<td></td>
<td>List of items that can be fed to the entity. Includes 'item' for the item name, 'growth' to define how much time it grows up by, and 'result_item' that defines what item the feed item will transform to upon successful interaction (Format: itemName:auxValue).</br></td>
</tr>
<tr>
<td>grow_up</td>
<td>String</td>
<td></td>
<td>Event to run when this entity grows up.</br></td>
</tr>
<tr>
<td>interact_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>List of conditions to meet so that the entity can be fed.</br></td>
</tr>
<tr>
<td>pause_growth_items</td>
<td>List</td>
<td></td>
<td>List of items that can be fed to the entity to pause growth for baby entities.</br></td>
</tr>
<tr>
<td>reset_growth_items</td>
<td>List</td>
<td></td>
<td>List of items that can be used to reset growth for baby entities.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:angry">minecraft:angry</p></h2>

<p>Defines the entity's 'angry' state using a timer.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>angry_sound</td>
<td>String</td>
<td></td>
<td>The sound event to play when the mob is angry</br></td>
</tr>
<tr>
<td>broadcast_anger</td>
<td>Boolean</td>
<td>false</td>
<td>If true, other entities of the same entity definition within the broadcastRange will also become angry</br></td>
</tr>
<tr>
<td>broadcast_anger_on_attack</td>
<td>Boolean</td>
<td>false</td>
<td>If true, other entities of the same entity definition within the broadcastRange will also become angry whenever this mob attacks</br></td>
</tr>
<tr>
<td>broadcast_anger_on_being_attacked</td>
<td>Boolean</td>
<td>false</td>
<td>If true, other entities of the same entity definition within the broadcastRange will also become angry whenever this mob is attacked</br></td>
</tr>
<tr>
<td>broadcast_anger_when_dying</td>
<td>Boolean</td>
<td>true</td>
<td>If false, when this mob is killed it does not spread its anger to other entities of the same entity definition within the broadcastRange</br></td>
</tr>
<tr>
<td>broadcast_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that make this entry in the list valid</br></td>
</tr>
<tr>
<td>broadcast_range</td>
<td>Integer</td>
<td>20</td>
<td>Distance in blocks within which other entities of the same entity definition will become angry</br></td>
</tr>
<tr>
<td>broadcast_targets</td>
<td>List</td>
<td></td>
<td>A list of entity families to broadcast anger to</br></td>
</tr>
<tr>
<td>calm_event</td>
<td>String</td>
<td></td>
<td>Event to run after the number of seconds specified in duration expires (when the entity stops being 'angry')</br></td>
</tr>
<tr>
<td>duration</td>
<td>Integer</td>
<td>25</td>
<td>The amount of time in seconds that the entity will be angry</br></td>
</tr>
<tr>
<td>duration_delta</td>
<td>Integer</td>
<td>0</td>
<td>Variance in seconds added to the duration [-delta, delta]</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Filter out mob types that it should not attack while angry (other Piglins)</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>0</td>
<td>The range of time in seconds to randomly wait before playing the sound again</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:annotation.break_door">minecraft:annotation.break_door</p></h2>

<p>Allows the actor to break doors assuming that that flags set up for the component to use in navigation</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>break_time</td>
<td>Decimal</td>
<td>12.0</td>
<td>The time in seconds required to break through doors.</br></td>
</tr>
<tr>
<td>min_difficulty</td>
<td>String</td>
<td>hard</td>
<td>The minimum difficulty that the world must be on for this entity to break doors.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:area_attack">minecraft:area_attack</p></h2>

<p>A component that does damage to entities that get within range.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cause</td>
<td>String</td>
<td></td>
<td>The type of damage that is applied to entities that enter the damage range.</br></td>
</tr>
<tr>
<td>damage_cooldown</td>
<td>Decimal</td>
<td>0</td>
<td>Attack cooldown (in seconds) for how often this entity can attack a target.</br></td>
</tr>
<tr>
<td>damage_per_tick</td>
<td>Integer</td>
<td>2</td>
<td>How much damage per tick is applied to entities that enter the damage range.</br></td>
</tr>
<tr>
<td>damage_range</td>
<td>Decimal</td>
<td>0.2</td>
<td>How close a hostile entity must be to have the damage applied.</br></td>
</tr>
<tr>
<td>death_message_override</td>
<td>String</td>
<td></td>
<td>A localization key to use as the death message when the area attack kills an entity. If empty, the default death message for the damage cause is used.</br></td>
</tr>
<tr>
<td>entity_filter</td>
<td>Minecraft Filter</td>
<td></td>
<td>The set of entities that are valid to apply the damage to when within range.</br></td>
</tr>
<tr>
<td>play_attack_sound</td>
<td>Boolean</td>
<td>true</td>
<td>If the entity should play their attack sound when attacking a target.</br></td>
</tr>
<tr>
<td>use_self_as_damage_source</td>
<td>Boolean</td>
<td>true</td>
<td>If the entity should use itself as the damage source when attacking a target. If set to `false`, the target entity won't retaliate and its `minecraft:damage_sensor` won't be able to identify the attacker as the damage source.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:attack_cooldown">minecraft:attack_cooldown</p></h2>

<p>Adds a cooldown to a mob. The intention of this cooldown is to be used to prevent the mob from attempting to aquire new attack targets.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack_cooldown_complete_event</td>
<td>Trigger</td>
<td></td>
<td>Event to be run when the cooldown is complete.</br></td>
</tr>
<tr>
<td>attack_cooldown_time</td>
<td>Range [a, b]</td>
<td>[0.00, 1.00]</td>
<td>Amount of time in seconds for the cooldown. Can be specified as a number or a pair of numbers (min and max).</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:block_climber">minecraft:block_climber</p></h2>

<p>Allows the player to detect and maneuver on the scaffolding block.</br><br></p>

<h2><p id="minecraft:block_sensor">minecraft:block_sensor</p></h2>

<p>Fires off a specified event when a block in the block list is broken within the sensor range.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>on_break</td>
<td>List</td>
<td></td>
<td>List of blocks to watch for being broken to fire off a specified event. If a block is in multiple lists, multiple events will fire.</br></td>
</tr>
<tr>
<td>sensor_radius</td>
<td>Decimal</td>
<td>16.00</td>
<td>The maximum radial distance in which a specified block can be detected. The biggest radius is 32.0.</br></td>
</tr>
<tr>
<td>sources</td>
<td>List</td>
<td></td>
<td>List of sources that break the block to listen for. If none are specified, all block breaks will be detected.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:boostable">minecraft:boostable</p></h2>

<p>Defines the conditions and behavior of a rideable entity's boost.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>boost_items</td>
<td>List</td>
<td></td>
<td>List of items that can be used to boost while riding this entity. Each item has the following properties:</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>damage</td>
<td>Integer</td>
<td>1</td>
<td>This is the damage that the item will take each time it is used.</br></td>
</tr>
<tr>
<td>item</td>
<td>String</td>
<td></td>
<td>Name of the item that can be used to boost.</br></td>
</tr>
<tr>
<td>replace_item</td>
<td>String</td>
<td></td>
<td>The item used to boost will become this item once it is used up.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>duration</td>
<td>Decimal</td>
<td>3.00</td>
<td>Time in seconds for the boost.</br></td>
</tr>
<tr>
<td>speed_multiplier</td>
<td>Decimal</td>
<td>1.35</td>
<td>Factor by which the entity's normal speed increases. E.g. 2.0 means go twice as fast. Requires "format_version" of 1.20 or more, otherwise the value 1.35 will be used.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:boss">minecraft:boss</p></h2>

<p>The current state of the boss for updating the boss HUD.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>hud_range</td>
<td>Integer</td>
<td>55</td>
<td>The max distance from the boss at which the boss's health bar is present on the players screen.</br></td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td></td>
<td>The name that will be displayed above the boss's health bar.</br></td>
</tr>
<tr>
<td>should_darken_sky</td>
<td>Boolean</td>
<td>false</td>
<td>Whether the sky should darken in the presence of the boss.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:break_blocks">minecraft:break_blocks</p></h2>

<p>Specifies the blocks that this entity can break as it moves around.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>breakable_blocks</td>
<td>List</td>
<td></td>
<td>A list of the blocks that can be broken as this entity moves around</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:breathable">minecraft:breathable</p></h2>

<p>Defines what blocks this entity can breathe in and gives them the ability to suffocate.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>breathe_blocks</td>
<td>List</td>
<td></td>
<td>List of blocks this entity can breathe in, in addition to the other "breathes" parameters.</br></td>
</tr>
<tr>
<td>breathes_air</td>
<td>Boolean</td>
<td>true</td>
<td>If true, this entity can breathe in air.</br></td>
</tr>
<tr>
<td>breathes_lava</td>
<td>Boolean</td>
<td>true</td>
<td>If true, this entity can breathe in lava.</br></td>
</tr>
<tr>
<td>breathes_solids</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity can breathe in solid blocks.</br></td>
</tr>
<tr>
<td>breathes_water</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity can breathe in water.</br></td>
</tr>
<tr>
<td>generates_bubbles</td>
<td>Boolean</td>
<td>true</td>
<td>If true, this entity will have visible bubbles while in water.</br></td>
</tr>
<tr>
<td>inhale_time</td>
<td>Decimal</td>
<td>0</td>
<td>Time in seconds to recover breath to maximum.</br></td>
</tr>
<tr>
<td>non_breathe_blocks</td>
<td>List</td>
<td></td>
<td>List of blocks this entity can't breathe in, in addition to the other "breathes" parameters.</br></td>
</tr>
<tr>
<td>suffocate_time</td>
<td>Integer</td>
<td>-20</td>
<td>Time in seconds between suffocation damage.</br></td>
</tr>
<tr>
<td>total_supply</td>
<td>Integer</td>
<td>15</td>
<td>Time in seconds the entity can hold its breath.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:breedable">minecraft:breedable</p></h2>

<p>Defines the way an entity can get into the 'love' state. The entity should also have the "minecraft:offspring" component to define how the offspring is created if not using "causes_pregnancy". Runs the "minecraft:entity_born" event on the created offspring.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>allow_sitting</td>
<td>Boolean</td>
<td>false</td>
<td>If true, entities can breed while sitting</br></td>
</tr>
<tr>
<td>breed_cooldown</td>
<td>Decimal</td>
<td>60</td>
<td>Time in seconds before the Entity can breed again.</br></td>
</tr>
<tr>
<td>breed_items</td>
<td>List</td>
<td></td>
<td>The list of items that can be used to get the entity into the 'love' state. Includes 'item' for the item name, and 'result_item' that defines what item the breed item will transform to upon successful interaction (Format: itemName:auxValue).</br></td>
</tr>
<tr>
<td>breeds_with</td>
<td>List</td>
<td></td>
<td>The map of entity definitions this entity can breed with to breeding events that fire on breeding.</br></td>
</tr>
<tr>
<td>causes_pregnancy</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the entity will become pregnant instead of spawning a baby.</br></td>
</tr>
<tr>
<td>environment_requirements</td>
<td>List</td>
<td></td>
<td>The list of nearby block requirements to get the entity into the 'love' state.</br><h5><p id="blocks">blocks</p></h5>

The block types required nearby for the entity to breed.</br><br>

<h5><p id="count">count</p></h5>

The number of the required block types nearby for the entity to breed.</br><br>

<h5><p id="radius">radius</p></h5>

How many blocks radius from the mob's center to search in for the required blocks. Bounded between 0 and 16.</br><br>

</td>
</tr>
<tr>
<td>extra_baby_chance</td>
<td>Decimal</td>
<td>0</td>
<td>Chance that up to 16 babies will spawn between 0.0 and 1.0, where 1.0 is 100%.</br></td>
</tr>
<tr>
<td>love_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The filters to run when attempting to fall in love.</br></td>
</tr>
<tr>
<td>require_full_health</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the entity needs to be at full health before it can breed.</br></td>
</tr>
<tr>
<td>require_tame</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the entities need to be tamed first before they can breed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:bribeable">minecraft:bribeable</p></h2>

<p>Defines the way an entity can get into the 'bribed' state.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>bribe_cooldown</td>
<td>Decimal</td>
<td>2.0</td>
<td>Time in seconds before the Entity can be bribed again.</br></td>
</tr>
<tr>
<td>bribe_items</td>
<td>List</td>
<td></td>
<td>The list of items that can be used to bribe the entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:burns_in_daylight">minecraft:burns_in_daylight</p></h2>

<p>.</br><br></p>

<h2><p id="minecraft:can_join_raid">minecraft:can_join_raid</p></h2>

<p>Specifies if an entity can join a raid.</br><br></p>

<h2><p id="minecraft:celebrate_hunt">minecraft:celebrate_hunt</p></h2>

<p>Specifies hunt celebration behaviour.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>broadcast</td>
<td>Boolean</td>
<td>true</td>
<td>If true, celebration will be broadcasted to other entities in the radius.</br></td>
</tr>
<tr>
<td>celeberation_targets</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions that target of hunt must satisfy to initiate celebration.</br></td>
</tr>
<tr>
<td>celebrate_sound</td>
<td>String</td>
<td></td>
<td>The sound event to play when the mob is celebrating</br></td>
</tr>
<tr>
<td>duration</td>
<td>Integer</td>
<td>4</td>
<td>Duration, in seconds, of celebration</br></td>
</tr>
<tr>
<td>radius</td>
<td>Decimal</td>
<td>16</td>
<td>If broadcast is enabled, specifies the radius in which it will notify other entities for celebration.</br></td>
</tr>
<tr>
<td>sound_interval</td>
<td>Range [a, b]</td>
<td>0</td>
<td>The range of time in seconds to randomly wait before playing the sound again</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:collision_box">minecraft:collision_box</p></h2>

<p>Sets the width and height of the Entity's collision box.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>height</td>
<td>Decimal</td>
<td>1.0</td>
<td>Height of the collision box in blocks. A negative value will be assumed to be 0. Min value is -100000000.000000 Max value is 100000000.000000</br></td>
</tr>
<tr>
<td>width</td>
<td>Decimal</td>
<td>1.0</td>
<td>Width of the collision box in blocks. A negative value will be assumed to be 0. Min value is -100000000.000000 Max value is 100000000.000000</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:combat_regeneration">minecraft:combat_regeneration</p></h2>

<p>Gives Regeneration I and removes Mining Fatigue from the mob that kills the Actor's attack target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>apply_to_family</td>
<td>Boolean</td>
<td>false</td>
<td>Determines if the mob will grant mobs of the same type combat buffs if they kill the target.</br></td>
</tr>
<tr>
<td>apply_to_self</td>
<td>Boolean</td>
<td>false</td>
<td>Determines if the mob will grant itself the combat buffs if it kills the target.</br></td>
</tr>
<tr>
<td>regeneration_duration</td>
<td>Integer</td>
<td>5</td>
<td>The duration in seconds of Regeneration I added to the mob. Can also be set to "infinite"</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:conditional_bandwidth_optimization">minecraft:conditional_bandwidth_optimization</p></h2>

<p>Defines the Conditional Spatial Update Bandwidth Optimizations of this entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>conditional_values</td>
<td>List</td>
<td></td>
<td>The object containing the conditional bandwidth optimization values.</br><h5><p id="conditional_values">conditional_values</p></h5>

Conditions that must be met for these optimization values to be used.</br><br>

<h5><p id="max_dropped_ticks">max_dropped_ticks</p></h5>

In relation to the optimization value, determines the maximum ticks spatial update packets can be not sent.</br><br>

<h5><p id="max_optimized_distance">max_optimized_distance</p></h5>

The maximum distance considered during bandwidth optimizations. Any value below the max is interpolated to find optimization, and any value greater than or equal to this max results in max optimization.</br><br>

<h5><p id="use_motion_prediction_hints">use_motion_prediction_hints</p></h5>

When set to true, smaller motion packets will be sent during drop packet intervals, resulting in the same amount of packets being sent as without optimizations but with much less data being sent. This should be used when actors are travelling very quickly or teleporting to prevent visual oddities.</br><br>

</td>
</tr>
<tr>
<td>default_values</td>
<td>JSON Object</td>
<td></td>
<td>The object containing the default bandwidth optimization values.</br><h5><p id="max_dropped_ticks">max_dropped_ticks</p></h5>

In relation to the optimization value, determines the maximum ticks spatial update packets can be not sent.</br><br>

<h5><p id="max_optimized_distance">max_optimized_distance</p></h5>

The maximum distance considered during bandwidth optimizations. Any value below the max is interpolated to find optimization, and any value greater than or equal to this max results in max optimization.</br><br>

<h5><p id="use_motion_prediction_hints">use_motion_prediction_hints</p></h5>

When set to true, smaller motion packets will be sent during drop packet intervals, resulting in the same amount of packets being sent as without optimizations but with much less data being sent. This should be used when actors are travelling very quickly or teleporting to prevent visual oddities.</br><br>

</td>
</tr>
</table>
<br>

<h2><p id="minecraft:custom_hit_test">minecraft:custom_hit_test</p></h2>

<p>List of hitboxes for melee and ranged hits against the entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>hitboxes</td>
<td>Array</td>
<td></td>
<td>Comma seperated list of hitboxes.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:damage_over_time">minecraft:damage_over_time</p></h2>

<p>Applies defined amount of damage to the entity at specified intervals.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>damage_per_hurt</td>
<td>Integer</td>
<td>1</td>
<td>Amount of damage caused each hurt.</br></td>
</tr>
<tr>
<td>time_between_hurt</td>
<td>Decimal</td>
<td>0.0</td>
<td>Time in seconds between damage.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:damage_sensor">minecraft:damage_sensor</p></h2>

<p>"Defines what events to call when this entity is damaged by specific entities or items.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>triggers</td>
<td>List</td>
<td></td>
<td>List of triggers with the events to call when taking specific kinds of damage."</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cause</td>
<td>String</td>
<td>none</td>
<td>Type of damage that triggers the events.</br></td>
</tr>
<tr>
<td>damage_modifier</td>
<td>Decimal</td>
<td>0.00</td>
<td>A modifier that adds/removes to the base damage received from the specified damage cause. It does not reduce damage to less than 0.</br></td>
</tr>
<tr>
<td>damage_multiplier</td>
<td>Decimal</td>
<td>1.00</td>
<td>A multiplier that modifies the base damage received from the specified damage cause. If "deals_damage" is true the multiplier can only reduce the damage the entity will take to a minimum of 1.</br></td>
</tr>
<tr>
<td>deals_damage</td>
<td>Boolean</td>
<td>yes</td>
<td>Defines how received damage affects the entity:</br>                                          \n- "yes", received damage is applied to the entity and all consequences of the attack occur.</br>                                          \n- "no", entity is unaffected and no side effects from attacking occur.</br>                                          \n- "no_but_side_effects_apply", entity is unaffected, but the side effects of the attack apply. This means that the attacker's weapon loses durability.</br>                                          \n- "no_but_entity_effects_apply", damage is not applied to the entity, but knockback and enchantments are applied and the attacker's weapon is used as normal. The entity does not flash red.</br></td>
</tr>
<tr>
<td>on_damage</td>
<td>JSON Object</td>
<td></td>
<td>Defines which entities the trigger applies to, and which, if any, event to emit when damaged.</br></td>
</tr>
<tr>
<td>on_damage_sound_event</td>
<td>String</td>
<td></td>
<td>Defines what sound to play, if any, when the "on_damage" filters are met.</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:dash_action">minecraft:dash_action</p></h2>

<p>Ability for a rideable entity to dash.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_dash_underwater</td>
<td>Boolean</td>
<td>false</td>
<td>Whether the entity can dash underwater</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Decimal</td>
<td>1.00</td>
<td>The dash cooldown in seconds. Default value is "1.000000".</br></td>
</tr>
<tr>
<td>direction</td>
<td>String</td>
<td>entity</td>
<td>Should the momentum be applied in the direction of the 'entity' or 'passenger'. When 'entity' is used the momentum is applied horizontally according to the direction the entity is looking, using only the entity's yaw. When 'passenger' is used the momentum will be applied in the direction the controlling passenger is looking, using the passenger's pitch and yaw.</br></td>
</tr>
<tr>
<td>horizontal_momentum</td>
<td>Decimal</td>
<td>1.00</td>
<td>Horizontal momentum of the dash.</br></td>
</tr>
<tr>
<td>vertical_momentum</td>
<td>Decimal</td>
<td>1.00</td>
<td>Vertical momentum of the dash.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:despawn">minecraft:despawn</p></h2>

<p>Despawns the Actor when the despawn rules or optional filters evaluate to true.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>despawn_from_chance</td>
<td>Boolean</td>
<td>true</td>
<td>Determines if "min_range_random_chance" is used in the standard despawn rules</br></td>
</tr>
<tr>
<td>despawn_from_distance</td>
<td>JSON Object</td>
<td></td>
<td>Specifies if the "min_distance" and "max_distance" are used in the standard despawn rules.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>max_distance</td>
<td>Integer</td>
<td>128</td>
<td>maximum distance for standard despawn rules to instantly despawn the mob.</br></td>
</tr>
<tr>
<td>min_distance</td>
<td>Integer</td>
<td>32</td>
<td>minimum distance for standard despawn rules to try to despawn the mob.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>despawn_from_inactivity</td>
<td>Boolean</td>
<td>true</td>
<td>Determines if the "min_range_inactivity_timer" is used in the standard despawn rules.</br></td>
</tr>
<tr>
<td>despawn_from_simulation_edge</td>
<td>Boolean</td>
<td>true</td>
<td>Determines if the mob is instantly despawned at the edge of simulation distance in the standard despawn rules.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions that must be satisfied before the Actor is despawned. If a filter is defined then standard despawn rules are ignored.</br></td>
</tr>
<tr>
<td>min_range_inactivity_timer</td>
<td>Integer</td>
<td>30</td>
<td>The amount of time in seconds that the mob must be inactive.</br></td>
</tr>
<tr>
<td>min_range_random_chance</td>
<td>Integer</td>
<td>800</td>
<td>A random chance between 1 and the given value.</br></td>
</tr>
<tr>
<td>remove_child_entities</td>
<td>Boolean</td>
<td>false</td>
<td>If true, all entities linked to this entity in a child relationship (eg. leashed) will also be despawned.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:dimension_bound">minecraft:dimension_bound</p></h2>

<p>Prevents the entity from changing dimension through portals.</br><br></p>

<h2><p id="minecraft:drying_out_timer">minecraft:drying_out_timer</p></h2>

<p>Adds a timer for drying out that will count down and fire 'dried_out_event' or will stop as soon as the entity will get under rain or water and fire 'stopped_drying_out_event'</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>dried_out_event</td>
<td>String</td>
<td></td>
<td>Event to fire when the drying out time runs out.</br></td>
</tr>
<tr>
<td>recover_after_dried_out_event</td>
<td>String</td>
<td></td>
<td>Event to fire when entity was already dried out but received increase in water supply.</br></td>
</tr>
<tr>
<td>stopped_drying_out_event</td>
<td>String</td>
<td></td>
<td>Event to fire when entity stopped drying out, for example got into water or under rain.</br></td>
</tr>
<tr>
<td>total_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Amount of time in seconds to dry out fully.</br></td>
</tr>
<tr>
<td>water_bottle_refill_time</td>
<td>Decimal</td>
<td>0.0</td>
<td>Optional amount of additional time in seconds given by using splash water bottle on entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:entity_armor_equipment_slot_mapping">minecraft:entity_armor_equipment_slot_mapping</p></h2>

<p>It defines to which armor slot an item equipped to 'minecraft:equippable''s second slot should be equipped to. It is automatically applied to all entities for worlds with a version greater than or equal to 1.21.10. For older worlds, 'slot.armor.torso' will be used. It is strongly advised not to explicitly use this component, as no backwards compatibility for it will be provided.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>armor_slot</td>
<td>String</td>
<td></td>
<td>The armor slot an item equipped to 'minecraft:equippable''s second slot should be equipped to. It defaults to 'slot.armor.torso' for entities with a format version prior to 1.21.10, and to 'slot.armor.body' otherwise.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:entity_sensor">minecraft:entity_sensor</p></h2>

<p>A component that owns multiple subsensors, each one firing an event when a set of conditions are met by other entities within the defined range.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>find_players_only</td>
<td>Boolean</td>
<td>false</td>
<td>Limits the search to Players only for all subsensors.</br></td>
</tr>
<tr>
<td>relative_range</td>
<td>Boolean</td>
<td>true</td>
<td>If true the subsensors' range is additive on top of the entity's size.</br></td>
</tr>
<tr>
<td>subsensors</td>
<td>List</td>
<td></td>
<td>The list of subsensors which sense for entities and emit events when all their conditions are met.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>-1</td>
<td>How many seconds should elapse before the subsensor can once again sense for entities. The cooldown is applied on top of the base 1 tick (0.05 seconds) delay. Negative values will result in no cooldown being used.</br></td>
</tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>Event to fire when the conditions are met.</br></td>
</tr>
<tr>
<td>event_filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The set of conditions that must be satisfied to fire the event.</br></td>
</tr>
<tr>
<td>maximum_count</td>
<td>Integer</td>
<td>-1</td>
<td>The maximum number of entities that must pass the filter conditions for the event to send.</br></td>
</tr>
<tr>
<td>minimum_count</td>
<td>Integer</td>
<td>1</td>
<td>The minimum number of entities that must pass the filter conditions for the event to send.</br></td>
</tr>
<tr>
<td>range</td>
<td>Vector [a, b]</td>
<td>[10, 10]</td>
<td>The maximum horizontal and vertical distance another entity can be from this and have the filters checked against it.</br></td>
</tr>
<tr>
<td>require_all</td>
<td>Boolean</td>
<td>false</td>
<td>If true requires all nearby entities to pass the filter conditions for the events to send.</br></td>
</tr>
<tr>
<td>y_offset</td>
<td>Decimal</td>
<td>0</td>
<td>Vertical offset applied to the entity's position when computing the distance from other entities.</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:environment_sensor">minecraft:environment_sensor</p></h2>

<p>Creates a trigger based on environment conditions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>triggers</td>
<td>List</td>
<td></td>
<td>The list of triggers that fire when the environment conditions match the given filter criteria.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:equip_item">minecraft:equip_item</p></h2>

<p>The entity puts on the desired equipment.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>excluded_items</td>
<td>List</td>
<td></td>
<td>List of items that the entity should not equip.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:equippable">minecraft:equippable</p></h2>

<p>Defines an entity's behavior for having items equipped to it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>slots</td>
<td>List</td>
<td></td>
<td>List of slots and the item that can be equipped.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>accepted_items</td>
<td>List</td>
<td></td>
<td>The list of items that can go in this slot.</br></td>
</tr>
<tr>
<td>interact_text</td>
<td>String</td>
<td></td>
<td>Text to be displayed when the entity can be equipped with this item when playing with Touch-screen controls.</br></td>
</tr>
<tr>
<td>item</td>
<td>String</td>
<td></td>
<td>Identifier of the item that can be equipped for this slot.</br></td>
</tr>
<tr>
<td>on_equip</td>
<td>String</td>
<td></td>
<td>Event to trigger when this entity is equipped with this item.</br></td>
</tr>
<tr>
<td>on_unequip</td>
<td>String</td>
<td></td>
<td>Event to trigger when this item is removed from this entity.</br></td>
</tr>
<tr>
<td>slot</td>
<td>Integer</td>
<td>0</td>
<td>The slot number of this slot.</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:exhaustion_values">minecraft:exhaustion_values</p></h2>

<p>Defines how much exhaustion each player action should take.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attack</td>
<td>Decimal</td>
<td>0.1</td>
<td>Amount of exhaustion applied when attacking.</br></td>
</tr>
<tr>
<td>damage</td>
<td>Decimal</td>
<td>0.1</td>
<td>Amount of exhaustion applied when taking damage.</br></td>
</tr>
<tr>
<td>heal</td>
<td>Decimal</td>
<td>6</td>
<td>Amount of exhaustion applied when healed through food regeneration.</br></td>
</tr>
<tr>
<td>jump</td>
<td>Decimal</td>
<td>0.05</td>
<td>Amount of exhaustion applied when jumping.</br></td>
</tr>
<tr>
<td>lunge</td>
<td>Decimal</td>
<td>4</td>
<td>Amount of exhaustion applied when triggering the lunge enchantment, multiplied by the enchantment level.</br></td>
</tr>
<tr>
<td>mine</td>
<td>Decimal</td>
<td>0.005</td>
<td>Amount of exhaustion applied when mining.</br></td>
</tr>
<tr>
<td>sprint</td>
<td>Decimal</td>
<td>0.01</td>
<td>Amount of exhaustion applied when sprinting.</br></td>
</tr>
<tr>
<td>sprint_jump</td>
<td>Decimal</td>
<td>0.2</td>
<td>Amount of exhaustion applied when sprint jumping.</br></td>
</tr>
<tr>
<td>swim</td>
<td>Decimal</td>
<td>0.01</td>
<td>Amount of exhaustion applied when swimming.</br></td>
</tr>
<tr>
<td>walk</td>
<td>Decimal</td>
<td>0</td>
<td>Amount of exhaustion applied when walking.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:experience_reward">minecraft:experience_reward</p></h2>

<p>.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>on_bred</td>
<td>Molang</td>
<td>0</td>
<td>A Molang expression defining the amount of experience rewarded when this entity is successfully bred. An array of expressions adds each expression's result together for a final total.</br></td>
</tr>
<tr>
<td>on_death</td>
<td>Molang</td>
<td>0</td>
<td>A Molang expression defining the amount of experience rewarded when this entity dies. An array of expressions adds each expression's result together for a final total.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:explode">minecraft:explode</p></h2>

<p>Defines how the entity explodes.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>allow_underwater</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the explosion will affect blocks and entities under water.</br></td>
</tr>
<tr>
<td>breaks_blocks</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the explosion will destroy blocks in the explosion radius.</br></td>
</tr>
<tr>
<td>causes_fire</td>
<td>Boolean</td>
<td>false</td>
<td>If true, blocks in the explosion radius will be set on fire.</br></td>
</tr>
<tr>
<td>damage_scaling</td>
<td>Decimal</td>
<td>1.000000</td>
<td>A scale factor applied to the explosion's damage to entities. A value of 0 prevents the explosion from dealing any damage. Negative values cause the explosion to heal entities instead.</br></td>
</tr>
<tr>
<td>destroy_affected_by_griefing</td>
<td>Boolean</td>
<td>false</td>
<td>If true, whether the explosion breaks blocks is affected by the mob griefing game rule.</br></td>
</tr>
<tr>
<td>fire_affected_by_griefing</td>
<td>Boolean</td>
<td>false</td>
<td>If true, whether the explosion causes fire is affected by the mob griefing game rule.</br></td>
</tr>
<tr>
<td>fuse_length</td>
<td>Range [a, b]</td>
<td>[0.0, 0.0]</td>
<td>The range for the random amount of time the fuse will be lit before exploding, a negative value means the explosion will be immediate.</br></td>
</tr>
<tr>
<td>fuse_lit</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the fuse is already lit when this component is added to the entity.</br></td>
</tr>
<tr>
<td>knockback_scaling</td>
<td>Decimal</td>
<td>1.000000</td>
<td>A scale factor applied to the knockback force caused by the explosion.</br></td>
</tr>
<tr>
<td>max_resistance</td>
<td>Decimal</td>
<td>3.40282e+38</td>
<td>A blocks explosion resistance will be capped at this value when an explosion occurs.</br></td>
</tr>
<tr>
<td>negates_fall_damage</td>
<td>Boolean</td>
<td>false</td>
<td>Defines whether the explosion should apply fall damage negation to Players above the point of collision.</br></td>
</tr>
<tr>
<td>particle_effect</td>
<td>String</td>
<td>explosion</td>
<td>The name of the particle effect to use. The accepted strings are 'explosion', 'wind_burst', or 'breeze_wind_burst'.</br></td>
</tr>
<tr>
<td>power</td>
<td>Decimal</td>
<td>3</td>
<td>The radius of the explosion in blocks and the amount of damage the explosion deals.</br></td>
</tr>
<tr>
<td>sound_effect</td>
<td>String</td>
<td>explode</td>
<td>The name of the sound effect played when the explosion triggers.</br></td>
</tr>
<tr>
<td>toggles_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the explosion will toggle blocks in the explosion radius.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:flocking">minecraft:flocking</p></h2>

<p>Allows entities to flock in groups in water or not.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>block_distance</td>
<td>Decimal</td>
<td>0</td>
<td>The amount of blocks away the entity will look at to push away from.</br></td>
</tr>
<tr>
<td>block_weight</td>
<td>Decimal</td>
<td>0</td>
<td>The weight of the push back away from blocks.</br></td>
</tr>
<tr>
<td>breach_influence</td>
<td>Decimal</td>
<td>0</td>
<td>The amount of push back given to a flocker that breaches out of the water.</br></td>
</tr>
<tr>
<td>cohesion_threshold</td>
<td>Decimal</td>
<td>1</td>
<td>The threshold in which to start applying cohesion.</br></td>
</tr>
<tr>
<td>cohesion_weight</td>
<td>Decimal</td>
<td>1</td>
<td>The weight applied for the cohesion steering of the flock.</br></td>
</tr>
<tr>
<td>goal_weight</td>
<td>Decimal</td>
<td>0</td>
<td>The weight on which to apply on the goal output.</br></td>
</tr>
<tr>
<td>high_flock_limit</td>
<td>Integer</td>
<td>0</td>
<td>Determines the high bound amount of entities that can be allowed in the flock.</br></td>
</tr>
<tr>
<td>in_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the Flocking Component if the entity exists in water.</br></td>
</tr>
<tr>
<td>influence_radius</td>
<td>Decimal</td>
<td>0</td>
<td>The area around the entity that allows others to be added to the flock.</br></td>
</tr>
<tr>
<td>innner_cohesion_threshold</td>
<td>Decimal</td>
<td>0</td>
<td>The distance in which the flocker will stop applying cohesion.</br></td>
</tr>
<tr>
<td>loner_chance</td>
<td>Decimal</td>
<td>0</td>
<td>The percentage chance between 0-1 that a fish will spawn and not want to join flocks. Invalid values will be capped at the end points.</br></td>
</tr>
<tr>
<td>low_flock_limit</td>
<td>Integer</td>
<td>0</td>
<td>Determines the low bound amount of entities that can be allowed in the flock.</br></td>
</tr>
<tr>
<td>match_variants</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the flockers that they can only match similar entities that also match the variant, mark variants, and color data of the other potential flockers.</br></td>
</tr>
<tr>
<td>max_height</td>
<td>Decimal</td>
<td>0</td>
<td>The max height allowable in the air or water.</br></td>
</tr>
<tr>
<td>min_height</td>
<td>Decimal</td>
<td>0</td>
<td>The min height allowable in the air or water.</br></td>
</tr>
<tr>
<td>separation_threshold</td>
<td>Decimal</td>
<td>2</td>
<td>The distance that is determined to be to close to another flocking and to start applying separation.</br></td>
</tr>
<tr>
<td>separation_weight</td>
<td>Decimal</td>
<td>1</td>
<td>The weight applied to the separation of the flock.</br></td>
</tr>
<tr>
<td>use_center_of_mass</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the flockers that they will follow flocks based on the center of mass.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:free_camera_controlled">minecraft:free_camera_controlled</p></h2>

<p>When configured as a rideable entity, the entity will be controlled using WASD controls and mouse to move in three dimensions.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>backwards_movement_modifier</td>
<td>Decimal</td>
<td>0.5</td>
<td>Modifies speed going backwards.</br></td>
</tr>
<tr>
<td>strafe_speed_modifier</td>
<td>Decimal</td>
<td>0.4</td>
<td>Modifies the strafe speed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:game_event_movement_tracking">minecraft:game_event_movement_tracking</p></h2>

<p>Allows an entity to emit `entityMove`, `swim` and `flap` game events, depending on the block the entity is moving through. It is added by default to every mob. Add it again to override its behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>emit_flap</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the `flap` game event will be emitted when the entity moves through air.</br></td>
</tr>
<tr>
<td>emit_move</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the `entityMove` game event will be emitted when the entity moves on ground or through a solid.</br></td>
</tr>
<tr>
<td>emit_swim</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the `swim` game event will be emitted when the entity moves through a liquid.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:genetics">minecraft:genetics</p></h2>

<p>Defines the way a mob's genes and alleles are passed on to its offspring, and how those traits manifest in the child. Compatible parent genes are crossed together, the alleles are handed down from the parents to the child, and any matching genetic variants fire off JSON events to modify the child and express the traits.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>genes</td>
<td>List</td>
<td></td>
<td>The list of genes that this entity has and will cross with a partner during breeding.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>allele_range</td>
<td>Integer</td>
<td></td>
<td>The range of positive integer allele values for this gene. Spawned mobs will have a random number in this range assigned to them.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>range_max</td>
<td>Integer</td>
<td>0</td>
<td>Upper bound of the allele values for this gene.</br></td>
</tr>
<tr>
<td>range_min</td>
<td>Integer</td>
<td>0</td>
<td>Lower bound of the allele values for this gene.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>genetic_variants</td>
<td>List</td>
<td></td>
<td>The list of genetic variants for this gene. These check for particular allele combinations and fire events when all of them are satisfied.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>birth_event</td>
<td>String</td>
<td></td>
<td>Event to run when this mob is created and matches the allele conditions.</br></td>
</tr>
<tr>
<td>both_allele</td>
<td>Integer</td>
<td>-1</td>
<td>If this value is non-negative, compare both the mob's main and hidden alleles with this value for a match with both. Can also be a range of integers.</br></td>
</tr>
<tr>
<td>either_allele</td>
<td>Integer</td>
<td>-1</td>
<td>If this value is non-negative, compare both the mob's main and hidden alleles with this value for a match with either. Can also be a range of integers.</br></td>
</tr>
<tr>
<td>hidden_allele</td>
<td>Integer</td>
<td>-1</td>
<td>If this value is non-negative, compare the mob's hidden allele with this value for a match. Can also be a range of integers.</br></td>
</tr>
<tr>
<td>main_allele</td>
<td>Integer</td>
<td>-1</td>
<td>If this value is non-negative, compare the mob's main allele with this value for a match. Can also be a range of integers.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>mutation_rate</td>
<td>Decimal</td>
<td>-1</td>
<td>If this value is non-negative, overrides the chance for this gene that an allele will be replaced with a random one instead of the parent's allele during birth. Non-negative values greater than `1` will be the same as the value `1`.</br></td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td></td>
<td>The name of the gene.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>mutation_rate</td>
<td>Decimal</td>
<td>0.03125</td>
<td>Chance that an allele will be replaced with a random one instead of the parent's allele during birth.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:giveable">minecraft:giveable</p></h2>

<p>Defines sets of items that can be used to trigger events when used on this entity. The item will also be taken and placed in the entity's inventory.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0.0</td>
<td>An optional cool down in seconds to prevent spamming interactions.</br></td>
</tr>
<tr>
<td>items</td>
<td>List</td>
<td></td>
<td>The list of items that can be given to the entity to place in their inventory.</br></td>
</tr>
<tr>
<td>on_give</td>
<td>String</td>
<td></td>
<td>Event to fire when the correct item is given.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:group_size">minecraft:group_size</p></h2>

<p>Keeps track of entity group size in the given radius.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions that must be satisfied for other entities to be counted towards group size.</br></td>
</tr>
<tr>
<td>radius</td>
<td>Decimal</td>
<td>16</td>
<td>Radius from center of entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:grows_crop">minecraft:grows_crop</p></h2>

<p>Could increase crop growth when entity walks over crop</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>chance</td>
<td>Decimal</td>
<td>0</td>
<td>Value between 0-1. Chance of success per tick</br></td>
</tr>
<tr>
<td>charges</td>
<td>Integer</td>
<td>10</td>
<td>Number of charges</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:heartbeat">minecraft:heartbeat</p></h2>

<p>Defines the entity's heartbeat.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>interval</td>
<td>Molang</td>
<td>1.00</td>
<td>A Molang expression defining the inter-beat interval in seconds. A value of zero or less means no heartbeat.</br></td>
</tr>
<tr>
<td>sound_event</td>
<td>String</td>
<td>heartbeat</td>
<td>Level sound event to be played as the heartbeat sound.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:home">minecraft:home</p></h2>

<p>Saves a home position for when the the entity is spawned.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>home_block_list</td>
<td>List</td>
<td></td>
<td>Optional list of blocks that can be considered a valid home. If no such block longer exists at that position, the home restriction is removed. Example syntax: minecraft:sand. Not supported: minecraft:sand:1.</br></td>
</tr>
<tr>
<td>restriction_radius</td>
<td>Integer</td>
<td>0</td>
<td>Optional radius that the entity will be restricted to in relation to its home.</br></td>
</tr>
<tr>
<td>restriction_type</td>
<td>String</td>
<td>none</td>
<td>Defines how the the entity will be restricted to its home position. The possible values are:</br>- "none", which poses no restriction.</br>- "random_movement", which restricts randomized movement to be around the home position.</br>- "all_movement", which restricts any kind of movement to be around the home position.</br>  However, entities that somehow got too far away from their home will always be able to move closer to it, if prompted to do so.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:hurt_on_condition">minecraft:hurt_on_condition</p></h2>

<p>Defines a set of conditions under which an entity should take damage.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>damage_conditions</td>
<td>Array</td>
<td></td>
<td>List of damage conditions that when met can cause damage to the entity.</br><h5><p id="cause">cause</p></h5>

The kind of damage that is caused to the entity. Various armors and spells use this to determine if the entity is immune.</br>
<br / >

```json
Valid damage causes. An invalid value will result in the default cause of "none" being selected.
override
contact
entity_attack
projectile
suffocation
fall
fire
fire_tick
lava
drowning
block_explosion
entity_explosion
void
SelfDestruct
magic
wither
starve
anvil
thorns
falling_block
piston
magma
fireworks
charging
temperature
all
none
```

 </br>
<br>

<h5><p id="damage_per_tick">damage_per_tick</p></h5>

The amount of damage done each tick that the conditions are met.</br><br>

<h5><p id="filters">filters</p></h5>

The set of conditions that must be satisfied before the entity takes the defined damage.</br><br>

</td>
</tr>
</table>
<br>

<h2><p id="minecraft:inside_block_notifier">minecraft:inside_block_notifier</p></h2>

<p>Verifies whether the entity is inside any of the listed blocks.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>block_list</td>
<td>List</td>
<td></td>
<td>List of blocks, with certain block states, that we are monitoring to see if the entity is inside.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:insomnia">minecraft:insomnia</p></h2>

<p>Adds a timer since last rested to see if phantoms should spawn.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>days_until_insomnia</td>
<td>Decimal</td>
<td>3.0</td>
<td>Number of days the mob has to stay up until the insomnia effect begins.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:instant_despawn">minecraft:instant_despawn</p></h2>

<p>Despawns the Actor immediately.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>remove_child_entities</td>
<td>Boolean</td>
<td>false</td>
<td>If true, all entities linked to this entity in a child relationship (eg. leashed) will also be despawned.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:interact">minecraft:interact</p></h2>

<p>Defines interactions with this entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>add_items</td>
<td>JSON Object</td>
<td></td>
<td>Loot table with items to add to the player's inventory upon successful interaction.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>table</td>
<td>String</td>
<td></td>
<td>File path, relative to the Behavior Pack's path, to the loot table file.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>cooldown</td>
<td>Decimal</td>
<td>0</td>
<td>Time in seconds before this entity can be interacted with again.</br></td>
</tr>
<tr>
<td>cooldown_after_being_attacked</td>
<td>Decimal</td>
<td>0</td>
<td>Time in seconds before this entity can be interacted with after being attacked.</br></td>
</tr>
<tr>
<td>drop_item_slot</td>
<td>String</td>
<td></td>
<td>The entity's slot to remove and drop the item from, if any, upon successful interaction. Inventory slots are denoted by positive numbers. Equipment slots are denoted by 'slot.weapon.mainhand', 'slot.weapon.offhand', 'slot.armor.head', 'slot.armor.chest', 'slot.armor.legs', 'slot.armor.feet' and 'slot.armor.body'.</br></td>
</tr>
<tr>
<td>drop_item_y_offset</td>
<td>Decimal</td>
<td>0</td>
<td>Will offset the item drop position this amount in the y direction. Requires "drop_item_slot" to be specified.</br></td>
</tr>
<tr>
<td>equip_item_slot</td>
<td>String</td>
<td></td>
<td>The entity's slot to equip the item to, if any, upon successful interaction. Inventory slots are denoted by positive numbers. Equipment slots are denoted by 'slot.weapon.mainhand', 'slot.weapon.offhand', 'slot.armor.head', 'slot.armor.chest', 'slot.armor.legs', 'slot.armor.feet' and 'slot.armor.body'.</br></td>
</tr>
<tr>
<td>health_amount</td>
<td>Integer</td>
<td>0</td>
<td>The amount of health this entity will recover or lose when interacting with this item. Negative values will harm the entity.</br></td>
</tr>
<tr>
<td>hurt_item</td>
<td>Integer</td>
<td>0</td>
<td>The amount of damage the item will take when used to interact with this entity. A value of 0 means the item won't lose durability.</br></td>
</tr>
<tr>
<td>interact_text</td>
<td>String</td>
<td></td>
<td>Text to show when the player is able to interact in this way with this entity when playing with touch-screen controls.</br></td>
</tr>
<tr>
<td>on_interact</td>
<td>String</td>
<td></td>
<td>Event to fire when the interaction occurs.</br></td>
</tr>
<tr>
<td>particle_on_start</td>
<td>JSON Object</td>
<td></td>
<td>Particle effect that will be triggered at the start of the interaction.</br><h5><p id="particle_offset_towards_interactor">particle_offset_towards_interactor</p></h5>

Whether or not the particle will appear closer to who performed the interaction.</br><br>

<h5><p id="particle_type">particle_type</p></h5>

The type of particle that will be spawned.</br><br>

<h5><p id="particle_y_offset">particle_y_offset</p></h5>

Will offset the particle this amount in the y direction.</br><br>

</td>
</tr>
<tr>
<td>play_sounds</td>
<td>String</td>
<td></td>
<td>List of sounds to play when the interaction occurs.</br></td>
</tr>
<tr>
<td>repair_entity_item</td>
<td>JSON Object</td>
<td></td>
<td>Allows to repair one of the entity's items.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>amount</td>
<td>Integer</td>
<td></td>
<td>How much of the item durability should be restored upon interaction.</br></td>
</tr>
<tr>
<td>slot</td>
<td>Integer</td>
<td></td>
<td>The entity's slot containing the item to be repaired. Inventory slots are denoted by positive numbers. Equipment slots are denoted by 'slot.weapon.mainhand', 'slot.weapon.offhand', 'slot.armor.head', 'slot.armor.chest', 'slot.armor.legs', 'slot.armor.feet' and 'slot.armor.body'.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>spawn_entities</td>
<td>String</td>
<td></td>
<td>List of entities to spawn when the interaction occurs.</br></td>
</tr>
<tr>
<td>spawn_items</td>
<td>JSON Object</td>
<td></td>
<td>Loot table with items to drop on the ground upon successful interaction.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>table</td>
<td>String</td>
<td></td>
<td>File path, relative to the Behavior Pack's path, to the loot table file.</br></td>
</tr>
<tr>
<td>y_offset</td>
<td>Decimal</td>
<td>0</td>
<td>Will offset the items spawn position this amount in the y direction.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>swing</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the player will do the 'swing' animation when interacting with this entity.</br></td>
</tr>
<tr>
<td>transform_to_item</td>
<td>String</td>
<td></td>
<td>The item used will transform to this item upon successful interaction. Format: itemName:auxValue</br></td>
</tr>
<tr>
<td>use_item</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the interaction will use an item.</br></td>
</tr>
<tr>
<td>vibration</td>
<td>String</td>
<td>entity_interact</td>
<td>Vibration to emit when the interaction occurs. Admitted values are none (no vibration emitted), shear, entity_die, entity_act, entity_interact.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:inventory">minecraft:inventory</p></h2>

<p>Defines this entity's inventory properties.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>additional_slots_per_strength</td>
<td>Integer</td>
<td>0</td>
<td>Number of slots that this entity can gain per extra strength</br></td>
</tr>
<tr>
<td>can_be_siphoned_from</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the contents of this inventory can be removed by a hopper</br></td>
</tr>
<tr>
<td>container_type</td>
<td>String</td>
<td>none</td>
<td>Type of container this entity has. Can be horse, minecart_chest, chest_boat, minecart_hopper, inventory, container or hopper</br></td>
</tr>
<tr>
<td>inventory_size</td>
<td>Integer</td>
<td>5</td>
<td>Number of slots the container has</br></td>
</tr>
<tr>
<td>private</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the entity will not drop its inventory on death</br></td>
</tr>
<tr>
<td>restrict_to_owner</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the entity's inventory can only be accessed by its owner or itself</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:item_hopper">minecraft:item_hopper</p></h2>

<p>Determines that this entity is an item hopper.</br><br></p>

<h2><p id="minecraft:leashable">minecraft:leashable</p></h2>

<p>Allows this entity to be leashed and defines the conditions and events for this entity when is leashed.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_be_cut</td>
<td>Boolean</td>
<td>true</td>
<td>If true, players can cut both incoming and outgoing leashes by using shears on the entity.</br></td>
</tr>
<tr>
<td>can_be_stolen</td>
<td>Boolean</td>
<td>true</td>
<td>If true, players can leash this entity even if it is already leashed to another entity.</br></td>
</tr>
<tr>
<td>on_leash</td>
<td>String</td>
<td></td>
<td>Event to call when this entity is leashed.</br></td>
</tr>
<tr>
<td>on_unleash</td>
<td>String</td>
<td></td>
<td>Event to call when this entity is unleashed.</br></td>
</tr>
<tr>
<td>on_unleash_interact_only</td>
<td>Boolean</td>
<td>false</td>
<td>When set to true, "on_unleash" does not trigger when the entity gets unleashed for reasons other than the player directly interacting with it.</br></td>
</tr>
<tr>
<td>presets</td>
<td>List</td>
<td></td>
<td>Defines how this entity behaves when leashed to another entity. The first preset which "filter" conditions are met will be applied; if none match, a default configuration is used instead.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filter</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that must be met for this preset to be applied.</br></td>
</tr>
<tr>
<td>hard_distance</td>
<td>Decimal</td>
<td>7</td>
<td>Distance (in blocks) over which the entity starts being pulled towards the leash holder with a spring-like force. Entities can enter and stay in vehicles if the leash is stretched under this distance, but will dismount once it exceeds it.</br></td>
</tr>
<tr>
<td>max_distance</td>
<td>Decimal</td>
<td>12</td>
<td>Distance in blocks at which the leash breaks.</br></td>
</tr>
<tr>
<td>rotation_adjustment</td>
<td>Decimal</td>
<td>0</td>
<td>Adjusts the rotation at which the entity reaches equilibrium, when "spring_type" is set to "dampened" or "quad_dampened".</br></td>
</tr>
<tr>
<td>soft_distance</td>
<td>Decimal</td>
<td>4</td>
<td>Distance (in blocks) over which the entity starts pathfinding toward the leash holder, if able.</br></td>
</tr>
<tr>
<td>spring_type</td>
<td>Enumerator</td>
<td>dampened</td>
<td>Defines the type of spring-like force that pulls the entity towards its leash holder:</br>- "bouncy": Simulates a highly elastic spring that never reaches an equilibrium if the leashed entity is suspended mid-air.</br>- "dampened": Simulates a dampened spring attached to the front of the leashed entity's collision. It reaches an equilibrium if the entity is suspended mid-air and aligns with the movement direction.</br>- "quad_dampened": Simulates four dampened springs connected to the center of each side of the entities' collisions. It reaches an equilibrium if the entity is suspended mid-air and gradually aligns with the leash holder over time.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>unleash_on_removal</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the entity is unleashed when the component is removed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:leashable_to">minecraft:leashable_to</p></h2>

<p>Allows players to leash entities to this entity, retrieve entities already leashed to it, or free them using shears. For the last interaction to work, the leashed entities must have "can_be_cut" set to true in their "minecraft:leashable" component.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>can_retrieve_from</td>
<td>Boolean</td>
<td>false</td>
<td>Allows players to retrieve entities that are leashed to this entity.</br></td>
</tr>
<tr>
<td>unleash_on_removal</td>
<td>Boolean</td>
<td>true</td>
<td>If true, all entities leashed to this entity are automatically unleashed when this component is removed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:looked_at">minecraft:looked_at</p></h2>

<p>Defines the behavior when another entity looks at the owner entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>field_of_view</td>
<td>Decimal</td>
<td>26</td>
<td>Defines, in degrees, the width of the field of view for entities looking at the owner entity. If "scale_fov_by_distance" is set to true, this value corresponds to the field of view at a distance of one block between the entities.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Defines which entities are considered when searching for entities looking at the owner entity.</br></td>
</tr>
<tr>
<td>find_players_only</td>
<td>Boolean</td>
<td>false</td>
<td>Limits the search to only the nearest Player that meets the specified "filters" rather than all nearby entities.</br></td>
</tr>
<tr>
<td>line_of_sight_obstruction_type</td>
<td>String</td>
<td>collision</td>
<td>Defines the type of block shape used to check for line of sight obstructions. Valid values: "outline", "collision", "collision_for_camera".</br></td>
</tr>
<tr>
<td>look_at_locations</td>
<td>List</td>
<td></td>
<td>A list of locations on the owner entity towards which line of sight checks are performed. At least one location must be unobstructed for the entity to be considered as looked at.</br></td>
</tr>
<tr>
<td>looked_at_cooldown</td>
<td>Range [a, b]</td>
<td>[0, 0]</td>
<td>Specifies the range for the random number of seconds that must pass before the owner entity can check again for entities looking at it, after detecting an entity looking at it.</br></td>
</tr>
<tr>
<td>looked_at_event</td>
<td>String</td>
<td></td>
<td>Defines the event to trigger when an entity is detected looking at the owner entity.</br></td>
</tr>
<tr>
<td>min_looked_at_duration</td>
<td>Decimal</td>
<td>0</td>
<td>Defines the minimum, continuous time the owner entity has to be looked at before being considered as such. Defaults to 0 if not explicitly specified.</br></td>
</tr>
<tr>
<td>not_looked_at_event</td>
<td>String</td>
<td></td>
<td>Defines the event to trigger when no entity is found looking at the owner entity.</br></td>
</tr>
<tr>
<td>scale_fov_by_distance</td>
<td>Boolean</td>
<td>true</td>
<td>When true, the field of view narrows as the distance between the owner entity and the entity looking at it increases. This ensures that the width of the view cone remains somewhat constant towards the owner entity position, regardless of distance.</br></td>
</tr>
<tr>
<td>search_radius</td>
<td>Decimal</td>
<td>10</td>
<td>Maximum distance the owner entity will search for entities looking at it.</br></td>
</tr>
<tr>
<td>set_target</td>
<td>Boolean</td>
<td>once_and_stop_scanning</td>
<td>Defines if and how the owner entity will set entities that are looking at it as its combat targets. Valid values:</br>                                          \n- "never", looking entities are never set as targets, but events are emitted.</br>                                          \n- "once_and_stop_scanning", the first detected looking entity is set as target. Scanning and event emission is suspended if and until the owner entity has a target.</br>                                          \n- "once_and_keep_scanning", the first detected looking entity is set as target. Scanning and event emission continues.s</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:mob_effect">minecraft:mob_effect</p></h2>

<p>A component that applies a mob effect to entities that get within range.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>ambient</td>
<td>Boolean</td>
<td>false</td>
<td>If the effect is considered an ambient effect (like the ones applied by Beacons or Conduits).</br></td>
</tr>
<tr>
<td>cooldown_time</td>
<td>Integer</td>
<td>0</td>
<td>Time in seconds to wait between each application of the effect.</br></td>
</tr>
<tr>
<td>effect_range</td>
<td>Decimal</td>
<td>0.2</td>
<td>How close a hostile entity must be to have the mob effect applied.</br></td>
</tr>
<tr>
<td>effect_time</td>
<td>Integer</td>
<td>10</td>
<td>How long the applied mob effect lasts in seconds. Can also be set to "infinite"</br></td>
</tr>
<tr>
<td>entity_filter</td>
<td>Minecraft Filter</td>
<td></td>
<td>The set of entities that are valid to apply the mob effect to.</br></td>
</tr>
<tr>
<td>mob_effect</td>
<td>String</td>
<td></td>
<td>The mob effect that is applied to entities that enter this entities effect range.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:mob_effect_immunity">minecraft:mob_effect_immunity</p></h2>

<p>Entities with this component will have an immunity to the provided mob effects.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>mob_effects</td>
<td>Array</td>
<td></td>
<td>List of names of effects the entity is immune to.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:nameable">minecraft:nameable</p></h2>

<p>Allows this entity to be named (e.g. using a name tag).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>allow_name_tag_renaming</td>
<td>Boolean</td>
<td>true</td>
<td>If true, this entity can be renamed with name tags</br></td>
</tr>
<tr>
<td>always_show</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the name will always be shown</br></td>
</tr>
<tr>
<td>default_trigger</td>
<td>String</td>
<td></td>
<td>Trigger to run when the entity gets named</br></td>
</tr>
<tr>
<td>name_actions</td>
<td>JSON Object</td>
<td></td>
<td>Describes the special names for this entity and the events to call when the entity acquires those names</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>name_filter</td>
<td>String</td>
<td></td>
<td>List of special names that will cause the events defined in 'on_named' to fire</br></td>
</tr>
<tr>
<td>on_named</td>
<td>String</td>
<td></td>
<td>Event to be called when this entity acquires the name specified in 'name_filter'</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.climb">minecraft:navigation.climb</p></h2>

<p>Allows this entity to generate paths that include vertical walls like the vanilla Spiders do.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.float">minecraft:navigation.float</p></h2>

<p>Allows this entity to generate paths by flying around the air like the regular Ghast.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.fly">minecraft:navigation.fly</p></h2>

<p>Allows this entity to generate paths in the air like the vanilla Parrots do.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.generic">minecraft:navigation.generic</p></h2>

<p>Allows this entity to generate paths by walking, swimming, flying and/or climbing around and jumping up and down a block.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.hover">minecraft:navigation.hover</p></h2>

<p>Allows this entity to generate paths in the air like the vanilla Bees do. Keeps them from falling out of the skies and doing predictive movement.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.swim">minecraft:navigation.swim</p></h2>

<p>Allows this entity to generate paths that include water.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:navigation.walk">minecraft:navigation.walk</p></h2>

<p>Allows this entity to generate paths by walking around and jumping up and down a block like regular mobs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>avoid_damage_blocks</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid blocks that cause damage when finding a path</br></td>
</tr>
<tr>
<td>avoid_portals</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid portals (like nether portals) when finding a path</br></td>
</tr>
<tr>
<td>avoid_sun</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the pathfinder should avoid tiles that are exposed to the sun when creating paths</br></td>
</tr>
<tr>
<td>avoid_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder to avoid water when creating a path</br></td>
</tr>
<tr>
<td>blocks_to_avoid</td>
<td>List</td>
<td></td>
<td>Tells the pathfinder which blocks to avoid when creating a path</br></td>
</tr>
<tr>
<td>can_breach</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can jump out of water (like a dolphin)</br></td>
</tr>
<tr>
<td>can_break_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door and break it</br></td>
</tr>
<tr>
<td>can_jump</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can jump up blocks</br></td>
</tr>
<tr>
<td>can_open_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_open_iron_doors</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can path through a closed iron door assuming the AI will open the door</br></td>
</tr>
<tr>
<td>can_pass_doors</td>
<td>Boolean</td>
<td>true</td>
<td>Whether a path can be created through a door</br></td>
</tr>
<tr>
<td>can_path_from_air</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder that it can start pathing when in the air</br></td>
</tr>
<tr>
<td>can_path_over_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the lava</br></td>
</tr>
<tr>
<td>can_path_over_water</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel on the surface of the water</br></td>
</tr>
<tr>
<td>can_sink</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it will be pulled down by gravity while in water</br></td>
</tr>
<tr>
<td>can_swim</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can path anywhere through water and plays swimming animation along that path</br></td>
</tr>
<tr>
<td>can_walk</td>
<td>Boolean</td>
<td>true</td>
<td>Tells the pathfinder whether or not it can walk on the ground outside water</br></td>
</tr>
<tr>
<td>can_walk_in_lava</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can travel in lava like walking on ground</br></td>
</tr>
<tr>
<td>is_amphibious</td>
<td>Boolean</td>
<td>false</td>
<td>Tells the pathfinder whether or not it can walk on the ground underwater</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_death">minecraft:on_death</p></h2>

<p>Adds a trigger to call on this entity's death.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_friendly_anger">minecraft:on_friendly_anger</p></h2>

<p>Adds a trigger that will run when a nearby entity of the same type as this entity becomes Angry.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_hurt">minecraft:on_hurt</p></h2>

<p>Adds a trigger to call when this entity takes damage.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_hurt_by_player">minecraft:on_hurt_by_player</p></h2>

<p>Adds a trigger to call when this entity is attacked by the player.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_ignite">minecraft:on_ignite</p></h2>

<p>Adds a trigger to call when this entity is set on fire.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_start_landing">minecraft:on_start_landing</p></h2>

<p>Only usable by the Ender Dragon. Adds a trigger to call when this entity lands.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_start_takeoff">minecraft:on_start_takeoff</p></h2>

<p>Only usable by the Ender Dragon. Adds a trigger to call when this entity starts flying.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_target_acquired">minecraft:on_target_acquired</p></h2>

<p>Adds a trigger to call when this entity finds a target.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_target_escape">minecraft:on_target_escape</p></h2>

<p>Adds a trigger to call when this entity loses the target it currently has.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:on_wake_with_owner">minecraft:on_wake_with_owner</p></h2>

<p>Adds a trigger to call when this pet's owner awakes after sleeping with the pet.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event</td>
<td>String</td>
<td></td>
<td>The event to run when the conditions for this trigger are met.</br></td>
</tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The list of conditions for this trigger to execute.</br></td>
</tr>
<tr>
<td>target</td>
<td>String</td>
<td>self</td>
<td>The target of the event.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:out_of_control">minecraft:out_of_control</p></h2>

<p>Defines the entity's 'out of control' state.</br><br></p>

<h2><p id="minecraft:peek">minecraft:peek</p></h2>

<p>Defines the entity's 'peek' behavior, defining the events that should be called during it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>on_close</td>
<td>String</td>
<td></td>
<td>Event to call when the entity is done peeking.</br></td>
</tr>
<tr>
<td>on_open</td>
<td>String</td>
<td></td>
<td>Event to call when the entity starts peeking.</br></td>
</tr>
<tr>
<td>on_target_open</td>
<td>String</td>
<td></td>
<td>Event to call when the entity's target entity starts peeking.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:physics">minecraft:physics</p></h2>

<p>Defines physics properties of an actor, including if it is affected by gravity or if it collides with objects.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>has_collision</td>
<td>Boolean</td>
<td>true</td>
<td>Whether or not the entity collides with things.</br></td>
</tr>
<tr>
<td>has_gravity</td>
<td>Boolean</td>
<td>true</td>
<td>Whether or not the entity is affected by gravity.</br></td>
</tr>
<tr>
<td>push_towards_closest_space</td>
<td>Boolean</td>
<td>false</td>
<td>Whether or not the entity should be pushed towards the nearest open area when stuck inside a block.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:pushable_by_block">minecraft:pushable_by_block</p></h2>

<p>Allows the entity to be pushed by certain blocks, like Shulker Boxes and Pistons.</br><br></p>

<h2><p id="minecraft:pushable_by_entity">minecraft:pushable_by_entity</p></h2>

<p>Allows an entity to be pushed by other entities.</br><br></p>

<h2><p id="minecraft:raid_trigger">minecraft:raid_trigger</p></h2>

<p>Attempts to trigger a raid at the entity's location.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>triggered_event</td>
<td>String</td>
<td></td>
<td>Event to run when a raid is triggered on the village.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:rail_movement">minecraft:rail_movement</p></h2>

<p>Defines the entity's movement on the rails. An entity with this component is only allowed to move on the rail.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>max_speed</td>
<td>Decimal</td>
<td>0.4</td>
<td>Maximum speed that this entity will move at when on the rail.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:rail_sensor">minecraft:rail_sensor</p></h2>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>check_block_types</td>
<td>Boolean</td>
<td>false</td>
<td>If true, on tick this entity will trigger its on_deactivate behavior</br></td>
</tr>
<tr>
<td>eject_on_activate</td>
<td>Boolean</td>
<td>true</td>
<td>If true, this entity will eject all of its riders when it passes over an activated rail</br></td>
</tr>
<tr>
<td>eject_on_deactivate</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity will eject all of its riders when it passes over a deactivated rail</br></td>
</tr>
<tr>
<td>on_activate</td>
<td>String</td>
<td></td>
<td>Event to call when the rail is activated</br></td>
</tr>
<tr>
<td>on_deactivate</td>
<td>String</td>
<td></td>
<td>Event to call when the rail is deactivated</br></td>
</tr>
<tr>
<td>tick_command_block_on_activate</td>
<td>Boolean</td>
<td>true</td>
<td>If true, command blocks will start ticking when passing over an activated rail</br></td>
</tr>
<tr>
<td>tick_command_block_on_deactivate</td>
<td>Boolean</td>
<td>false</td>
<td>If false, command blocks will stop ticking when passing over a deactivated rail</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:ravager_blocked">minecraft:ravager_blocked</p></h2>

<p>Defines the ravager's response to their melee attack being blocked.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>knockback_strength</td>
<td>Decimal</td>
<td>3.0</td>
<td>The strength with which blocking entities should be knocked back</br></td>
</tr>
<tr>
<td>reaction_choices</td>
<td>List</td>
<td>[ ]</td>
<td>A list of weighted responses to the melee attack being blocked</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:reflect_projectiles">minecraft:reflect_projectiles</p></h2>

<p>[EXPERIMENTAL] Allows an entity to reflect projectiles.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>azimuth_angle</td>
<td>Molang</td>
<td>0</td>
<td>[EXPERIMENTAL] A Molang expression defining the angle in degrees to add to the projectile's y axis rotation.</br></td>
</tr>
<tr>
<td>elevation_angle</td>
<td>Molang</td>
<td>0</td>
<td>[EXPERIMENTAL] A Molang expression defining the angle in degrees to add to the projectile's x axis rotation.</br></td>
</tr>
<tr>
<td>reflected_projectiles</td>
<td>Array</td>
<td></td>
<td>[EXPERIMENTAL] An array of strings defining the types of projectiles that are reflected when they hit the entity.</br></td>
</tr>
<tr>
<td>reflection_scale</td>
<td>Molang</td>
<td>1</td>
<td>[EXPERIMENTAL] A Molang expression defining the velocity scaling of the reflected projectile. Values below 1 decrease the projectile's velocity, and values above 1 increase it.</br></td>
</tr>
<tr>
<td>reflection_sound</td>
<td>String</td>
<td>reflect</td>
<td>[EXPERIMENTAL] A string defining the name of the sound event to be played when a projectile is reflected. "reflect" unless specified.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:rideable">minecraft:rideable</p></h2>

<p>Determines whether this entity can be ridden. Allows specifying the different seat positions and amount.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>controlling_seat</td>
<td>Integer</td>
<td>0</td>
<td>The seat that designates the driver of the entity. Entities with the "minecraft:behavior.controlled_by_player" goal ignore this field and give control to any player in any seat.</br></td>
</tr>
<tr>
<td>crouching_skip_interact</td>
<td>Boolean</td>
<td>true</td>
<td>If true, this entity can't be interacted with if the entity interacting with it is crouching.</br></td>
</tr>
<tr>
<td>dismount_mode</td>
<td>Enumerator</td>
<td>default</td>
<td>Defines where riders are placed when dismounting this entity:</br>- "default", riders are placed on a valid ground position around the entity, or at the center of the entity's collision box if none is found.</br>- "on_top_center", riders are placed at the center of the top of the entity's collision box.</br>- "look_direction", riders are placed at the center of the top neighboring block in the riders look direction on a block that is not lava.</br></td>
</tr>
<tr>
<td>family_types</td>
<td>List</td>
<td></td>
<td>List of entities that can ride this entity.</br></td>
</tr>
<tr>
<td>interact_text</td>
<td>String</td>
<td></td>
<td>The text to display when the player can interact with the entity when playing with touch-screen controls.</br></td>
</tr>
<tr>
<td>on_rider_enter_event</td>
<td>String</td>
<td></td>
<td>Event to execute on the owner entity when an entity starts riding it.</br></td>
</tr>
<tr>
<td>on_rider_exit_event</td>
<td>String</td>
<td></td>
<td>Event to execute on the owner entity when an entity stops riding it.</br></td>
</tr>
<tr>
<td>passenger_max_width</td>
<td>Decimal</td>
<td>0.00</td>
<td>The max width a mob can have to be a rider. A value of 0 ignores this parameter.</br></td>
</tr>
<tr>
<td>priority</td>
<td>Integer</td>
<td>N/A</td>
<td>This field may exist in old data but isn't used by "minecraft:rideable".</br></td>
</tr>
<tr>
<td>pull_in_entities</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity will pull entities matching the specified "family_types" into any available seats. Entities that are leashed will only be pulled in if their distance to their leash holder is less than the "hard_distance" defined in their own "minecraft:leashable" component.</br></td>
</tr>
<tr>
<td>rider_can_interact</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this entity will be picked when looked at by the rider.</br></td>
</tr>
<tr>
<td>seat_count</td>
<td>Integer</td>
<td>1</td>
<td>The number of entities that can ride this entity at the same time.</br></td>
</tr>
<tr>
<td>seats</td>
<td>List</td>
<td></td>
<td>The list of positions and number of riders for each position for entities riding this entity.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>lock_rider_rotation</td>
<td>Decimal</td>
<td>181</td>
<td>Angle in degrees that a rider is allowed to rotate while riding this entity. Omit this property for no limit.</br></td>
</tr>
<tr>
<td>max_rider_count</td>
<td>Integer</td>
<td>0</td>
<td>Defines the maximum number of riders that can be riding this entity for this seat to be valid.</br></td>
</tr>
<tr>
<td>min_rider_count</td>
<td>Integer</td>
<td>0</td>
<td>Defines the minimum number of riders that need to be riding this entity before this seat can be used.</br></td>
</tr>
<tr>
<td>position</td>
<td>Vector [a, b, c]</td>
<td>[0, 0, 0]</td>
<td>Position of this seat relative to this entity's position.</br></td>
</tr>
<tr>
<td>rotate_rider_by</td>
<td>Molang</td>
<td>0</td>
<td>Offset to rotate riders by.</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:scale_by_age">minecraft:scale_by_age</p></h2>

<p>Defines the entity's size interpolation based on the entity's age.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>end_scale</td>
<td>Decimal</td>
<td>1</td>
<td>Ending scale of the entity when it's fully grown.</br></td>
</tr>
<tr>
<td>start_scale</td>
<td>Decimal</td>
<td>1</td>
<td>Initial scale of the newborn entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:scheduler">minecraft:scheduler</p></h2>

<p>Fires off scheduled mob events at time of day events.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>scheduled_events</td>
<td>List</td>
<td></td>
<td>The list of triggers that fire when the conditions match the given filter criteria. If any filter criteria overlap the first defined event will be picked.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:shooter">minecraft:shooter</p></h2>

<p>Defines the entity's ranged attack behavior. The "minecraft:behavior.ranged_attack" goal uses this component to determine which projectiles to shoot.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>aux_val</td>
<td>Integer</td>
<td>-1</td>
<td>ID of the Potion effect for the default projectile to be applied on hit.</br></td>
</tr>
<tr>
<td>def</td>
<td>String</td>
<td></td>
<td>Actor definition to use as the default projectile for the ranged attack. The actor definition must have the projectile component to be able to be shot as a projectile.</br></td>
</tr>
<tr>
<td>magic</td>
<td>Boolean</td>
<td>false</td>
<td>Sets whether the projectiles being used are flagged as magic. If set, the ranged attack goal will not be used at the same time as other magic goals, such as minecraft:behavior.drink_potion</br></td>
</tr>
<tr>
<td>power</td>
<td>Decimal</td>
<td>0.00</td>
<td>Velocity in which the projectiles will be shot at. A power of 0 will be overwritten by the default projectile throw power.</br></td>
</tr>
<tr>
<td>projectiles</td>
<td>List</td>
<td></td>
<td>List of projectiles that can be used by the shooter. Projectiles are evaluated in the order of the list; After a projectile is chosen, the rest of the list is ignored.</br></td>
</tr>
<tr>
<td>sound</td>
<td>String</td>
<td></td>
<td>Sound that is played when the shooter shoots a projectile.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:sittable">minecraft:sittable</p></h2>

<p>Defines the entity's 'sit' state.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>sit_event</td>
<td>String</td>
<td></td>
<td>Event to run when the entity enters the 'sit' state</br></td>
</tr>
<tr>
<td>stand_event</td>
<td>String</td>
<td></td>
<td>Event to run when the entity exits the 'sit' state</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:spawn_egg_interaction">minecraft:spawn_egg_interaction</p></h2>

<p>Enables interacting with this entity using its own spawn egg to spawn a born child. Runs the "minecraft:entity_born" event on the created entity as well as the defined "on_spawn" event.</br><br></p>

<h2><p id="minecraft:spawn_entity">minecraft:spawn_entity</p></h2>

<p>Adds a timer after which this entity will spawn another entity or item (similar to vanilla's chicken's egg-laying behavior).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>If present, the specified entity will only spawn if the filter evaluates to true.</br></td>
</tr>
<tr>
<td>max_wait_time</td>
<td>Integer</td>
<td>600</td>
<td>Maximum amount of time to randomly wait in seconds before another entity is spawned.</br></td>
</tr>
<tr>
<td>min_wait_time</td>
<td>Integer</td>
<td>300</td>
<td>Minimum amount of time to randomly wait in seconds before another entity is spawned.</br></td>
</tr>
<tr>
<td>num_to_spawn</td>
<td>Integer</td>
<td>1</td>
<td>The number of entities of this type to spawn each time that this triggers.</br></td>
</tr>
<tr>
<td>should_leash</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this the spawned entity will be leashed to the parent.</br></td>
</tr>
<tr>
<td>single_use</td>
<td>Boolean</td>
<td>false</td>
<td>If true, this component will only ever spawn the specified entity once.</br></td>
</tr>
<tr>
<td>spawn_entity</td>
<td>String</td>
<td></td>
<td>Identifier of the entity to spawn, leave empty to spawn the item defined by "spawn_item" instead.</br></td>
</tr>
<tr>
<td>spawn_event</td>
<td>String</td>
<td>minecraft:entity_born</td>
<td>Event to call on the spawned entity when it spawns.</br></td>
</tr>
<tr>
<td>spawn_item</td>
<td>String</td>
<td>egg</td>
<td>Item identifier of the item to spawn.</br></td>
</tr>
<tr>
<td>spawn_item_event</td>
<td>Trigger</td>
<td></td>
<td>Event to call on this entity when the item is spawned.</br></td>
</tr>
<tr>
<td>spawn_method</td>
<td>String</td>
<td>born</td>
<td>Method to use to spawn the entity.</br></td>
</tr>
<tr>
<td>spawn_sound</td>
<td>String</td>
<td>plop</td>
<td>Identifier of the sound effect to play when the entity is spawned.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:suspect_tracking">minecraft:suspect_tracking</p></h2>

<p>Allows this entity to remember suspicious locations.</br><br></p>

<h2><p id="minecraft:tameable">minecraft:tameable</p></h2>

<p>Defines the rules for a mob to be tamed by the player.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>probability</td>
<td>Decimal</td>
<td>1</td>
<td>The chance of taming the entity with each item use between 0.0 and 1.0, where 1.0 is 100%</br></td>
</tr>
<tr>
<td>tame_event</td>
<td>String</td>
<td></td>
<td>Event to run when this entity becomes tamed</br></td>
</tr>
<tr>
<td>tame_items</td>
<td>List</td>
<td></td>
<td>The list of items that can be used to tame this entity</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:target_nearby_sensor">minecraft:target_nearby_sensor</p></h2>

<p>Defines the entity's range within which it can see or sense other entities to target them.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>inside_range</td>
<td>Decimal</td>
<td>1</td>
<td>Maximum distance in blocks that another entity will be considered in the 'inside' range</br></td>
</tr>
<tr>
<td>must_see</td>
<td>Boolean</td>
<td>false</td>
<td>Whether the other entity needs to be visible to trigger 'inside' events</br></td>
</tr>
<tr>
<td>on_inside_range</td>
<td>String</td>
<td></td>
<td>Event to call when an entity gets in the inside range. Can specify 'event' for the name of the event and 'target' for the target of the event</br></td>
</tr>
<tr>
<td>on_outside_range</td>
<td>String</td>
<td></td>
<td>Event to call when an entity gets in the outside range. Can specify 'event' for the name of the event and 'target' for the target of the event</br></td>
</tr>
<tr>
<td>on_vision_lost_inside_range</td>
<td>String</td>
<td></td>
<td>Event to call when an entity exits visual range. Can specify 'event' for the name of the event and 'target' for the target of the event</br></td>
</tr>
<tr>
<td>outside_range</td>
<td>Decimal</td>
<td>5</td>
<td>Maximum distance in blocks that another entity will be considered in the 'outside' range</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:trade_table">minecraft:trade_table</p></h2>

<p>Defines this entity's ability to trade with players.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>convert_trades_economy</td>
<td>Boolean</td>
<td>false</td>
<td>Determines when the mob transforms, if the trades should be converted when the new mob has a economy_trade_table. When the trades are converted, the mob will generate a new trade list with their new trade table, but then it will try to convert any of the same trades over to have the same enchantments and user data. For example, if the original has a Emerald to Enchanted Iron Sword (Sharpness 1), and the new trade also has an Emerald for Enchanted Iron Sword, then the enchantment will be Sharpness 1.</br></td>
</tr>
<tr>
<td>display_name</td>
<td>String</td>
<td></td>
<td>Name to be displayed while trading with this entity.</br></td>
</tr>
<tr>
<td>new_screen</td>
<td>Boolean</td>
<td>false</td>
<td>Used to determine if trading with entity opens the new trade screen.</br></td>
</tr>
<tr>
<td>persist_trades</td>
<td>Boolean</td>
<td>false</td>
<td>Determines if the trades should persist when the mob transforms. This makes it so that the next time the mob is transformed to something with a trade_table or economy_trade_table, then it keeps their trades.</br></td>
</tr>
<tr>
<td>table</td>
<td>String</td>
<td></td>
<td>File path relative to the behavior pack root for this entity's trades.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:transient">minecraft:transient</p></h2>

<p>An entity with this component will NEVER persist, and forever disappear when unloaded.</br><br></p>

<h2><p id="minecraft:trusting">minecraft:trusting</p></h2>

<p>Defines the rules for a mob to trust players.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>probability</td>
<td>Decimal</td>
<td>1.00</td>
<td>The chance of the entity trusting with each item use between 0.0 and 1.0, where 1.0 is 100%.</br></td>
</tr>
<tr>
<td>trust_event</td>
<td>String</td>
<td></td>
<td>Event to run when this entity becomes trusting.</br></td>
</tr>
<tr>
<td>trust_items</td>
<td>List</td>
<td></td>
<td>The list of items that can be used to get the entity to trust players.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:underwater_mount_breathing">minecraft:underwater_mount_breathing</p></h2>

<p>Pauses this entity's breathing under water.</br><br></p>

<h2><p id="minecraft:variable_max_auto_step">minecraft:variable_max_auto_step</p></h2>

<p>Entities with this component will have a maximum auto step height that is different depending on whether they are on a block that prevents jumping. Incompatible with "runtime_identifier": "minecraft:horse".</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>base_value</td>
<td>Decimal</td>
<td>0.5625</td>
<td>The maximum auto step height when on any other block.</br></td>
</tr>
<tr>
<td>controlled_value</td>
<td>Decimal</td>
<td>0.5625</td>
<td>The maximum auto step height when on any other block and controlled by the player.</br></td>
</tr>
<tr>
<td>jump_prevented_value</td>
<td>Decimal</td>
<td>0.5625</td>
<td>The maximum auto step height when on a block that prevents jumping.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:vertical_movement_action">minecraft:vertical_movement_action</p></h2>

<p>When configured as a rideable entity, the entity will move upwards or downwards when the player uses the jump action.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>vertical_velocity</td>
<td>Decimal</td>
<td>0.5</td>
<td>Vertical velocity to apply when jump action is issued.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:vibration_damper">minecraft:vibration_damper</p></h2>

<p>Vibrations emitted by an entity with this component will be ignored.</br><br></p>

<h2><p id="minecraft:water_movement">minecraft:water_movement</p></h2>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>drag_factor</td>
<td>Decimal</td>
<td>0.8</td>
<td>Drag factor to determine movement speed when in water.</br></td>
</tr>
</table>
<br>

<br><br>

<h1><p id="Entity Definition Properties">Entity Definition Properties</p></h1>

<p>These properties are part of the Entity Definition as a whole and go before the Component or Component Groups. Make sure to place them before any Components, Component Groups or Events sections or they will be ignored.</br></p>

<h2><p id="format_version">format_version</p></h2>

<p>Specifies the version of the game this entity was made in. If the version is lower than the current version, any changes made to the entity in the vanilla version will be applied to it.</br><br></p>

<h2>Code Example</h2>
<p>Example<br / ></p>

```json
{
  "format_version": "1.8.0",
  "minecraft:entity": {
    "component_groups": {
      ...
    }
    ...
  }
}
```

 </br>
<br><br>

<h1><p id="Entity Description Properties">Entity Description Properties</p></h1>

<p>This section defines properties required to identify and construct the entity</br></p>

<h2><p id="Entity Description Properties">Entity Description Properties</p></h2>



<h3><p id="identifier">identifier</p></h3>

<p>Sets the name for this entity's description.</br>

</p><table>
<tr> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>String</td>
<td></td>
<td>The identifier for this entity</br></td>
</tr>
</table>
<br>

<h3><p id="is_spawnable">is_spawnable</p></h3>

<p>Sets whether or not this entity has a spawn egg in the creative ui.</br>

</p><table>
<tr> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>Boolean</td>
<td>false</td>
<td>Set to determine if this entity has a spawn egg.</br></td>
</tr>
</table>
<br>

<h3><p id="is_summonable">is_summonable</p></h3>

<p>Sets whether or not we can summon this entity using commands such as /summon.</br>

</p><table>
<tr> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>Boolean</td>
<td>false</td>
<td>Flag to mark this entity as being summonable or not.</br></td>
</tr>
</table>
<br>

<h3><p id="runtime_identifier">runtime_identifier</p></h3>

<p>Sets the name for the Vanilla Minecraft identifier this entity will use to build itself from.</br>

</p><table>
<tr> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>String</td>
<td></td>
<td>The identifier for the class to construct this entity with</br></td>
</tr>
</table>
<br>

<h3><p id="spawn_category">spawn_category</p></h3>

<p>Sets the Spawn Category type of this entity. This entity will spawn with the rest of this Spawn Category type.</br>

</p><table>
<tr> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>String</td>
<td></td>
<td>The Spawn Category type of this entity, used to spawn the entity.</br></td>
</tr>
</table>
<br>

<br><br>

<h2><p id="animations">animations</p></h2>

<p>Sets the mapping of internal animation references to actual animations.  This is a JSON Object of name/animation pairs</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>animation</td>
<td>String</td>
<td>none</td>
<td>Actual animation to use</br></td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>none</td>
<td>Internal (to the entity) name of this animation entry</br></td>
</tr>
</table>
<br>

<h2><p id="scripts">scripts</p></h2>

<p>Sets the mapping of internal animation controller references to actual animation controller.  This is a JSON Array of name/animation-controller pairs</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>animation controller</td>
<td>String</td>
<td>none</td>
<td>Actual animation to use</br></td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td>none</td>
<td>Internal (to the entity) name of this animation entry</br></td>
</tr>
</table>
<br>

<br><br>

<h1><p id="ID Lists">ID Lists</p></h1>



<h2><p id="AI Goals">AI Goals</p></h2>



<table>
<tr> <th>JSON Name</th> <th>ID</th> </tr>
<tr>
<td>minecraft:behavior.admire_item</td>
<td>1024844406</br></td>
</tr>
<tr>
<td>minecraft:behavior.avoid_block (See JSON Schema since 1.21.120)</td>
<td>11673217032596464851</br></td>
</tr>
<tr>
<td>minecraft:behavior.avoid_mob_type (See JSON Schema since 1.21.120)</td>
<td>12619167115468661473</br></td>
</tr>
<tr>
<td>minecraft:behavior.barter</td>
<td>536670686</br></td>
</tr>
<tr>
<td>minecraft:behavior.beg</td>
<td>1346418048</br></td>
</tr>
<tr>
<td>minecraft:behavior.break_door</td>
<td>-1798237626</br></td>
</tr>
<tr>
<td>minecraft:behavior.breed</td>
<td>51166360</br></td>
</tr>
<tr>
<td>minecraft:behavior.celebrate (See JSON Schema since 1.26.10)</td>
<td>17074932802256079406</br></td>
</tr>
<tr>
<td>minecraft:behavior.celebrate_survive (See JSON Schema since 1.26.10)</td>
<td>6763350374048628971</br></td>
</tr>
<tr>
<td>minecraft:behavior.charge_attack (See JSON Schema since 1.21.100)</td>
<td>17135737530272528235</br></td>
</tr>
<tr>
<td>minecraft:behavior.charge_held_item (See JSON Schema since 1.26.40)</td>
<td>13883018417049668296</br></td>
</tr>
<tr>
<td>minecraft:behavior.circle_around_anchor (See JSON Schema since 1.21.100)</td>
<td>10683034454299639524</br></td>
</tr>
<tr>
<td>minecraft:behavior.controlled_by_player (See JSON Schema since 1.21.100)</td>
<td>6293745006137368026</br></td>
</tr>
<tr>
<td>minecraft:behavior.croak (See JSON Schema since 1.26.30)</td>
<td>2149446355064465303</br></td>
</tr>
<tr>
<td>minecraft:behavior.defend_trusted_target</td>
<td>2070046390</br></td>
</tr>
<tr>
<td>minecraft:behavior.defend_village_target (See JSON Schema since 1.26.0)</td>
<td>1487127750537632253</br></td>
</tr>
<tr>
<td>minecraft:behavior.delayed_attack (See JSON Schema since 1.26.0)</td>
<td>5456584054387957539</br></td>
</tr>
<tr>
<td>minecraft:behavior.dig (See JSON Schema since 1.21.120)</td>
<td>1960392148256567422</br></td>
</tr>
<tr>
<td>minecraft:behavior.door_interact</td>
<td>-286762735</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragonchargeplayer (See JSON Schema since 1.26.0)</td>
<td>13184085231436342532</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragondeath</td>
<td>-1541162059</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragonflaming (See JSON Schema since 1.21.100)</td>
<td>347128835287996895</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragonholdingpattern</td>
<td>1066617362</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragonlanding</td>
<td>-152352492</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragonscanning</td>
<td>-1003941066</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragonstrafeplayer (See JSON Schema since 1.26.0)</td>
<td>4998305550180829629</br></td>
</tr>
<tr>
<td>minecraft:behavior.dragontakeoff</td>
<td>-1912535317</br></td>
</tr>
<tr>
<td>minecraft:behavior.drink_milk (See JSON Schema since 1.21.120)</td>
<td>14323617142891735146</br></td>
</tr>
<tr>
<td>minecraft:behavior.drink_potion</td>
<td>277029334</br></td>
</tr>
<tr>
<td>minecraft:behavior.drop_item_for (See JSON Schema since 1.26.10)</td>
<td>5376378384288983894</br></td>
</tr>
<tr>
<td>minecraft:behavior.eat_block (See JSON Schema since 1.26.40)</td>
<td>8135000037169854404</br></td>
</tr>
<tr>
<td>minecraft:behavior.eat_carried_item</td>
<td>-184757575</br></td>
</tr>
<tr>
<td>minecraft:behavior.eat_mob (See JSON Schema since 1.21.100)</td>
<td>17437542916452098121</br></td>
</tr>
<tr>
<td>minecraft:behavior.emerge (See JSON Schema since 1.26.30)</td>
<td>15064750849233602384</br></td>
</tr>
<tr>
<td>minecraft:behavior.enderman_leave_block</td>
<td>-717580550</br></td>
</tr>
<tr>
<td>minecraft:behavior.enderman_take_block</td>
<td>-537294220</br></td>
</tr>
<tr>
<td>minecraft:behavior.equip_item (See JSON Schema since 1.26.20)</td>
<td>9297102446755799832</br></td>
</tr>
<tr>
<td>minecraft:behavior.explore_outskirts (See JSON Schema since 1.21.130)</td>
<td>13285467020746982065</br></td>
</tr>
<tr>
<td>minecraft:behavior.fertilize_farm_block (See JSON Schema since 1.26.10)</td>
<td>8807884663303834620</br></td>
</tr>
<tr>
<td>minecraft:behavior.find_cover</td>
<td>-1231227755</br></td>
</tr>
<tr>
<td>minecraft:behavior.find_mount</td>
<td>731306871</br></td>
</tr>
<tr>
<td>minecraft:behavior.find_underwater_treasure</td>
<td>-1602192311</br></td>
</tr>
<tr>
<td>minecraft:behavior.fire_at_target (See JSON Schema since 1.26.30)</td>
<td>7619695097155220213</br></td>
</tr>
<tr>
<td>minecraft:behavior.flee_sun</td>
<td>-617664229</br></td>
</tr>
<tr>
<td>minecraft:behavior.float</td>
<td>1758503000</br></td>
</tr>
<tr>
<td>minecraft:behavior.float_tempt</td>
<td>1075595177</br></td>
</tr>
<tr>
<td>minecraft:behavior.float_wander</td>
<td>-1122048364</br></td>
</tr>
<tr>
<td>minecraft:behavior.follow_caravan</td>
<td>9936402</br></td>
</tr>
<tr>
<td>minecraft:behavior.follow_mob</td>
<td>-1524701626</br></td>
</tr>
<tr>
<td>minecraft:behavior.follow_owner</td>
<td>1213259599</br></td>
</tr>
<tr>
<td>minecraft:behavior.follow_parent</td>
<td>2127040136</br></td>
</tr>
<tr>
<td>minecraft:behavior.follow_target_leader</td>
<td>1427460687</br></td>
</tr>
<tr>
<td>minecraft:behavior.go_and_give_items_to_noteblock (See JSON Schema since 1.26.20)</td>
<td>9542365347505798645</br></td>
</tr>
<tr>
<td>minecraft:behavior.go_and_give_items_to_owner (See JSON Schema since 1.26.20)</td>
<td>3647583814021967115</br></td>
</tr>
<tr>
<td>minecraft:behavior.go_home (See JSON Schema since 1.26.20)</td>
<td>4126467153267583706</br></td>
</tr>
<tr>
<td>minecraft:behavior.guardian_attack (See JSON Schema since 1.26.0)</td>
<td>14703472964929248026</br></td>
</tr>
<tr>
<td>minecraft:behavior.harvest_farm_block (See JSON Schema since 1.26.10)</td>
<td>12386676332865576747</br></td>
</tr>
<tr>
<td>minecraft:behavior.hide</td>
<td>-1101331718</br></td>
</tr>
<tr>
<td>minecraft:behavior.hold_ground</td>
<td>1804286487</br></td>
</tr>
<tr>
<td>minecraft:behavior.hurt_by_target</td>
<td>-1710404297</br></td>
</tr>
<tr>
<td>minecraft:behavior.inspect_bookshelf</td>
<td>40191182</br></td>
</tr>
<tr>
<td>minecraft:behavior.investigate_suspicious_location (See JSON Schema since 1.21.130)</td>
<td>5707373970465808196</br></td>
</tr>
<tr>
<td>minecraft:behavior.jump_around_target (See JSON Schema since 1.26.20)</td>
<td>7713683765903916030</br></td>
</tr>
<tr>
<td>minecraft:behavior.jump_to_block (See JSON Schema since 1.26.20)</td>
<td>4936427207419266264</br></td>
</tr>
<tr>
<td>minecraft:behavior.knockback_roar (See JSON Schema since 1.26.40)</td>
<td>14274873969460293560</br></td>
</tr>
<tr>
<td>minecraft:behavior.lay_down</td>
<td>-2074934675</br></td>
</tr>
<tr>
<td>minecraft:behavior.lay_egg</td>
<td>-1207740530</br></td>
</tr>
<tr>
<td>minecraft:behavior.leap_at_target</td>
<td>256926956</br></td>
</tr>
<tr>
<td>minecraft:behavior.make_love</td>
<td>-1551283431</br></td>
</tr>
<tr>
<td>minecraft:behavior.melee_attack (See JSON Schema since 1.26.0)</td>
<td>15809133725743735501</br></td>
</tr>
<tr>
<td>minecraft:behavior.melee_box_attack (See JSON Schema since 1.26.0)</td>
<td>17576342852909607191</br></td>
</tr>
<tr>
<td>minecraft:behavior.mingle</td>
<td>385775952</br></td>
</tr>
<tr>
<td>minecraft:behavior.mount_pathing</td>
<td>1112137677</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_around_target (See JSON Schema since 1.26.20)</td>
<td>3067626056829917199</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_indoors (See JSON Schema since 1.26.20)</td>
<td>7148739611655517612</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_outdoors (See JSON Schema since 1.26.20)</td>
<td>11020071531498447677</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_through_village</td>
<td>779377630</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_block</td>
<td>-342788833</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_land</td>
<td>-943551837</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_lava</td>
<td>-945036492</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_liquid</td>
<td>635836098</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_poi</td>
<td>-1614682114</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_random_block</td>
<td>395022171</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_village</td>
<td>-805189394</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_to_water</td>
<td>1886139445</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_towards_dwelling_restriction (See JSON Schema since 1.26.0)</td>
<td>8195853225662054220</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_towards_home_restriction (See JSON Schema since 1.26.0)</td>
<td>3350212701513833513</br></td>
</tr>
<tr>
<td>minecraft:behavior.move_towards_target</td>
<td>-166537884</br></td>
</tr>
<tr>
<td>minecraft:behavior.nap</td>
<td>992184933</br></td>
</tr>
<tr>
<td>minecraft:behavior.nearest_attackable_target (See JSON Schema since 1.26.0)</td>
<td>5929008391284244345</br></td>
</tr>
<tr>
<td>minecraft:behavior.nearest_prioritized_attackable_target</td>
<td>335414683</br></td>
</tr>
<tr>
<td>minecraft:behavior.ocelot_sit_on_block</td>
<td>-1327999383</br></td>
</tr>
<tr>
<td>minecraft:behavior.ocelotattack (See JSON Schema since 1.26.10)</td>
<td>1864655070482369691</br></td>
</tr>
<tr>
<td>minecraft:behavior.offer_flower (See JSON Schema since 1.26.10)</td>
<td>8438151071273746171</br></td>
</tr>
<tr>
<td>minecraft:behavior.open_door</td>
<td>-906200433</br></td>
</tr>
<tr>
<td>minecraft:behavior.owner_hurt_by_target</td>
<td>530667419</br></td>
</tr>
<tr>
<td>minecraft:behavior.owner_hurt_target</td>
<td>995655261</br></td>
</tr>
<tr>
<td>minecraft:behavior.panic</td>
<td>-169886247</br></td>
</tr>
<tr>
<td>minecraft:behavior.pet_sleep_with_owner</td>
<td>1379392240</br></td>
</tr>
<tr>
<td>minecraft:behavior.pickup_items</td>
<td>644287189</br></td>
</tr>
<tr>
<td>minecraft:behavior.place_block (See JSON Schema since 1.26.30)</td>
<td>18369612666224141828</br></td>
</tr>
<tr>
<td>minecraft:behavior.play (See JSON Schema since 1.26.10)</td>
<td>362519989320245725</br></td>
</tr>
<tr>
<td>minecraft:behavior.play_dead (See JSON Schema since 1.26.10)</td>
<td>8875808673684851850</br></td>
</tr>
<tr>
<td>minecraft:behavior.player_ride_tamed</td>
<td>603869698</br></td>
</tr>
<tr>
<td>minecraft:behavior.raid_garden</td>
<td>-1145687602</br></td>
</tr>
<tr>
<td>minecraft:behavior.ram_attack (See JSON Schema since 1.26.10)</td>
<td>6724433720537763462</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_breach</td>
<td>928528911</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_fly</td>
<td>-446385505</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_hover</td>
<td>-1797323808</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_look_around</td>
<td>1177762851</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_look_around_and_sit</td>
<td>-1368070166</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_search_and_dig (See JSON Schema since 1.26.10)</td>
<td>1450281398603630950</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_sitting</td>
<td>1722716662</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_stroll</td>
<td>-1643504294</br></td>
</tr>
<tr>
<td>minecraft:behavior.random_swim</td>
<td>-1465281278</br></td>
</tr>
<tr>
<td>minecraft:behavior.ranged_attack (See JSON Schema since 1.26.40)</td>
<td>6902083698709929224</br></td>
</tr>
<tr>
<td>minecraft:behavior.receive_love</td>
<td>1156694272</br></td>
</tr>
<tr>
<td>minecraft:behavior.restrict_open_door</td>
<td>715583988</br></td>
</tr>
<tr>
<td>minecraft:behavior.restrict_sun</td>
<td>-382716017</br></td>
</tr>
<tr>
<td>minecraft:behavior.rise_to_liquid_level</td>
<td>-950950337</br></td>
</tr>
<tr>
<td>minecraft:behavior.roar (See JSON Schema since 1.21.110)</td>
<td>955363010492591411</br></td>
</tr>
<tr>
<td>minecraft:behavior.roll</td>
<td>817471653</br></td>
</tr>
<tr>
<td>minecraft:behavior.run_around_like_crazy</td>
<td>-1390363669</br></td>
</tr>
<tr>
<td>minecraft:behavior.scared</td>
<td>-1643945926</br></td>
</tr>
<tr>
<td>minecraft:behavior.send_event</td>
<td>-823429137</br></td>
</tr>
<tr>
<td>minecraft:behavior.share_items</td>
<td>2045906118</br></td>
</tr>
<tr>
<td>minecraft:behavior.silverfish_merge_with_stone</td>
<td>321908121</br></td>
</tr>
<tr>
<td>minecraft:behavior.silverfish_wake_up_friends</td>
<td>484391748</br></td>
</tr>
<tr>
<td>minecraft:behavior.skeleton_horse_trap</td>
<td>530952387</br></td>
</tr>
<tr>
<td>minecraft:behavior.sleep</td>
<td>-1811763</br></td>
</tr>
<tr>
<td>minecraft:behavior.slime_attack (See JSON Schema since 1.21.110)</td>
<td>10551302716455748080</br></td>
</tr>
<tr>
<td>minecraft:behavior.slime_float (See JSON Schema since 1.21.110)</td>
<td>12028999845868286476</br></td>
</tr>
<tr>
<td>minecraft:behavior.slime_keep_on_jumping (See JSON Schema since 1.21.110)</td>
<td>7774985779375551490</br></td>
</tr>
<tr>
<td>minecraft:behavior.slime_random_direction (See JSON Schema since 1.21.110)</td>
<td>12283841380565759883</br></td>
</tr>
<tr>
<td>minecraft:behavior.snacking</td>
<td>875141064</br></td>
</tr>
<tr>
<td>minecraft:behavior.sneeze</td>
<td>1528584076</br></td>
</tr>
<tr>
<td>minecraft:behavior.sniff (See JSON Schema since 1.21.110)</td>
<td>5511693697264850991</br></td>
</tr>
<tr>
<td>minecraft:behavior.sonic_boom (See JSON Schema since 1.21.110)</td>
<td>17472690819733335393</br></td>
</tr>
<tr>
<td>minecraft:behavior.squid_dive</td>
<td>1626998843</br></td>
</tr>
<tr>
<td>minecraft:behavior.squid_flee</td>
<td>1304043261</br></td>
</tr>
<tr>
<td>minecraft:behavior.squid_idle</td>
<td>1741234679</br></td>
</tr>
<tr>
<td>minecraft:behavior.squid_move_away_from_ground</td>
<td>892387674</br></td>
</tr>
<tr>
<td>minecraft:behavior.squid_out_of_water</td>
<td>-1347598607</br></td>
</tr>
<tr>
<td>minecraft:behavior.stalk_and_pounce_on_target</td>
<td>-1248479202</br></td>
</tr>
<tr>
<td>minecraft:behavior.stay_near_noteblock (See JSON Schema since 1.21.110)</td>
<td>353733443286183369</br></td>
</tr>
<tr>
<td>minecraft:behavior.stay_while_sitting</td>
<td>1346980478</br></td>
</tr>
<tr>
<td>minecraft:behavior.stomp_attack (See JSON Schema since 1.26.0)</td>
<td>10348868804668906272</br></td>
</tr>
<tr>
<td>minecraft:behavior.stomp_turtle_egg</td>
<td>851839416</br></td>
</tr>
<tr>
<td>minecraft:behavior.stroll_towards_village</td>
<td>-1563831906</br></td>
</tr>
<tr>
<td>minecraft:behavior.summon_entity</td>
<td>-2005850647</br></td>
</tr>
<tr>
<td>minecraft:behavior.swell</td>
<td>-1473132493</br></td>
</tr>
<tr>
<td>minecraft:behavior.swim_idle (See JSON Schema since 1.21.110)</td>
<td>454794286552255810</br></td>
</tr>
<tr>
<td>minecraft:behavior.swim_up_for_breath (See JSON Schema since 1.21.110)</td>
<td>7965902647256278910</br></td>
</tr>
<tr>
<td>minecraft:behavior.swim_wander (See JSON Schema since 1.21.110)</td>
<td>13632521305782430415</br></td>
</tr>
<tr>
<td>minecraft:behavior.swim_with_entity (See JSON Schema since 1.26.10)</td>
<td>13788007980493569758</br></td>
</tr>
<tr>
<td>minecraft:behavior.swoop_attack (See JSON Schema since 1.21.110)</td>
<td>6088369849583684812</br></td>
</tr>
<tr>
<td>minecraft:behavior.take_block (See JSON Schema since 1.26.30)</td>
<td>9820957076011842640</br></td>
</tr>
<tr>
<td>minecraft:behavior.take_flower (See JSON Schema since 1.26.10)</td>
<td>4682591572767643232</br></td>
</tr>
<tr>
<td>minecraft:behavior.teleport_to_owner (See JSON Schema since 1.26.10)</td>
<td>2629175679907265770</br></td>
</tr>
<tr>
<td>minecraft:behavior.tempt</td>
<td>422904556</br></td>
</tr>
<tr>
<td>minecraft:behavior.timer_flag_1 (See JSON Schema since 1.26.0)</td>
<td>16476833729422668202</br></td>
</tr>
<tr>
<td>minecraft:behavior.timer_flag_2 (See JSON Schema since 1.26.0)</td>
<td>7435768323518038841</br></td>
</tr>
<tr>
<td>minecraft:behavior.timer_flag_3 (See JSON Schema since 1.26.0)</td>
<td>3895568807511425288</br></td>
</tr>
<tr>
<td>minecraft:behavior.trade_interest</td>
<td>-574851053</br></td>
</tr>
<tr>
<td>minecraft:behavior.trade_with_player (See JSON Schema since 1.26.10)</td>
<td>17025540749178763770</br></td>
</tr>
<tr>
<td>minecraft:behavior.vex_copy_owner_target</td>
<td>-643459543</br></td>
</tr>
<tr>
<td>minecraft:behavior.vex_random_move</td>
<td>-1117822165</br></td>
</tr>
<tr>
<td>minecraft:behavior.wither_random_attack_pos_goal</td>
<td>-528895885</br></td>
</tr>
<tr>
<td>minecraft:behavior.wither_target_highest_damage</td>
<td>-1065562072</br></td>
</tr>
<tr>
<td>minecraft:behavior.work (See JSON Schema since 1.26.10)</td>
<td>16170774313464809654</br></td>
</tr>
<tr>
<td>minecraft:behavior.work_composter (See JSON Schema since 1.26.10)</td>
<td>9648954836216570845</br></td>
</tr>
</table>
<br>

<h2><p id="Attributes">Attributes</p></h2>



<table>
<tr> <th>JSON Name</th> <th>ID</th> </tr>
<tr>
<td>minecraft:attack</td>
<td>1651346034</br></td>
</tr>
<tr>
<td>minecraft:spell_effects</td>
<td>523264365</br></td>
</tr>
</table>
<br>

<h2><p id="Components">Components</p></h2>



<table>
<tr> <th>JSON Name</th> <th>ID</th> </tr>
<tr>
<td></td>
<td>-2078137563</br></td>
</tr>
<tr>
<td>minecraft:addrider</td>
<td>-1014528905</br></td>
</tr>
<tr>
<td>minecraft:admire_item</td>
<td>-1838165406</br></td>
</tr>
<tr>
<td>minecraft:ageable</td>
<td>1092934985</br></td>
</tr>
<tr>
<td>minecraft:angry</td>
<td>725411499</br></td>
</tr>
<tr>
<td>minecraft:annotation.break_door</td>
<td>2116838963</br></td>
</tr>
<tr>
<td>minecraft:area_attack</td>
<td>1169114880</br></td>
</tr>
<tr>
<td>minecraft:attack_cooldown</td>
<td>-1439360398</br></td>
</tr>
<tr>
<td>minecraft:block_climber</td>
<td>-505801518</br></td>
</tr>
<tr>
<td>minecraft:block_sensor</td>
<td>1944169706</br></td>
</tr>
<tr>
<td>minecraft:boostable</td>
<td>-8316315</br></td>
</tr>
<tr>
<td>minecraft:boss</td>
<td>-1309638025</br></td>
</tr>
<tr>
<td>minecraft:break_blocks</td>
<td>-944056304</br></td>
</tr>
<tr>
<td>minecraft:breathable</td>
<td>-707187232</br></td>
</tr>
<tr>
<td>minecraft:breedable</td>
<td>-1616430100</br></td>
</tr>
<tr>
<td>minecraft:bribeable</td>
<td>-2125526908</br></td>
</tr>
<tr>
<td>minecraft:burns_in_daylight</td>
<td>1256874605</br></td>
</tr>
<tr>
<td>minecraft:can_join_raid</td>
<td>-1847990870</br></td>
</tr>
<tr>
<td>minecraft:celebrate_hunt</td>
<td>-789611239</br></td>
</tr>
<tr>
<td>minecraft:collision_box</td>
<td>-1277663508</br></td>
</tr>
<tr>
<td>minecraft:combat_regeneration</td>
<td>-315365016</br></td>
</tr>
<tr>
<td>minecraft:conditional_bandwidth_optimization</td>
<td>1333085468</br></td>
</tr>
<tr>
<td>minecraft:custom_hit_test</td>
<td>2035968892</br></td>
</tr>
<tr>
<td>minecraft:damage_over_time</td>
<td>-656420526</br></td>
</tr>
<tr>
<td>minecraft:damage_sensor</td>
<td>-82616534</br></td>
</tr>
<tr>
<td>minecraft:dash_action</td>
<td>-1446083519</br></td>
</tr>
<tr>
<td>minecraft:despawn</td>
<td>1674909940</br></td>
</tr>
<tr>
<td>minecraft:dimension_bound</td>
<td>-1843592159</br></td>
</tr>
<tr>
<td>minecraft:drying_out_timer</td>
<td>2113510784</br></td>
</tr>
<tr>
<td>minecraft:entity_armor_equipment_slot_mapping</td>
<td>388041038</br></td>
</tr>
<tr>
<td>minecraft:entity_sensor</td>
<td>-406052184</br></td>
</tr>
<tr>
<td>minecraft:environment_sensor</td>
<td>687748970</br></td>
</tr>
<tr>
<td>minecraft:equip_item</td>
<td>-1774220620</br></td>
</tr>
<tr>
<td>minecraft:equippable</td>
<td>-1164142226</br></td>
</tr>
<tr>
<td>minecraft:exhaustion_values</td>
<td>1522147793</br></td>
</tr>
<tr>
<td>minecraft:experience_reward</td>
<td>-1992597900</br></td>
</tr>
<tr>
<td>minecraft:explode</td>
<td>-1683058581</br></td>
</tr>
<tr>
<td>minecraft:flocking</td>
<td>1967597361</br></td>
</tr>
<tr>
<td>minecraft:free_camera_controlled</td>
<td>-1826251563</br></td>
</tr>
<tr>
<td>minecraft:game_event_movement_tracking</td>
<td>763815151</br></td>
</tr>
<tr>
<td>minecraft:genetics</td>
<td>-82484670</br></td>
</tr>
<tr>
<td>minecraft:giveable</td>
<td>1739199795</br></td>
</tr>
<tr>
<td>minecraft:group_size</td>
<td>-1997375941</br></td>
</tr>
<tr>
<td>minecraft:grows_crop</td>
<td>43636353</br></td>
</tr>
<tr>
<td>minecraft:heartbeat</td>
<td>2102942906</br></td>
</tr>
<tr>
<td>minecraft:home</td>
<td>610829097</br></td>
</tr>
<tr>
<td>minecraft:hurt_on_condition</td>
<td>163715083</br></td>
</tr>
<tr>
<td>minecraft:inside_block_notifier</td>
<td>-377593253</br></td>
</tr>
<tr>
<td>minecraft:insomnia</td>
<td>-300455606</br></td>
</tr>
<tr>
<td>minecraft:instant_despawn</td>
<td>-634288138</br></td>
</tr>
<tr>
<td>minecraft:interact</td>
<td>-1996861528</br></td>
</tr>
<tr>
<td>minecraft:inventory</td>
<td>1941951218</br></td>
</tr>
<tr>
<td>minecraft:item_hopper</td>
<td>-447601772</br></td>
</tr>
<tr>
<td>minecraft:leashable</td>
<td>893445039</br></td>
</tr>
<tr>
<td>minecraft:leashable_to</td>
<td>1636924761</br></td>
</tr>
<tr>
<td>minecraft:looked_at</td>
<td>-1189178052</br></td>
</tr>
<tr>
<td>minecraft:mob_effect</td>
<td>490430596</br></td>
</tr>
<tr>
<td>minecraft:mob_effect_immunity</td>
<td>1589547531</br></td>
</tr>
<tr>
<td>minecraft:nameable</td>
<td>-595398763</br></td>
</tr>
<tr>
<td>minecraft:navigation.climb</td>
<td>-1075360945</br></td>
</tr>
<tr>
<td>minecraft:navigation.float</td>
<td>-842998036</br></td>
</tr>
<tr>
<td>minecraft:navigation.fly</td>
<td>-1997823129</br></td>
</tr>
<tr>
<td>minecraft:navigation.generic</td>
<td>1768002583</br></td>
</tr>
<tr>
<td>minecraft:navigation.hover</td>
<td>-769247640</br></td>
</tr>
<tr>
<td>minecraft:navigation.swim</td>
<td>1908076634</br></td>
</tr>
<tr>
<td>minecraft:navigation.walk</td>
<td>1909033775</br></td>
</tr>
<tr>
<td>minecraft:npc</td>
<td>1140005505</br></td>
</tr>
<tr>
<td>minecraft:on_death</td>
<td>-49357854</br></td>
</tr>
<tr>
<td>minecraft:on_friendly_anger</td>
<td>-1009986313</br></td>
</tr>
<tr>
<td>minecraft:on_hurt</td>
<td>-1028603471</br></td>
</tr>
<tr>
<td>minecraft:on_hurt_by_player</td>
<td>-599009831</br></td>
</tr>
<tr>
<td>minecraft:on_ignite</td>
<td>-1911489054</br></td>
</tr>
<tr>
<td>minecraft:on_start_landing</td>
<td>-555648368</br></td>
</tr>
<tr>
<td>minecraft:on_start_takeoff</td>
<td>426083399</br></td>
</tr>
<tr>
<td>minecraft:on_target_acquired</td>
<td>1063277906</br></td>
</tr>
<tr>
<td>minecraft:on_target_escape</td>
<td>-1373130027</br></td>
</tr>
<tr>
<td>minecraft:on_wake_with_owner</td>
<td>-1543219003</br></td>
</tr>
<tr>
<td>minecraft:out_of_control</td>
<td>-639930856</br></td>
</tr>
<tr>
<td>minecraft:peek</td>
<td>-863721039</br></td>
</tr>
<tr>
<td>minecraft:physics</td>
<td>1021552959</br></td>
</tr>
<tr>
<td>minecraft:pushable_by_block</td>
<td>-2087846040</br></td>
</tr>
<tr>
<td>minecraft:pushable_by_entity</td>
<td>-1023158512</br></td>
</tr>
<tr>
<td>minecraft:raid_trigger</td>
<td>2093209329</br></td>
</tr>
<tr>
<td>minecraft:rail_movement</td>
<td>-78235634</br></td>
</tr>
<tr>
<td>minecraft:rail_sensor</td>
<td>1273161273</br></td>
</tr>
<tr>
<td>minecraft:ravager_blocked</td>
<td>-1417579541</br></td>
</tr>
<tr>
<td>minecraft:reflect_projectiles</td>
<td>-2073986952</br></td>
</tr>
<tr>
<td>minecraft:rideable</td>
<td>1656173828</br></td>
</tr>
<tr>
<td>minecraft:scale_by_age</td>
<td>64881972</br></td>
</tr>
<tr>
<td>minecraft:scheduler</td>
<td>-684492525</br></td>
</tr>
<tr>
<td>minecraft:shooter</td>
<td>184150118</br></td>
</tr>
<tr>
<td>minecraft:sittable</td>
<td>-1376274106</br></td>
</tr>
<tr>
<td>minecraft:spawn_egg_interaction</td>
<td>698969896</br></td>
</tr>
<tr>
<td>minecraft:spawn_entity</td>
<td>1991964333</br></td>
</tr>
<tr>
<td>minecraft:suspect_tracking</td>
<td>690744457</br></td>
</tr>
<tr>
<td>minecraft:tameable</td>
<td>932870003</br></td>
</tr>
<tr>
<td>minecraft:target_nearby_sensor</td>
<td>1309819882</br></td>
</tr>
<tr>
<td>minecraft:trade_table</td>
<td>50480315</br></td>
</tr>
<tr>
<td>minecraft:transient</td>
<td>-413020544</br></td>
</tr>
<tr>
<td>minecraft:trusting</td>
<td>936499892</br></td>
</tr>
<tr>
<td>minecraft:underwater_mount_breathing</td>
<td>-1401248464</br></td>
</tr>
<tr>
<td>minecraft:variable_max_auto_step</td>
<td>-368684982</br></td>
</tr>
<tr>
<td>minecraft:vertical_movement_action</td>
<td>2076572763</br></td>
</tr>
<tr>
<td>minecraft:vibration_damper</td>
<td>1836172792</br></td>
</tr>
<tr>
<td>minecraft:vibration_listener</td>
<td>1844567337</br></td>
</tr>
<tr>
<td>minecraft:water_movement</td>
<td>-128701925</br></td>
</tr>
</table>
<br>

<h2><p id="Entity Description Properties">Entity Description Properties</p></h2>



<table>
<tr> <th>JSON Name</th> <th>ID</th> </tr>
<tr>
<td>animations</td>
<td>1232311658</br></td>
</tr>
<tr>
<td>scripts</td>
<td>-76244517</br></td>
</tr>
</table>
<br>

<h2><p id="Properties">Properties</p></h2>



<table>
<tr> <th>JSON Name</th> <th>ID</th> </tr>
<tr>
<td>minecraft:ambient_sound_interval</td>
<td>-1314051310</br></td>
</tr>
<tr>
<td>minecraft:anger_level</td>
<td>500775548</br></td>
</tr>
<tr>
<td>minecraft:barter</td>
<td>-1660828566</br></td>
</tr>
<tr>
<td>minecraft:body_rotation_always_follows_head</td>
<td>1766999981</br></td>
</tr>
<tr>
<td>minecraft:body_rotation_blocked</td>
<td>-31742338</br></td>
</tr>
<tr>
<td>minecraft:buoyant</td>
<td>-467213736</br></td>
</tr>
<tr>
<td>minecraft:can_climb</td>
<td>-550459594</br></td>
</tr>
<tr>
<td>minecraft:can_fly</td>
<td>985724318</br></td>
</tr>
<tr>
<td>minecraft:can_power_jump</td>
<td>-763124853</br></td>
</tr>
<tr>
<td>minecraft:cannot_be_attacked</td>
<td>1363084217</br></td>
</tr>
<tr>
<td>minecraft:color</td>
<td>1069623177</br></td>
</tr>
<tr>
<td>minecraft:color2</td>
<td>1429635777</br></td>
</tr>
<tr>
<td>minecraft:default_look_angle</td>
<td>-815556357</br></td>
</tr>
<tr>
<td>minecraft:economy_trade_table</td>
<td>1705466896</br></td>
</tr>
<tr>
<td>minecraft:equipment</td>
<td>714661022</br></td>
</tr>
<tr>
<td>minecraft:fire_immune</td>
<td>-1071767182</br></td>
</tr>
<tr>
<td>minecraft:floats_in_liquid</td>
<td>179778474</br></td>
</tr>
<tr>
<td>minecraft:flying_speed</td>
<td>-570508595</br></td>
</tr>
<tr>
<td>minecraft:ground_offset</td>
<td>-1816881803</br></td>
</tr>
<tr>
<td>minecraft:healable</td>
<td>-54247424</br></td>
</tr>
<tr>
<td>minecraft:ignore_cannot_be_attacked</td>
<td>2139692418</br></td>
</tr>
<tr>
<td>minecraft:input_ground_controlled</td>
<td>-646415617</br></td>
</tr>
<tr>
<td>minecraft:is_baby</td>
<td>1853172763</br></td>
</tr>
<tr>
<td>minecraft:is_charged</td>
<td>125340337</br></td>
</tr>
<tr>
<td>minecraft:is_chested</td>
<td>-817599379</br></td>
</tr>
<tr>
<td>minecraft:is_collidable</td>
<td>1703955772</br></td>
</tr>
<tr>
<td>minecraft:is_dyeable</td>
<td>1381448355</br></td>
</tr>
<tr>
<td>minecraft:is_hidden_when_invisible</td>
<td>-1553744</br></td>
</tr>
<tr>
<td>minecraft:is_ignited</td>
<td>905710223</br></td>
</tr>
<tr>
<td>minecraft:is_illager_captain</td>
<td>921912694</br></td>
</tr>
<tr>
<td>minecraft:is_pregnant</td>
<td>-1253700046</br></td>
</tr>
<tr>
<td>minecraft:is_saddled</td>
<td>1037901616</br></td>
</tr>
<tr>
<td>minecraft:is_shaking</td>
<td>523951884</br></td>
</tr>
<tr>
<td>minecraft:is_sheared</td>
<td>1154836813</br></td>
</tr>
<tr>
<td>minecraft:is_stackable</td>
<td>1184456737</br></td>
</tr>
<tr>
<td>minecraft:is_stunned</td>
<td>1818977510</br></td>
</tr>
<tr>
<td>minecraft:is_tamed</td>
<td>1646421078</br></td>
</tr>
<tr>
<td>minecraft:item_controllable</td>
<td>1868311069</br></td>
</tr>
<tr>
<td>minecraft:loot</td>
<td>1775814032</br></td>
</tr>
<tr>
<td>minecraft:mark_variant</td>
<td>663621689</br></td>
</tr>
<tr>
<td>minecraft:movement_sound_distance_offset</td>
<td>124679519</br></td>
</tr>
<tr>
<td>minecraft:offspring</td>
<td>1967660218</br></td>
</tr>
<tr>
<td>minecraft:push_through</td>
<td>-138030768</br></td>
</tr>
<tr>
<td>minecraft:renders_when_invisible</td>
<td>-1395968564</br></td>
</tr>
<tr>
<td>minecraft:rotation_axis_aligned</td>
<td>-882714065</br></td>
</tr>
<tr>
<td>minecraft:rotation_locked_to_vehicle</td>
<td>1649167510</br></td>
</tr>
<tr>
<td>minecraft:scale</td>
<td>77854436</br></td>
</tr>
<tr>
<td>minecraft:shareables</td>
<td>1301057082</br></td>
</tr>
<tr>
<td>minecraft:skin_id</td>
<td>1838729593</br></td>
</tr>
<tr>
<td>minecraft:sound_volume</td>
<td>937951776</br></td>
</tr>
<tr>
<td>minecraft:strength</td>
<td>648564399</br></td>
</tr>
<tr>
<td>minecraft:tamemount</td>
<td>1615660288</br></td>
</tr>
<tr>
<td>minecraft:teleport</td>
<td>-1900891127</br></td>
</tr>
<tr>
<td>minecraft:timer</td>
<td>1862095863</br></td>
</tr>
<tr>
<td>minecraft:type_family</td>
<td>-255011285</br></td>
</tr>
<tr>
<td>minecraft:uses_legacy_friction</td>
<td>1205386943</br></td>
</tr>
<tr>
<td>minecraft:variant</td>
<td>-1789583977</br></td>
</tr>
<tr>
<td>minecraft:walk_animation_speed</td>
<td>972393614</br></td>
</tr>
<tr>
<td>minecraft:wants_jockey</td>
<td>1832515141</br></td>
</tr>
</table>
<br>

<h2><p id="Triggers">Triggers</p></h2>

<br>

<br><br>

<h1><p id="Properties">Properties</p></h1>



<h2><p id="minecraft:ambient_sound_interval">minecraft:ambient_sound_interval</p></h2>

<p>Sets the entity's delay between playing its ambient sound.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>event_name</td>
<td>String</td>
<td>ambient</td>
<td>Level sound event to be played as the ambient sound.</br></td>
</tr>
<tr>
<td>event_names</td>
<td>Array</td>
<td></td>
<td>List of dynamic level sound events, with conditions for choosing between them. Evaluated in order, first one wins. If none evaluate to true, 'event_name' will take precedence.</br><h5><p id="condition">condition</p></h5>

The condition that must be satisfied to select the given ambient sound</br><br>

<h5><p id="event_name">event_name</p></h5>

Level sound event to be played as the ambient sound</br><br>

</td>
</tr>
<tr>
<td>range</td>
<td>Decimal</td>
<td>16.000000</td>
<td>Maximum time in seconds to randomly add to the ambient sound delay time.</br></td>
</tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>8.000000</td>
<td>Minimum time in seconds before the entity plays its ambient sound again.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:anger_level">minecraft:anger_level</p></h2>

<p>Allows this entity to track anger towards a set of nuisances.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>anger_decrement_interval</td>
<td>Decimal</td>
<td>1.000000</td>
<td>Anger level will decay over time. Defines how often anger towards all nuisances will be decreased by one.</br></td>
</tr>
<tr>
<td>angry_boost</td>
<td>Positive Integer</td>
<td>20</td>
<td>Anger boost applied to angry threshold when mob gets angry.</br></td>
</tr>
<tr>
<td>angry_threshold</td>
<td>Positive Integer</td>
<td>80</td>
<td>Threshold that define when the mob is considered angry at a nuisance.</br></td>
</tr>
<tr>
<td>default_annoyingness</td>
<td>String</td>
<td>0</td>
<td>The default amount of annoyingness for any given nuisance. Specifies how much to raise anger level on each provocation.</br></td>
</tr>
<tr>
<td>max_anger</td>
<td>Positive Integer</td>
<td>100</td>
<td>The maximum anger level that can be reached. Applies to any nuisance.</br></td>
</tr>
<tr>
<td>nuisance_filter</td>
<td>Minecraft Filter</td>
<td></td>
<td>Filter that is applied to determine if a mob can be a nuisance.</br></td>
</tr>
<tr>
<td>on_increase_sounds</td>
<td>Array</td>
<td></td>
<td>Sounds to play when the entity is getting provoked. Evaluated in order. First matching condition wins.</br><h5><p id="condition">condition</p></h5>

A Molang expression describing under which conditions to play this sound, given that the entity was provoked.</br><br>

<h5><p id="sound">sound</p></h5>

The sound to play.</br><br>

</td>
</tr>
<tr>
<td>remove_targets_below_angry_threshold</td>
<td>Boolean</td>
<td>1</td>
<td>Defines if the mob should remove target if it falls below 'angry' threshold.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:barter">minecraft:barter</p></h2>

<p>Enables the component to drop an item as a barter exchange.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>barter_table</td>
<td>String</td>
<td></td>
<td>Loot table that's used to drop a random item.</br></td>
</tr>
<tr>
<td>cooldown_after_being_attacked</td>
<td>Integer</td>
<td>10</td>
<td>Duration, in seconds, for which mob won't barter items if it was hurt.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:body_rotation_always_follows_head">minecraft:body_rotation_always_follows_head</p></h2>

<p>Causes the entity's body rotation to match the one of their head.</br>Does not override the "minecraft:body_rotation_blocked" component.</br><br></p>

<h2><p id="minecraft:body_rotation_blocked">minecraft:body_rotation_blocked</p></h2>

<p>When set, the entity will no longer visually rotate their body to match their facing direction.</br><br></p>

<h2><p id="minecraft:buoyant">minecraft:buoyant</p></h2>

<p>Enables an entity to float on the specified liquid blocks.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>apply_gravity</td>
<td>Boolean</td>
<td>true</td>
<td>Applies gravity each tick. Causes "movement_type" to be more impactful, but also gravity to be applied more intensely outside liquids.</br></td>
</tr>
<tr>
<td>base_buoyancy</td>
<td>Decimal</td>
<td>1.0</td>
<td>Base buoyancy used to calculate how much will a entity float.</br></td>
</tr>
<tr>
<td>big_wave_probability</td>
<td>Decimal</td>
<td>0.03</td>
<td>Probability for a big wave hitting the entity. Only used if "movement_type" is "waves".</br></td>
</tr>
<tr>
<td>big_wave_speed</td>
<td>Decimal</td>
<td>10.0</td>
<td>Multiplier for the speed to make a big wave. Triggered depending on "big_wave_probability".</br></td>
</tr>
<tr>
<td>can_auto_step_from_liquid</td>
<td>Boolean</td>
<td>false</td>
<td>Whether the entity can move out of a liquid block to a neighboring solid block if pushed against it.</br></td>
</tr>
<tr>
<td>drag_down_on_buoyancy_removed</td>
<td>Decimal</td>
<td>0.0</td>
<td>How much an entity will be dragged down when the component is removed.</br></td>
</tr>
<tr>
<td>liquid_blocks</td>
<td>List</td>
<td></td>
<td>List of blocks this entity can float on. Must be a liquid block.</br></td>
</tr>
<tr>
<td>movement_type</td>
<td>String</td>
<td>waves</td>
<td>Type of vertical movement applied to the entity:</br>"waves", simulates wave movement based on the entity speed.</br>"bobbing", simulates waves going through.</br>"none", simulates waves going through.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:can_climb">minecraft:can_climb</p></h2>

<p>Allows this entity to climb up ladders.</br><br></p>

<h2><p id="minecraft:can_fly">minecraft:can_fly</p></h2>

<p>Marks the entity as being able to fly, the pathfinder won't be restricted to paths where a solid block is required underneath it.</br><br></p>

<h2><p id="minecraft:can_power_jump">minecraft:can_power_jump</p></h2>

<p>Allows the entity to power jump like the Horse does in Vanilla.</br><br></p>

<h2><p id="minecraft:cannot_be_attacked">minecraft:cannot_be_attacked</p></h2>

<p>When set, blocks entities from attacking the owner entity unless they have the "minecraft:ignore_cannot_be_attacked" component.</br><br></p>

<h2><p id="minecraft:color">minecraft:color</p></h2>

<p>Defines the entity's color. Only works on vanilla entities that have predefined color values (sheep, llama, shulker).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Integer</td>
<td>0</td>
<td>The Palette Color value of the entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:color2">minecraft:color2</p></h2>

<p>Defines the entity's second texture color. Only works on vanilla entities that have a second predefined color values (tropical fish).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Integer</td>
<td>0</td>
<td>The second Palette Color value of the entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:default_look_angle">minecraft:default_look_angle</p></h2>

<p>Sets this entity's default head rotation angle.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>0.0f</td>
<td>Angle in degrees.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:economy_trade_table">minecraft:economy_trade_table</p></h2>

<p>Defines this entity's ability to trade with players.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>convert_trades_economy</td>
<td>Boolean</td>
<td>false</td>
<td>Whether legacy trade data is converted into economy trade data.</br></td>
</tr>
<tr>
<td>cured_discount</td>
<td>JSON Object</td>
<td>{ "min": -25, "max": -20 }</td>
<td>Range of cured villager discounts applied to trade prices.</br></td>
</tr>
<tr>
<td>display_name</td>
<td>String</td>
<td></td>
<td>The entity localization key used for the trading UI display name.</br></td>
</tr>
<tr>
<td>hero_demand_discount</td>
<td>Integer</td>
<td>-4</td>
<td>Additional demand discount applied while the player has Hero of the Village.</br></td>
</tr>
<tr>
<td>max_cured_discount</td>
<td>JSON Object</td>
<td>{ "min": -25, "max": -20 }</td>
<td>Maximum allowed range for cured villager discounts.</br></td>
</tr>
<tr>
<td>max_nearby_cured_discount</td>
<td>Integer</td>
<td>-200</td>
<td>Most negative nearby cured villager discount allowed by legacy pricing.</br></td>
</tr>
<tr>
<td>nearby_cured_discount</td>
<td>Integer</td>
<td>-20</td>
<td>Nearby cured villager discount step applied by legacy pricing.</br></td>
</tr>
<tr>
<td>new_screen</td>
<td>Boolean</td>
<td>false</td>
<td>Whether this trader uses the newer trade screen implementation.</br></td>
</tr>
<tr>
<td>persist_trades</td>
<td>Boolean</td>
<td>false</td>
<td>Whether generated offers are persisted with the actor save data.</br></td>
</tr>
<tr>
<td>show_trade_screen</td>
<td>Boolean</td>
<td>true</td>
<td>Whether interacting with this trader opens the trade screen.</br></td>
</tr>
<tr>
<td>table</td>
<td>String</td>
<td></td>
<td>Path to the trade table JSON that defines available offers.</br></td>
</tr>
<tr>
<td>use_legacy_price_formula</td>
<td>Boolean</td>
<td>false</td>
<td>Whether legacy price calculations are used instead of the newer pricing formula.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:equipment">minecraft:equipment</p></h2>

<p>Sets the Equipment table to use for this Entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>slot_drop_chance</td>
<td>List</td>
<td></td>
<td>A list of slots with the chance to drop an equipped item from that slot.</br></td>
</tr>
<tr>
<td>table</td>
<td>String</td>
<td></td>
<td>The file path to the equipment table, relative to the behavior pack's root.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:fire_immune">minecraft:fire_immune</p></h2>

<p>Sets that this entity doesn't take damage from fire.</br><br></p>

<h2><p id="minecraft:floats_in_liquid">minecraft:floats_in_liquid</p></h2>

<p>Sets that this entity can float in liquid blocks.</br><br></p>

<h2><p id="minecraft:flying_speed">minecraft:flying_speed</p></h2>

<p>Speed in Blocks that this entity flies at.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>0.02</td>
<td>Flying speed in blocks per tick.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:ground_offset">minecraft:ground_offset</p></h2>

<p>Sets the offset from the ground that the entity is actually at.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>0.0</td>
<td>The value of the entity's offset from the terrain, in blocks.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:healable">minecraft:healable</p></h2>

<p>Defines the interactions with this entity for healing it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>The filter group that defines the conditions for using this item to heal the entity.</br></td>
</tr>
<tr>
<td>force_use</td>
<td>Boolean</td>
<td>false</td>
<td>Determines if item can be used regardless of entity being at full health.</br></td>
</tr>
<tr>
<td>items</td>
<td>Array</td>
<td></td>
<td>The array of items that can be used to heal this entity.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>effects</td>
<td>Array</td>
<td></td>
<td>The effects to apply when this item is used to heal the entity.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>amplifier</td>
<td>Integer</td>
<td>1</td>
<td>The amplifier of the effect.</br></td>
</tr>
<tr>
<td>chance</td>
<td>Decimal</td>
<td>1.00</td>
<td>The chance that the effect is applied.</br></td>
</tr>
<tr>
<td>duration</td>
<td>String</td>
<td>0</td>
<td>The duration of the effect in seconds, or "infinite".</br></td>
</tr>
<tr>
<td>name</td>
<td>String</td>
<td></td>
<td>The name of the effect to apply.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>heal_amount</td>
<td>Integer</td>
<td>1</td>
<td>The amount of health this entity gains when fed this item.</br></td>
</tr>
<tr>
<td>item</td>
<td>String</td>
<td></td>
<td>Item identifier that can be used to heal this entity.</br></td>
</tr>
<tr>
<td>result_item</td>
<td>String</td>
<td></td>
<td>The feed item used will transform to this item upon successful interaction.</br></td>
</tr>
</table>
</td>
</tr>
</table>
<br>

<h2><p id="minecraft:ignore_cannot_be_attacked">minecraft:ignore_cannot_be_attacked</p></h2>

<p>Allows the owner entity to ignore the "minecraft:cannot_be_attacked" component on entities that fulfill the filter.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>filters</td>
<td>Minecraft Filter</td>
<td></td>
<td>Defines which entities are exceptions and are allowed to be attacked by the owner entity, potentially attacked entity is subject "other". If this is not specified then all attacks by the owner are allowed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:input_ground_controlled">minecraft:input_ground_controlled</p></h2>

<p>When configured as a rideable entity, the entity will be controlled using WASD controls. Beginning with 1.19.50 the default auto step height for rideable entities is half a block. Consider adding the "minecraft:variable_max_auto_step" component to increase it.</br><br></p>

<h2><p id="minecraft:is_baby">minecraft:is_baby</p></h2>

<p>Sets that this entity is a baby.</br><br></p>

<h2><p id="minecraft:is_charged">minecraft:is_charged</p></h2>

<p>Sets that this entity is charged.</br><br></p>

<h2><p id="minecraft:is_chested">minecraft:is_chested</p></h2>

<p>Sets that this entity is currently carrying a chest.</br><br></p>

<h2><p id="minecraft:is_collidable">minecraft:is_collidable</p></h2>

<p>Allows other mobs to have vertical and horizontal collisions with this mob. For a collision to occur, both mobs must have a "minecraft:collision_box" component. This component can only be used on mobs and enables collisions exclusively between mobs.</br>Please note that this type of collision is unreliable for moving collidable mobs. It is recommended to use this component only in scenarios where the collidable mob remains stationary.</br>Collidable behavior is closely related to stackable behavior. While the "minecraft:is_collidable" component governs how other mobs interact with the component's owner, the "minecraft:is_stackable" component describes how an entity interacts with others of its own kind.</br><br></p>

<h2><p id="minecraft:is_dyeable">minecraft:is_dyeable</p></h2>

<p>Allows dyes to be used on this entity to change its color.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>interact_text</td>
<td>String</td>
<td></td>
<td>The text that will display when interacting with this entity with a dye when playing with Touch-screen controls.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:is_hidden_when_invisible">minecraft:is_hidden_when_invisible</p></h2>

<p>Sets that this entity can hide from hostile mobs while invisible.</br><br></p>

<h2><p id="minecraft:is_ignited">minecraft:is_ignited</p></h2>

<p>Sets that this entity is currently on fire.</br><br></p>

<h2><p id="minecraft:is_illager_captain">minecraft:is_illager_captain</p></h2>

<p>Sets that this entity is an Illager Captain.</br><br></p>

<h2><p id="minecraft:is_pregnant">minecraft:is_pregnant</p></h2>

<p>Sets that this entity is currently pregnant.</br><br></p>

<h2><p id="minecraft:is_saddled">minecraft:is_saddled</p></h2>

<p>Sets that this entity is currently saddled.</br><br></p>

<h2><p id="minecraft:is_shaking">minecraft:is_shaking</p></h2>

<p>Sets that this entity is currently shaking.</br><br></p>

<h2><p id="minecraft:is_sheared">minecraft:is_sheared</p></h2>

<p>Sets that this entity is currently sheared.</br><br></p>

<h2><p id="minecraft:is_stackable">minecraft:is_stackable</p></h2>

<p>Allows instances of this entity to have vertical and horizontal collisions with each other. For a collision to occur, both instances must have a "minecraft:collision_box" component.</br>Stackable behavior is closely related to collidable behavior. While the "minecraft:is_stackable" component describes how an entity interacts with others of its own kind, the "minecraft:is_collidable" component governs how other mobs interact with the component's owner.</br><br></p>

<h2><p id="minecraft:is_stunned">minecraft:is_stunned</p></h2>

<p>Sets that this entity is currently stunned.</br><br></p>

<h2><p id="minecraft:is_tamed">minecraft:is_tamed</p></h2>

<p>Sets that this entity is currently tamed.</br><br></p>

<h2><p id="minecraft:item_controllable">minecraft:item_controllable</p></h2>

<p>Defines what items can be used to control this entity while ridden.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>control_items</td>
<td>List</td>
<td></td>
<td>List of items that can be used to control this entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:loot">minecraft:loot</p></h2>

<p>Sets the loot table for what items this entity drops upon death.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>table</td>
<td>String</td>
<td></td>
<td>The path to the loot table, relative to the Behavior Pack's root.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:mark_variant">minecraft:mark_variant</p></h2>

<p>Additional variant value. Can be used to further differentiate variants.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Integer</td>
<td>0</td>
<td>The ID of the variant. By convention, 0 is the ID of the base entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:movement_sound_distance_offset">minecraft:movement_sound_distance_offset</p></h2>

<p>Sets the offset used to determine the next step distance for playing a movement sound.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>1.0</td>
<td>The higher the number, the less often the movement sound will be played.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:offspring">minecraft:offspring</p></h2>

<p>Defines the way an entity can create a born offspring.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>blend_attributes</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the entities will blend their attributes in the offspring after they breed.</br></td>
</tr>
<tr>
<td>deny_parents_variant</td>
<td>JSON Object</td>
<td></td>
<td>Determines how likely the baby of parents with the same variant will deny that variant and take a random variant within the given range instead.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>chance</td>
<td>Decimal</td>
<td>0</td>
<td>The percentage chance of denying the parents' variant.</br></td>
</tr>
<tr>
<td>max_variant</td>
<td>Integer</td>
<td>0</td>
<td>The inclusive maximum of the variant range.</br></td>
</tr>
<tr>
<td>min_variant</td>
<td>Integer</td>
<td>0</td>
<td>The inclusive minimum of the variant range.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>inherit_tamed</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the babies will be automatically tamed if its parents are</br></td>
</tr>
<tr>
<td>mutation_factor</td>
<td>JSON Object</td>
<td></td>
<td>Determines how likely the babies are to NOT inherit one of their parent's variances. Values are between 0.0 and 1.0, with a higher number meaning more likely to mutate.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Decimal</td>
<td>0</td>
<td>The percentage chance of the offspring getting its color as if spawned rather than inheriting color from its parents.</br></td>
</tr>
<tr>
<td>extra_variant</td>
<td>Decimal</td>
<td>0</td>
<td>The percentage chance of a mutation on the entity's extra variant type.</br></td>
</tr>
<tr>
<td>variant</td>
<td>Decimal</td>
<td>0</td>
<td>The percentage chance of a mutation on the entity's variant type.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>offspring_pairs</td>
<td>List</td>
<td></td>
<td>The map of entity to offspring definitions that this entity can make offspring with.</br></td>
</tr>
<tr>
<td>parent_centric_attribute_blending</td>
<td>List</td>
<td></td>
<td>List of attributes that should benefit from parent centric attribute blending. For example, horses blend their health, movement, and jump_strength in their offspring.</br></td>
</tr>
<tr>
<td>property_inheritance</td>
<td>List</td>
<td></td>
<td>List of Entity Properties that should be inherited from the parent entities and potentially mutated.</br></td>
</tr>
<tr>
<td>random_extra_variant_mutation_interval</td>
<td>Range [a, b]</td>
<td>0</td>
<td>Range used to determine random extra variant.</br></td>
</tr>
<tr>
<td>random_variant_mutation_interval</td>
<td>Range [a, b]</td>
<td>0</td>
<td>Range used to determine random variant.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:push_through">minecraft:push_through</p></h2>

<p>Sets the distance through which the entity can push through.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>0.0</td>
<td>The value of the entity's push-through, in blocks.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:renders_when_invisible">minecraft:renders_when_invisible</p></h2>

<p>When set, the entity will render even when invisible. Appropriate rendering behavior can then be specified in the corresponding "minecraft:client_entity".</br><br></p>

<h2><p id="minecraft:rotation_axis_aligned">minecraft:rotation_axis_aligned</p></h2>

<p>Causes the entity to automatically rotate to align with the nearest cardinal direction based on its current facing direction.</br>Combining this with the "minecraft:body_rotation_blocked" component will cause the entity's body to align with the nearest cardinal direction and remain fixed in that orientation, regardless of changes in its facing direction.</br><br></p>

<h2><p id="minecraft:rotation_locked_to_vehicle">minecraft:rotation_locked_to_vehicle</p></h2>

<p>Causes the entity's rotation to match their vehicle's facing direction.</br><br></p>

<h2><p id="minecraft:scale">minecraft:scale</p></h2>

<p>Sets the entity's visual size.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>1.0</td>
<td>The value of the scale. 1.0 means the entity will appear at the scale they are defined in their model. Higher numbers make the entity bigger.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:shareables">minecraft:shareables</p></h2>

<p>Defines a list of items the mob wants to share. Each item must have the following parameters:</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>all_items</td>
<td>Boolean</td>
<td>false</td>
<td>A bucket for all other items in the game. Note this category is always least priority items.</br></td>
</tr>
<tr>
<td>all_items_max_amount</td>
<td>Integer</td>
<td>-1</td>
<td>Maximum number of this item the mob will hold.</br></td>
</tr>
<tr>
<td>all_items_surplus_amount</td>
<td>Integer</td>
<td>-1</td>
<td>Number of this item considered extra that the entity wants to share.</br></td>
</tr>
<tr>
<td>all_items_want_amount</td>
<td>Integer</td>
<td>-1</td>
<td>Number of this item this entity wants to share.</br></td>
</tr>
<tr>
<td>items</td>
<td>List</td>
<td></td>
<td>List of items or item tags that the entity wants to share. Items in-game will match to this list from top to bottom, meaning that the first occurance of a match, be it name or tag, will shadow those coming after.</br><h5><p id="admire">admire</p></h5>

Mob will admire the item after picking up by looking at it. For this to happen the mob needs to have an Admire component and an Admire goal.</br><br>

<h5><p id="barter">barter</p></h5>

Mob will barter for the item after picking it up. For this to work the mob needs to have a Barter component and a Barter goal.</br><br>

<h5><p id="consume_item">consume_item</p></h5>

Determines whether the mob will consume the item or not.</br><br>

<h5><p id="craft_into">craft_into</p></h5>

Defines the item this entity wants to craft with the item defined by "item". Should be an item name.</br><br>

<h5><p id="item">item</p></h5>

The name of the item. Aux value can be specified, for instance 'minecraft:skull:1'. Alternatively, a tag can be specified to match all items with that tag.</br><br>

<h5><p id="max_amount">max_amount</p></h5>

Maximum number of this item the mob will hold.</br><br>

<h5><p id="pickup_limit">pickup_limit</p></h5>

Maximum number items the mob will pick up during a single goal tick.</br><br>

<h5><p id="pickup_only">pickup_only</p></h5>

Determines whether the mob can only pickup the item and not drop it.</br><br>

<h5><p id="priority">priority</p></h5>

Prioritizes which items the entity prefers. 0 is the highest priority.</br><br>

<h5><p id="stored_in_inventory">stored_in_inventory</p></h5>

Determines whether the mob will try to put the item in its inventory if it has the inventory component and if it can't be equipped.</br><br>

<h5><p id="surplus_amount">surplus_amount</p></h5>

Number of this item considered extra that the entity wants to share.</br><br>

<h5><p id="want_amount">want_amount</p></h5>

Number of this item this entity wants to share.</br><br>

</td>
</tr>
<tr>
<td>singular_pickup</td>
<td>Boolean</td>
<td>false</td>
<td>Boolean value that controls if the mob is able to pick up more of the same item if it is already holding that item</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:skin_id">minecraft:skin_id</p></h2>

<p>Skin ID value. Can be used to differentiate skins, such as base skins for villagers.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Integer</td>
<td>0</td>
<td>The ID of the skin. By convention, 0 is the ID of the base skin.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:sound_volume">minecraft:sound_volume</p></h2>

<p>Sets the entity's base volume for sound effects.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>1.0</td>
<td>The value of the volume the entity uses for sound effects.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:strength">minecraft:strength</p></h2>

<p>Defines the strength of this entity.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>max</td>
<td>Integer</td>
<td>5</td>
<td>The maximum strength of this entity</br></td>
</tr>
<tr>
<td>value</td>
<td>Integer</td>
<td>1</td>
<td>The initial value of the strength</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:tamemount">minecraft:tamemount</p></h2>

<p>Allows the Entity to be tamed by mounting it.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>attempt_temper_mod</td>
<td>Integer</td>
<td>5</td>
<td>The amount the entity's temper will increase when mounted.</br></td>
</tr>
<tr>
<td>autoRejectItems</td>
<td>JSON Object</td>
<td></td>
<td>The list of items that, if carried while interacting with the entity, will anger it.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>item</td>
<td>String</td>
<td></td>
<td>The list of items that, if carried while interacting with the entity, will anger it.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>feed_items</td>
<td>JSON Object</td>
<td></td>
<td>The list of items that can be used to increase the entity's temper and speed up the taming process.</br><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>item</td>
<td>String</td>
<td></td>
<td>Name of the item this entity likes and can be used to increase this entity's temper.</br></td>
</tr>
<tr>
<td>temper_mod</td>
<td>Integer</td>
<td>0</td>
<td>The amount of temper this entity gains when fed this item.</br></td>
</tr>
</table>
</td>
</tr>
<tr>
<td>feed_text</td>
<td>String</td>
<td></td>
<td>The text that shows in the feeding interact button.</br></td>
</tr>
<tr>
<td>max_temper</td>
<td>Integer</td>
<td>100</td>
<td>The maximum value for the entity's random starting temper.</br></td>
</tr>
<tr>
<td>min_temper</td>
<td>Integer</td>
<td>0</td>
<td>The minimum value for the entity's random starting temper.</br></td>
</tr>
<tr>
<td>ride_text</td>
<td>String</td>
<td></td>
<td>The text that shows in the riding interact button.</br></td>
</tr>
<tr>
<td>tame_event</td>
<td>String</td>
<td></td>
<td>Event that triggers when the entity becomes tamed.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:teleport">minecraft:teleport</p></h2>

<p>Defines an entity's teleporting behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>dark_teleport_chance</td>
<td>Decimal</td>
<td>0.01</td>
<td>Modifies the chance that the entity will teleport if the entity is in darkness</br></td>
</tr>
<tr>
<td>light_teleport_chance</td>
<td>Decimal</td>
<td>0.01</td>
<td>Modifies the chance that the entity will teleport if the entity is in daylight</br></td>
</tr>
<tr>
<td>max_random_teleport_time</td>
<td>Decimal</td>
<td>20</td>
<td>Maximum amount of time in seconds between random teleports</br></td>
</tr>
<tr>
<td>min_random_teleport_time</td>
<td>Decimal</td>
<td>0</td>
<td>Minimum amount of time in seconds between random teleports</br></td>
</tr>
<tr>
<td>projectile_filter</td>
<td>Minecraft Filter</td>
<td></td>
<td>Conditions that determine which projectiles cause the entity to attempt to teleport. If omitted, all projectiles cause a teleport attempt</br></td>
</tr>
<tr>
<td>random_teleport_cube</td>
<td>Vector [a, b, c]</td>
<td>[32, 16, 32]</td>
<td>Entity will teleport to a random position within the area defined by this cube</br></td>
</tr>
<tr>
<td>random_teleports</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the entity will teleport randomly</br></td>
</tr>
<tr>
<td>target_distance</td>
<td>Decimal</td>
<td>16</td>
<td>Maximum distance the entity will teleport when chasing a target</br></td>
</tr>
<tr>
<td>target_teleport_chance</td>
<td>Decimal</td>
<td>1</td>
<td>The chance that the entity will teleport between 0.0 and 1.0. 1.0 means 100%</br></td>
</tr>
<tr>
<td>teleports_on_projectile_hit</td>
<td>Boolean</td>
<td>false</td>
<td>If true, the entity will attempt to teleport away from projectiles about to hit it</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:timer">minecraft:timer</p></h2>

<p>Adds a timer after which an event will fire.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>looping</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the timer will restart every time after it fires.</br></td>
</tr>
<tr>
<td>randomInterval</td>
<td>Boolean</td>
<td>true</td>
<td>If true, the amount of time on the timer will be random between the min and max values specified in time.</br></td>
</tr>
<tr>
<td>random_time_choices</td>
<td>List</td>
<td>[ ]</td>
<td>This is a list of objects, representing one value in seconds that can be picked before firing the event and an optional weight. Incompatible with time.</br></td>
</tr>
<tr>
<td>time</td>
<td>Range [a, b]</td>
<td>[0.0, 0.0]</td>
<td>Amount of time in seconds for the timer. Can be specified as a number or a pair of numbers (min and max). Incompatible with random_time_choices.</br></td>
</tr>
<tr>
<td>time_down_event</td>
<td>String</td>
<td></td>
<td>Event to fire when the time on the timer runs out.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:type_family">minecraft:type_family</p></h2>

<p>Defines the families this entity belongs to.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>family</td>
<td>List</td>
<td></td>
<td>List of family names.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:uses_legacy_friction">minecraft:uses_legacy_friction</p></h2>

<p>When set, legacy calculations are used when applying "minecraft:friction_modifier". This component is automatically added to legacy content to preserve existing behavior. The legacy calculations are incorrect and should not be used for new content.</br><br></p>

<h2><p id="minecraft:variant">minecraft:variant</p></h2>

<p>Used to differentiate the component group of a variant of an entity from others. (e.g. ocelot, villager)</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Integer</td>
<td>0</td>
<td>The ID of the variant. By convention, 0 is the ID of the base entity.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:walk_animation_speed">minecraft:walk_animation_speed</p></h2>

<p>Sets the speed multiplier for this entity's walk animation speed.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Default Value</th> <th>Description</th> </tr>
<tr>
<td>value</td>
<td>Decimal</td>
<td>1.0</td>
<td>The higher the number, the faster the animation for walking plays. A value of 1.0 means normal speed, while 2.0 means twice as fast.</br></td>
</tr>
</table>
<br>

<h2><p id="minecraft:wants_jockey">minecraft:wants_jockey</p></h2>

<p>Sets that this entity wants to become a jockey.</br><br>

<br><br></p>

<h1><p id="Triggers">Triggers</p></h1>

<br>

<br><br>

