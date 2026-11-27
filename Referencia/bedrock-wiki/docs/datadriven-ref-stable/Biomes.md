---
title: "Biomes"
version: 1.26.60.5
channel: stable
source: https://bedrock.dev/docs/stable/Biomes
---

> Documentation index: https://bedrock.dev/llms.txt
> Append `.md` to any /docs/stable/ or /docs/beta/ URL for markdown.

<h1>BIOMES DOCUMENTATION </h1>
<h2><p id="Index">Index</p></h2>


<h1><p id="Overview">Overview</p></h1>

<p>Minecraft biomes can have different terrain characteristics. By writing custom biome data you could:</br>1) Change the general shape of the terrain.</br>2) Change the ratio of frequency of biome types.</br>3) Change the blocks that make up the biome, both at the surface and down below.</br>4) Change the distribution of decorative features like trees, grass, and flowers.</br>5) Change the mobs that spawn.</br>6) Change the climate.</br>7) ...and more!</br><br></p>

<h1><p id="JSON Format">JSON Format</p></h1>

<p>All biomes should specify the version that they target via the "format_version" field. Biomes should also specify a "description" sub-object with a namespaced "identifier" field that uniquely labels the biome. The remainder of the biome data is divided up into independent JSON sub-objects, or components. </br>In general, a component defines what game behaviors a biome participates in, and the component fields define how it participates. </br></br>There are basically two categories of components:</br>1) Namespaced components, such as those with a 'name:' prefix, that map to specific behaviors in-game. They may have member fields that parameterize that behavior. Only names that have a valid mapping are supported.</br>2) 'tags' which are defined under the "minecraft:tags" component. Tags consist of alphanumeric characters, along with '.' and '_'. A tag is attached to the biome so that either code or data may check for its existence. </br></br>
Here is a sample biome schema with additional details and the full list of namespaced components.<br / ></p>

```json
{
  "format_version": "1.21.110",
  "minecraft:biome": {
    "description": {
      "identifier": "minecraft:plains"
    },
    "minecraft:climate": {
      "downfall": 0.4,
      "snow_accumulation": [ 0.0, 0.125 ],
      "temperature": 0.8
    },
    "minecraft:overworld_height": {
      "noise_type": "lowlands"
    },
    "minecraft:surface_builder": {
    "builder": {
        "type": "minecraft:overworld",
    "sea_floor_depth": 7,
    "sea_floor_material": "minecraft:gravel",
    "foundation_material": "minecraft:stone",
    "mid_material": "minecraft:dirt",
    "top_material": "minecraft:grass_block"
    }
    },
    "minecraft:overworld_generation_rules": {
      "hills_transformation": [
        [ "minecraft:forest_hills", 1 ],
        [ "minecraft:forest", 2 ]
      ],
      "mutate_transformation": "minecraft:sunflower_plains",
      "generate_for_climates": [
        [ "medium", 3 ],
        [ "warm", 1 ],
        [ "cold", 1 ]
      ]
    },

    "minecraft:tags": {
      "tags": [
        "animal",
        "monster",
        "overworld",
        "plains"
      ]
    }
  }
}
```

 </br>
<br>

<h1><p id="Adding Biomes">Adding Biomes</p></h1>

<p>Biomes are read from JSON files in the biomes subfolders of behavior packs. Loading enforces one biome per file. The biome's identifier acts as its name and must be namespaced. Adding a file with a new name to the biome data location will make it available for the game to use, while existing biomes can be overridden using another biome with the same identifier. Note that if you add a new biome, you'll need to write component data that allows it to participate in world generation (as shown in the full schema below), or else it won't show up in your worlds!</br><br></p>

<h1><p id="Schema">Schema</p></h1>

<h1><p id="Biome Components">Biome Components</p></h1>

<p>Any components that this Biome uses</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>minecraft:climate</td>
<td>Object of type minecraft:climate</td>
<td>Optional</td>
<td>Describes temperature, humidity, precipitation, and similar. Biomes without this component will have default values.</br></td>
</tr>
<tr>
<td>minecraft:creature_spawn_probability</td>
<td>Object of type minecraft:creature_spawn_probability</td>
<td>Optional</td>
<td>Probability that creatures will spawn within the biome when a chunk is generated.</br></td>
</tr>
<tr>
<td>minecraft:humidity</td>
<td>Object of type minecraft:humidity</td>
<td>Optional</td>
<td>Forces a biome to ether always be humid or never humid. Humidity effects the spread chance, and spread rate of fire in the biome</br></td>
</tr>
<tr>
<td>minecraft:map_tints</td>
<td>Object of type minecraft:map_tints</td>
<td>Optional</td>
<td>Sets the color grass and foliage will be tinted by in this biome on the map.</br></td>
</tr>
<tr>
<td>minecraft:mountain_parameters</td>
<td>Object of type minecraft:mountain_parameters</td>
<td>Optional</td>
<td>Noise parameters used to drive mountain terrain generation in Overworld.</br></td>
</tr>
<tr>
<td>minecraft:multinoise_generation_rules</td>
<td>Object of type minecraft:multinoise_generation_rules</td>
<td>Optional</td>
<td>Controls how this biome is instantiated (and then potentially modified) during world generation of the nether.</br></td>
</tr>
<tr>
<td>minecraft:overworld_generation_rules</td>
<td>Object of type minecraft:overworld_generation_rules</td>
<td>Optional</td>
<td>Controls how this biome is instantiated (and then potentially modified) during world generation of the overworld.</br></td>
</tr>
<tr>
<td>minecraft:overworld_height</td>
<td>Object of type minecraft:overworld_height</td>
<td>Optional</td>
<td>Noise parameters used to drive terrain height in the Overworld.</br></td>
</tr>
<tr>
<td>minecraft:partially_frozen</td>
<td>Object of type minecraft:partially_frozen</td>
<td>Optional</td>
<td>Component will impact the temperature in a frozen biome, causing some areas to not be frozen. Ex: patchy ice, patchy snow</br></td>
</tr>
<tr>
<td>minecraft:replace_biomes</td>
<td>Object of type minecraft:replace_biomes</td>
<td>Optional</td>
<td>Replaces a specified portion of one or more Minecraft biomes.</br></td>
</tr>
<tr>
<td>minecraft:subsurface_builder</td>
<td>Object of type minecraft:surface_builder</td>
<td>Optional</td>
<td>Sub Surface Builders allow specifying a `minecraft:surface_builder` to be applied to biomes located underneath regular terrain surface. Note, however, that pre-existing surface builder types' processing have not been updated to accommodate the ability to specify them for sub-terrain height ranges, which may lead to unexpected results when using them.</br></td>
</tr>
<tr>
<td>minecraft:surface_builder</td>
<td>Object of type minecraft:surface_builder</td>
<td>Optional</td>
<td>Controls materials used for terrain generation.</br></td>
</tr>
<tr>
<td>minecraft:surface_material_adjustments</td>
<td>Object of type minecraft:surface_material_adjustments</td>
<td>Optional</td>
<td>Specify fine-detail changes to blocks used in terrain generation (based on a noise function).</br></td>
</tr>
<tr>
<td>minecraft:tags</td>
<td>Object of type minecraft:tags</td>
<td>Optional</td>
<td></br>Attach arbitrary string tags to this biome.</br>Most biome tags are referenced by JSON settings, but some meanings of tags are directly implemented in the game's code. These tags are listed here:</br>birch: Biome uses wildflowers (mutually exclusive with other flower biome tags). Does nothing if biome is tagged "hills".</br>cold: Villagers will be dressed for snowy weather.</br>deep: Pre-Caves and Cliffs, prevents an ocean from having islands or connected rivers and makes the biome less likely to have hills.</br>desert: Allows partially-buried ruined portals to be placed in the biome. Sand blocks will play ambient sounds when the player is nearby.</br>extreme_hills: Ruined portals can be placed higher than normal. Biomes tagged "forest" or "forest_generation" will use normal Overworld flowers instead of forest flowers.</br>flower_forest: Biome uses forest flowers (mutually exclusive with other flower biome tags).</br>forest: Biome uses forest flowers (mutually exclusive with other flower biome tags). Does nothing if biome is tagged tagged "taiga" or "extreme_hills".</br>forest_generation: Equivalent to "forest".</br>frozen: Villagers will be dressed for snowy weather. Prevents the biome from containing lava springs if it is also tagged "ocean".</br>ice: Around ruined portals, lava is always replaced by Netherrack and Netherrack cannot be replaced by magma.</br>ice_plains: Prevents the biome from containing lava springs if it is also tagged "mutated".</br>jungle: Ruined portals will be very mossy.</br>hills: Biomes tagged "meadow" or "birch" will use normal Overworld flowers instead of wildflowers.</br>meadow: Biome uses wildflowers (mutually exclusive with other flower biome tags). Does nothing if biome is tagged "hills".</br>mesa: Sand blocks will play ambient sounds when the player is nearby.</br>mountain: Ruined portals can be placed higher than normal.</br>mutated: Pre-Caves and Cliffs, prevents switching to the specified "mutate_transformation" as the biome is already considered mutated. Prevents the biome from containing lava springs if it is also tagged "ice_plains".</br>no_legacy_worldgen: Prevents biome from using legacy world generation behavior unless the biome is being placed in the Overworld.</br>ocean: Prevents the biome from containing lava springs if it is also tagged "frozen". Allows ruined portals to be found underwater. Pre-Caves and Cliffs, determines if shorelines and rivers should be placed at the edges of the biome and identifies the biome as a shallow ocean for placing islands, unless the "deep" tag is present.</br>pale_garden: Biome uses closed-eye blossoms (mutually exclusive with other flower biome tags).</br>plains: Biome uses plains flowers (mutually exclusive with other flower biome tags).</br>rare: Pre-Caves and Cliffs, this tag flags the biome as a special biome. Oceans cannot be special.</br>swamp: Allows ruined portals to be found underwater. Biome uses swamp flowers (mutually exclusive with other flower biome tags).</br>taiga: Biomes tagged "forest" or "forest_generation" will use normal Overworld flowers instead of forest flowers.</br></td>
</tr>
<tr>
<td>minecraft:village_type</td>
<td>Object of type minecraft:village_type</td>
<td>Optional</td>
<td>Determines the type of village for the Biome</br></td>
</tr>
</table>
<br>

<h1><p id="Biome Definition">Biome Definition</p></h1>

<p>Contains a description and components to define a Biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>components</td>
<td>Object of type Biome Components</td>
<td>Required</td>
<td>Components for this Biome.</br></td>
</tr>
<tr>
<td>description</td>
<td>Object of type Biome Description</td>
<td>Required</td>
<td>Non-component settings, including the Biome name.</br></td>
</tr>
</table>
<br>

<h1><p id="Biome Description">Biome Description</p></h1>

<p>Contains non-component settings for a Biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>identifier</td>
<td>Object of type Biome Identifier</td>
<td>Required</td>
<td>The name of the Biome, used by other features like the '/locate biome' command. Identifiers should only be lowercase.</br></td>
</tr>
</table>
<br>

<h1><p id="Biome JSON File">Biome JSON File</p></h1>

<p>Contains a format version and a biome definition</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>format_version</td>
<td>String</td>
<td>Required</td>
<td>Version of the JSON schema used by this file</br></td>
</tr>
<tr>
<td>minecraft:biome</td>
<td>Object of type Biome Definition</td>
<td>Required</td>
<td>A single biome definition</br></td>
</tr>
</table>
<br>

<h1><p id="Biome Replacement">Biome Replacement</p></h1>

<p>Represents the replacement information used to determine the placement of the overriding biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>amount</td>
<td>Float</td>
<td>Required</td>
<td>Noise value used to determine whether or not the replacement is attempted, similar to a percentage. Must be in the range (0.0, 1.0].</br></td>
</tr>
<tr>
<td>dimension</td>
<td>String</td>
<td>Required</td>
<td>Dimension in which this replacement can happen. Can be either 'minecraft:overworld' or 'minecraft:nether'.</br></td>
</tr>
<tr>
<td>noise_frequency_scale</td>
<td>Float</td>
<td>Required</td>
<td>Scaling value used to alter the frequency of replacement attempts. A lower frequency will mean a bigger contiguous biome area that occurs less often. A higher frequency will mean smaller contiguous biome areas that occur more often. Must be in the range (0.0, 100.0].</br></td>
</tr>
<tr>
<td>targets</td>
<td>Array of Object of type Biome Reference</td>
<td>Required</td>
<td>Biomes that are going to be replaced by the overriding biome. Target biomes must not contain namespaces.</br></td>
</tr>
</table>
<br>

<h1><p id="Block Specifier">Block Specifier</p></h1>

<p>Specifies a particular block. Can be a string block name or a JSON object</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>name</td>
<td>Object of type Block Reference</td>
<td>Required</td>
<td>Name of the block</br></td>
</tr>
<tr>
<td>states</td>
<td>Object</td>
<td>Optional</td>
<td>Contains members named after each state, with boolean, integer, or string values.</br></td>
</tr>
</table>
<br>

<h1><p id="Molang Expression">Molang Expression</p></h1>

<p>A JSON field that specifies a Molang expression. Can be an integer, float, boolean, or string.</br><br></p>

<h1><p id="custom_map_tint_grass_noise">custom_map_tint_grass_noise</p></h1>

<p>Makes grass use the noise based colors for tinting in this biome on the map.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>type</td>
<td>"tint", "noise"</td>
<td>Required</td>
<td>Controls the type of grass tint to use.</br></td>
</tr>
</table>
<br>

<h1><p id="custom_map_tint_grass_tint">custom_map_tint_grass_tint</p></h1>

<p>Sets the color grass will be tinted by in this biome on the map.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>tint</td>
<td>Object of type Color255RGB</td>
<td>Required</td>
<td>Tint color used in this biome on the map.</br></td>
</tr>
<tr>
<td>type</td>
<td>"tint", "noise"</td>
<td>Required</td>
<td>Controls the type of grass tint to use.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:capped">minecraft:capped</p></h1>

<p>Generates surface on blocks with non-solid blocks above or below.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>beach_material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Material used to decorate surface near sea level.</br></td>
</tr>
<tr>
<td>ceiling_materials</td>
<td>Array of Object of type Block Specifier</td>
<td>Required</td>
<td>Materials used for the surface ceiling.</br></td>
</tr>
<tr>
<td>floor_materials</td>
<td>Array of Object of type Block Specifier</td>
<td>Required</td>
<td>Materials used for the surface floor.</br></td>
</tr>
<tr>
<td>foundation_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Material used to replace solid blocks that are not surface blocks.</br></td>
</tr>
<tr>
<td>sea_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Material used to replace air blocks below sea level.</br></td>
</tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td>Controls the type of surface builder to use</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:climate">minecraft:climate</p></h1>

<p>Describes temperature, humidity, precipitation, and similar. Biomes without this component will have default values.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>downfall</td>
<td>Float</td>
<td>Optional</td>
<td>Amount that precipitation affects colors and block changes. Setting to 0 will stop rain from falling in the biome.</br></td>
</tr>
<tr>
<td>snow_accumulation</td>
<td>Array of 2 Floats</td>
<td>Optional</td>
<td>Minimum and maximum snow level, each multiple of 0.125 is another snow layer</br></td>
</tr>
<tr>
<td>temperature</td>
<td>Float</td>
<td>Optional</td>
<td>Temperature affects a variety of visual and behavioral things, including snow and ice placement, sponge drying, and sky color</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:creature_spawn_probability">minecraft:creature_spawn_probability</p></h1>

<p>Probability that creatures will spawn within the biome when a chunk is generated.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>probability</td>
<td>Float</td>
<td>Optional</td>
<td>Probabiltity between [0.0, 0.75] of creatures spawning within the biome on chunk generation.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:frozen_ocean">minecraft:frozen_ocean</p></h1>

<p>Similar to overworld_surface. Adds icebergs.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>foundation_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used deep underground in this biome.</br></td>
</tr>
<tr>
<td>mid_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used in a layer below the surface of this biome.</br></td>
</tr>
<tr>
<td>sea_floor_depth</td>
<td>Integer</td>
<td>Required</td>
<td>Controls how deep below the world water level the floor should occur.</br></td>
</tr>
<tr>
<td>sea_floor_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used as a floor for bodies of water in this biome.</br></td>
</tr>
<tr>
<td>sea_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the bodies of water in this biome.</br></td>
</tr>
<tr>
<td>top_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the surface of this biome.</br></td>
</tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td>Controls the type of surface builder to use.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:humidity">minecraft:humidity</p></h1>

<p>Forces a biome to ether always be humid or never humid. Humidity effects the spread chance, and spread rate of fire in the biome</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>is_humid</td>
<td>Boolean</td>
<td>Required</td>
<td></td>
</tr>
</table>
<br>

<h1><p id="minecraft:map_tints">minecraft:map_tints</p></h1>

<p>Sets the color grass and foliage will be tinted by in this biome on the map.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>foliage</td>
<td>Object of type Color255RGB</td>
<td>Optional</td>
<td>Sets the color foliage will be tinted by in this biome on the map.</br></td>
</tr>
<tr>
<td>grass</td>
<td>Object of type custom_map_tint_grass_tint or Object of type custom_map_tint_grass_noise</td>
<td>Optional</td>
<td>Controls whether the grass will use a custom tint color or a noise based tint color.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:mesa">minecraft:mesa</p></h1>

<p>Similar to overworld_surface. Adds colored strata and optional pillars.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>bryce_pillars</td>
<td>Boolean</td>
<td>Required</td>
<td>Whether the mesa generates with pillars</br></td>
</tr>
<tr>
<td>clay_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Base clay block to use</br></td>
</tr>
<tr>
<td>foundation_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used deep underground in this biome.</br></td>
</tr>
<tr>
<td>hard_clay_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Hardened clay block to use</br></td>
</tr>
<tr>
<td>has_forest</td>
<td>Boolean</td>
<td>Required</td>
<td>Places coarse dirt and grass at high altitudes</br></td>
</tr>
<tr>
<td>mid_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used in a layer below the surface of this biome.</br></td>
</tr>
<tr>
<td>sea_floor_depth</td>
<td>Integer</td>
<td>Required</td>
<td>Controls how deep below the world water level the floor should occur.</br></td>
</tr>
<tr>
<td>sea_floor_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used as a floor for bodies of water in this biome.</br></td>
</tr>
<tr>
<td>sea_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the bodies of water in this biome.</br></td>
</tr>
<tr>
<td>top_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the surface of this biome.</br></td>
</tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td>Controls the type of surface builder to use.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:mountain_parameters">minecraft:mountain_parameters</p></h1>

<p>Noise parameters used to drive mountain terrain generation in Overworld.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>steep_material_adjustment</td>
<td>Object of type minecraft:mountain_parameters - steep_material_adjustment settings</td>
<td>Optional</td>
<td>Defines surface material for steep slopes</br></td>
</tr>
<tr>
<td>top_slide</td>
<td>Object of type minecraft:mountain_parameters - top_slide settings</td>
<td>Optional</td>
<td>Controls the density tapering that happens at the top of the world to prevent terrain from reaching too high</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:mountain_parameters - steep_material_adjustment settings">minecraft:mountain_parameters - steep_material_adjustment settings</p></h1>

<p>Defines surface material for steep slopes</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>east_slopes</td>
<td>Boolean</td>
<td>Optional</td>
<td>Enable for east-facing slopes</br></td>
</tr>
<tr>
<td>material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Block type use as steep material</br></td>
</tr>
<tr>
<td>north_slopes</td>
<td>Boolean</td>
<td>Optional</td>
<td>Enable for north-facing slopes</br></td>
</tr>
<tr>
<td>south_slopes</td>
<td>Boolean</td>
<td>Optional</td>
<td>Enable for south-facing slopes</br></td>
</tr>
<tr>
<td>west_slopes</td>
<td>Boolean</td>
<td>Optional</td>
<td>Enable for west-facing slopes</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:mountain_parameters - top_slide settings">minecraft:mountain_parameters - top_slide settings</p></h1>

<p>Controls the density tapering that happens at the top of the world to prevent terrain from reaching too high.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>enabled</td>
<td>Boolean</td>
<td>Required</td>
<td>If false, top slide will be disabled. If true, other parameters will be taken into account.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:multinoise_generation_rules">minecraft:multinoise_generation_rules</p></h1>

<p>Controls how this biome is instantiated (and then potentially modified) during world generation of the nether.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>target_altitude</td>
<td>Float</td>
<td>Optional</td>
<td>Altitude with which this biome should be generated, relative to other biomes.</br></td>
</tr>
<tr>
<td>target_humidity</td>
<td>Float</td>
<td>Optional</td>
<td>Humidity with which this biome should be generated, relative to other biomes.</br></td>
</tr>
<tr>
<td>target_temperature</td>
<td>Float</td>
<td>Optional</td>
<td>Temperature with which this biome should be generated, relative to other biomes.</br></td>
</tr>
<tr>
<td>target_weirdness</td>
<td>Float</td>
<td>Optional</td>
<td>Weirdness with which this biome should be generated, relative to other biomes.</br></td>
</tr>
<tr>
<td>weight</td>
<td>Float</td>
<td>Optional</td>
<td>Weight with which this biome should be generated, relative to other biomes.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:noise_gradient">minecraft:noise_gradient</p></h1>

<p>Places continuous bands of blocks according to a noise distribution. This surface builder's processing has been implemented with sub-terrain height ranges in mind.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>noise_block_specifiers</td>
<td>Array of Object of type NoiseBlockSpecifier</td>
<td>Required</td>
<td>The noise block specifiers defining which ranges of noise are associated with which blocks. The ranges provided are valid on the interval [-1, 1], and may overlap at their endpoints.</br></td>
</tr>
<tr>
<td>noise_descriptor</td>
<td>Object of type NoiseDescriptor</td>
<td>Required</td>
<td>The Specification for the Noise used by the surface builder.</br></td>
</tr>
<tr>
<td>non_replaceable_blocks</td>
<td>Array of Object of type Block Specifier</td>
<td>Optional</td>
<td>A list of blocks that the surface builder is not allowed to replace. Leaving this list empty or unspecified will allow the replacement of any (non-air) block type.</br></td>
</tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td></td>
</tr>
</table>
<br>

<h1><p id="minecraft:overworld">minecraft:overworld</p></h1>

<p>Controls the blocks used for the default Minecraft Overworld terrain generation.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>foundation_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used deep underground in this biome.</br></td>
</tr>
<tr>
<td>mid_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used in a layer below the surface of this biome.</br></td>
</tr>
<tr>
<td>sea_floor_depth</td>
<td>Integer</td>
<td>Required</td>
<td>Controls how deep below the world water level the floor should occur.</br></td>
</tr>
<tr>
<td>sea_floor_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used as a floor for bodies of water in this biome.</br></td>
</tr>
<tr>
<td>sea_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the bodies of water in this biome.</br></td>
</tr>
<tr>
<td>top_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the surface of this biome.</br></td>
</tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td>Controls the type of surface builder to use.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:overworld_generation_rules">minecraft:overworld_generation_rules</p></h1>

<p>Controls how this biome is instantiated (and then potentially modified) during world generation of the overworld.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>generate_for_climates</td>
<td>Array of Object of type minecraft:overworld_generation_rules - Weighted climate categories settings</td>
<td>Optional</td>
<td>Controls the world generation climate categories that this biome can spawn for. A single biome can be associated with multiple categories with different weightings.</br></td>
</tr>
<tr>
<td>hills_transformation</td>
<td>Object of type minecraft:overworld_generation_rules - Weighted biome names settings</td>
<td>Optional</td>
<td>What biome to switch to when converting to a hilly biome</br></td>
</tr>
<tr>
<td>mutate_transformation</td>
<td>Object of type minecraft:overworld_generation_rules - Weighted biome names settings</td>
<td>Optional</td>
<td>What biome to switch to when converting to a mutated biome</br></td>
</tr>
<tr>
<td>river_transformation</td>
<td>Object of type minecraft:overworld_generation_rules - Weighted biome names settings</td>
<td>Optional</td>
<td>What biome to switch to when converting to a river biome (if not the Vanilla 'river' biome)</br></td>
</tr>
<tr>
<td>shore_transformation</td>
<td>Object of type minecraft:overworld_generation_rules - Weighted biome names settings</td>
<td>Optional</td>
<td>What biome to switch to when adjacent to an ocean biome</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:overworld_generation_rules - Weighted biome names settings">minecraft:overworld_generation_rules - Weighted biome names settings</p></h1>

<p>Can be just the string name of a Biome, or an array of any size. If an array, each entry can be a Biome name string, or an array of size 2, where the first entry is a Biome name and the second entry is a positive integer representing how that Biome is weighted against other entries. If no weight is provided, a weight of 1 is used.</br><br></p>

<h1><p id="minecraft:overworld_generation_rules - Weighted climate categories settings">minecraft:overworld_generation_rules - Weighted climate categories settings</p></h1>

<p>An array of any size containing arrays of exactly two elements. For each contained array, the first element is a climate category string ('medium', 'warm', 'lukewarm', 'cold', or 'frozen'). The second element is a positive integer for how much that entry is weighted relative to other entries.</br><br></p>

<h1><p id="minecraft:overworld_height">minecraft:overworld_height</p></h1>

<p>Noise parameters used to drive terrain height in the Overworld.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>noise_params</td>
<td>Array of 2 Floats</td>
<td>Optional</td>
<td>First value is depth - more negative means deeper underwater, while more positive means higher. Second value is scale, which affects how much noise changes as it moves from the surface.</br></td>
</tr>
<tr>
<td>noise_type</td>
<td>"default", "default_mutated", "river", "ocean", "deep_ocean", "lowlands", "taiga", "mountains", "highlands", "extreme", "less_extreme", "beach", "stone_beach", "mushroom", "swamp"</td>
<td>Optional</td>
<td>Specifies a preset based on a built-in setting rather than manually using noise_params</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:partially_frozen">minecraft:partially_frozen</p></h1>

<p>Component will impact the temperature in a frozen biome, causing some areas to not be frozen. Ex: patchy ice, patchy snow</br><br></p>

<h1><p id="minecraft:replace_biomes">minecraft:replace_biomes</p></h1>

<p>Replaces a specified portion of one or more Minecraft biomes.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>replacements</td>
<td>Array of Object of type Biome Replacement</td>
<td>Required</td>
<td>List of biome replacement configurations. Retroactively adding a new replacement to the front of this list will cause the world generation to change. Please add any new replacements to the end of the list.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:surface_builder">minecraft:surface_builder</p></h1>

<p>Controls materials used for terrain generation.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>builder</td>
<td>Object of type minecraft:overworld or Object of type minecraft:frozen_ocean or Object of type minecraft:mesa or Object of type minecraft:swamp or Object of type minecraft:capped or Object of type minecraft:the_end or Object of type minecraft:noise_gradient</td>
<td>Required</td>
<td>Controls block types and strategy used for terrain generation.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:surface_material_adjustments">minecraft:surface_material_adjustments</p></h1>

<p>Specify fine-detail changes to blocks used in terrain generation (based on a noise function).</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>adjustments</td>
<td>Array of Object of type minecraft:surface_material_adjustments - surface adjustment settings</td>
<td>Optional</td>
<td>All adjustments that match the column's noise values will be applied in the order listed.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:surface_material_adjustments - surface adjustment materials settings">minecraft:surface_material_adjustments - surface adjustment materials settings</p></h1>

<p>The specific blocks used for this surface adjustment</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>foundation_material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Controls the block type used deep underground in this biome when this adjustment is active.</br></td>
</tr>
<tr>
<td>mid_material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Controls the block type used in a layer below the surface of this biome when this adjustment is active.</br></td>
</tr>
<tr>
<td>sea_floor_material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Controls the block type used as a floor for bodies of water in this biome when this adjustment is active.</br></td>
</tr>
<tr>
<td>sea_material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Controls the block type used in the bodies of water in this biome when this adjustment is active.</br></td>
</tr>
<tr>
<td>top_material</td>
<td>Object of type Block Specifier</td>
<td>Optional</td>
<td>Controls the block type used for the surface of this biome when this adjustment is active.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:surface_material_adjustments - surface adjustment settings">minecraft:surface_material_adjustments - surface adjustment settings</p></h1>

<p>An adjustment to generated terrain, replacing blocks based on the specified settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>height_range</td>
<td>Array of 2 Molang expressions</td>
<td>Optional</td>
<td>Defines a range of noise values [min, max] for which this adjustment should be applied.</br></td>
</tr>
<tr>
<td>materials</td>
<td>Object of type minecraft:surface_material_adjustments - surface adjustment materials settings</td>
<td>Required</td>
<td></td>
</tr>
<tr>
<td>noise_frequency_scale</td>
<td>Float</td>
<td>Optional</td>
<td>The scale to multiply by the position when accessing the noise value for the material adjustments.</br></td>
</tr>
<tr>
<td>noise_range</td>
<td>Array of 2 Floats</td>
<td>Optional</td>
<td>Defines a range of noise values [min, max] for which this adjustment should be applied.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:swamp">minecraft:swamp</p></h1>

<p>Used to add decoration to the surface of swamp biomes such as water lilies.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>foundation_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used deep underground in this biome.</br></td>
</tr>
<tr>
<td>max_puddle_depth_below_sea_level</td>
<td>Integer</td>
<td>Required</td>
<td>Controls the depth at which surface level blocks can be replaced with water for puddles. The number represents the number of blocks (0, 127) below sea level that we will go down to look for a surface block.</br></td>
</tr>
<tr>
<td>mid_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used in a layer below the surface of this biome.</br></td>
</tr>
<tr>
<td>sea_floor_depth</td>
<td>Integer</td>
<td>Required</td>
<td>Controls how deep below the world water level the floor should occur.</br></td>
</tr>
<tr>
<td>sea_floor_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used as a floor for bodies of water in this biome.</br></td>
</tr>
<tr>
<td>sea_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the bodies of water in this biome.</br></td>
</tr>
<tr>
<td>top_material</td>
<td>Object of type Block Specifier</td>
<td>Required</td>
<td>Controls the block type used for the surface of this biome.</br></td>
</tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td>Controls the type of surface builder to use.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:tags">minecraft:tags</p></h1>

<p></br>Attach arbitrary string tags to this biome.</br>Most biome tags are referenced by JSON settings, but some meanings of tags are directly implemented in the game's code. These tags are listed here:</br>birch: Biome uses wildflowers (mutually exclusive with other flower biome tags). Does nothing if biome is tagged "hills".</br>cold: Villagers will be dressed for snowy weather.</br>deep: Pre-Caves and Cliffs, prevents an ocean from having islands or connected rivers and makes the biome less likely to have hills.</br>desert: Allows partially-buried ruined portals to be placed in the biome. Sand blocks will play ambient sounds when the player is nearby.</br>extreme_hills: Ruined portals can be placed higher than normal. Biomes tagged "forest" or "forest_generation" will use normal Overworld flowers instead of forest flowers.</br>flower_forest: Biome uses forest flowers (mutually exclusive with other flower biome tags).</br>forest: Biome uses forest flowers (mutually exclusive with other flower biome tags). Does nothing if biome is tagged tagged "taiga" or "extreme_hills".</br>forest_generation: Equivalent to "forest".</br>frozen: Villagers will be dressed for snowy weather. Prevents the biome from containing lava springs if it is also tagged "ocean".</br>ice: Around ruined portals, lava is always replaced by Netherrack and Netherrack cannot be replaced by magma.</br>ice_plains: Prevents the biome from containing lava springs if it is also tagged "mutated".</br>jungle: Ruined portals will be very mossy.</br>hills: Biomes tagged "meadow" or "birch" will use normal Overworld flowers instead of wildflowers.</br>meadow: Biome uses wildflowers (mutually exclusive with other flower biome tags). Does nothing if biome is tagged "hills".</br>mesa: Sand blocks will play ambient sounds when the player is nearby.</br>mountain: Ruined portals can be placed higher than normal.</br>mutated: Pre-Caves and Cliffs, prevents switching to the specified "mutate_transformation" as the biome is already considered mutated. Prevents the biome from containing lava springs if it is also tagged "ice_plains".</br>no_legacy_worldgen: Prevents biome from using legacy world generation behavior unless the biome is being placed in the Overworld.</br>ocean: Prevents the biome from containing lava springs if it is also tagged "frozen". Allows ruined portals to be found underwater. Pre-Caves and Cliffs, determines if shorelines and rivers should be placed at the edges of the biome and identifies the biome as a shallow ocean for placing islands, unless the "deep" tag is present.</br>pale_garden: Biome uses closed-eye blossoms (mutually exclusive with other flower biome tags).</br>plains: Biome uses plains flowers (mutually exclusive with other flower biome tags).</br>rare: Pre-Caves and Cliffs, this tag flags the biome as a special biome. Oceans cannot be special.</br>swamp: Allows ruined portals to be found underwater. Biome uses swamp flowers (mutually exclusive with other flower biome tags).</br>taiga: Biomes tagged "forest" or "forest_generation" will use normal Overworld flowers instead of forest flowers.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>tags</td>
<td>Array of String</td>
<td>Required</td>
<td>Array of string tags used by other systems such as entity spawning</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:the_end">minecraft:the_end</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>type</td>
<td>"minecraft:overworld", "minecraft:frozen_ocean", "minecraft:mesa", "minecraft:swamp", "minecraft:capped", "minecraft:the_end", "minecraft:noise_gradient"</td>
<td>Required</td>
<td>Use default Minecraft End terrain generation.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:village_type">minecraft:village_type</p></h1>

<p>Determines the type of village for the Biome</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>type</td>
<td>"desert", "ice", "savanna", "taiga", "default"</td>
<td>Required</td>
<td></td>
</tr>
</table>
<br>

<br><br>

