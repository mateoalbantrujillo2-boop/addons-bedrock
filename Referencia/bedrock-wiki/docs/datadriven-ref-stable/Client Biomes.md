---
title: "Client Biomes"
version: 1.26.60.5
channel: stable
source: https://bedrock.dev/docs/stable/Client%20Biomes
---

> Documentation index: https://bedrock.dev/llms.txt
> Append `.md` to any /docs/stable/ or /docs/beta/ URL for markdown.

<h1>CLIENT BIOMES DOCUMENTATION </h1>
<h2><p id="Index">Index</p></h2>


<h1><p id="Overview">Overview</p></h1>

<p>Minecraft client_biome files define client-side settings for biomes in resource packs.</br>This is the new preferred location for per-biome settings that used to be in biomes_client.json.</br>(As of base game version 1.21.40, biomes_client.json is no longer loaded from built-in Vanilla resource packs. That file will still be loaded for other content regardless of version, and worlds using older base game versions will also still use it.)</br>These files are not part of the 'Custom Biomes' experiment and do not cause biome definitions to exist on their own, but they can be used to customize client-side settings of custom biomes.</br><br></p>

<h1><p id="JSON Format">JSON Format</p></h1>


<p>Here is a sample client_biome file.<br / ></p>

```json
{
  "format_version": "1.21.40",
  "minecraft:client_biome": {
    "description": {
      "identifier": "the_end"
    },
    "components": {
      "minecraft:sky_color": {
        "sky_color": "#000000"
      },
      "minecraft:fog_appearance": {
        "fog_identifier": "minecraft:fog_the_end"
      },
      "minecraft:water_appearance": {
        "surface_color": "#62529e"
      }
    }
  }
}
```

 </br>
<br>

<h1><p id="Schema">Schema</p></h1>

<h1><p id="Client Biome Components">Client Biome Components</p></h1>

<p>Any components that this Client Biome uses</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>minecraft:ambient_sounds</td>
<td>Object</td>
<td>Optional</td>
<td>Set the ambient sounds for the biome. These sounds must be in the 'individual_named_sounds' in a 'sounds.json' file.</br></td>
</tr>
<tr>
<td>minecraft:atmosphere_identifier</td>
<td>Object</td>
<td>Optional</td>
<td>Set the identifier used for atmospherics in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Atmospheric Scattering JSON schemas under the "atmospherics" directory. Biomes without this component will have default atmosphere settings.</br></td>
</tr>
<tr>
<td>minecraft:biome_music</td>
<td>Object</td>
<td>Optional</td>
<td>Affect how music plays within the biome</br></td>
</tr>
<tr>
<td>minecraft:color_grading_identifier</td>
<td>Object</td>
<td>Optional</td>
<td>Set the identifier used for color grading in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Color Grading JSON schemas under the "color_grading" directory. Biomes without this component will have default color_grading settings.</br></td>
</tr>
<tr>
<td>minecraft:cubemap_identifier</td>
<td>Object</td>
<td>Optional</td>
<td>Set the identifier used for cubemap in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Cubemap JSON schemas under the "cubemaps" directory. Biomes without this component will have default cubemap settings.</br></td>
</tr>
<tr>
<td>minecraft:dry_foliage_color</td>
<td>Object</td>
<td>Optional</td>
<td>Set the dry foliage color used during rendering. Biomes without this component will have default dry foliage color behavior.</br></td>
</tr>
<tr>
<td>minecraft:fog_appearance</td>
<td>Object</td>
<td>Optional</td>
<td>Set the fog settings used during rendering. Biomes without this component will have default fog settings.</br></td>
</tr>
<tr>
<td>minecraft:foliage_appearance</td>
<td>Object</td>
<td>Optional</td>
<td>Set the foliage color or color map used during rendering. Biomes without this component will have default foliage appearance.</br></td>
</tr>
<tr>
<td>minecraft:grass_appearance</td>
<td>Object</td>
<td>Optional</td>
<td>Set the grass color or color map used during rendering. Biomes without this component will have default grass appearance.</br></td>
</tr>
<tr>
<td>minecraft:lighting_identifier</td>
<td>Object</td>
<td>Optional</td>
<td>Set the identifier used for lighting in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Lighting JSON schemas under the "lighting" directory. Biomes without this component will have default lighting settings.</br></td>
</tr>
<tr>
<td>minecraft:precipitation</td>
<td>Object</td>
<td>Optional</td>
<td>Describes the visuals for a biome's precipitation. Biomes without this component will have default values. At most one precipitation type can be set for a biome.</br></td>
</tr>
<tr>
<td>minecraft:sky_color</td>
<td>Object</td>
<td>Optional</td>
<td>Set the sky color used during rendering. Biomes without this component will have default sky color behavior.</br></td>
</tr>
<tr>
<td>minecraft:water_appearance</td>
<td>Object</td>
<td>Optional</td>
<td>Set the water surface color used during rendering. Biomes without this component will have default water surface color behavior.</br></td>
</tr>
<tr>
<td>minecraft:water_identifier</td>
<td>Object</td>
<td>Optional</td>
<td>Set the identifier used for rendering water in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Water JSON schemas under the "water" directory. Biomes without this component will have default water settings.</br></td>
</tr>
</table>
<br>

<h1><p id="Client Biome Definition">Client Biome Definition</p></h1>

<p>Contains a description and components to define a Client Biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>components</td>
<td>Object of type Client Biome Components</td>
<td>Required</td>
<td>Components for this Client Biome.</br></td>
</tr>
<tr>
<td>description</td>
<td>Object of type Client Biome Description</td>
<td>Required</td>
<td>Non-component settings, including the Client Biome name.</br></td>
</tr>
</table>
<br>

<h1><p id="Client Biome Description">Client Biome Description</p></h1>

<p>Contains non-component settings for a Client Biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>identifier</td>
<td>String</td>
<td>Required</td>
<td>The name of the Client Biome, used by other features like the '/locate biome' command. Must match the name of a Biome defined by the game or a behavior pack.</br></td>
</tr>
</table>
<br>

<h1><p id="Client Biome JSON File">Client Biome JSON File</p></h1>

<p>Contains a format version and a Client Biome definition</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>format_version</td>
<td>String</td>
<td>Required</td>
<td>Version of the JSON schema used by this file</br></td>
</tr>
<tr>
<td>minecraft:client_biome</td>
<td>Object of type Client Biome Definition</td>
<td>Required</td>
<td>A single Client Biome definition, containing rendering or sound settings related to a Biome defined by the game or a behavior pack</br></td>
</tr>
</table>
<br>

<h1><p id="Foliage Color Map">Foliage Color Map</p></h1>

<p>Object specifying a color map for foliage instead of a specific color.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color_map</td>
<td>"foliage", "birch", "evergreen", "mangrove_swamp_foliage", "swamp_foliage", "dry_foliage"</td>
<td>Required</td>
<td>Color map from textures/colormap to determine color of foliage.</br></td>
</tr>
</table>
<br>

<h1><p id="Grass Color Map">Grass Color Map</p></h1>

<p>Object specifying a color map for grass instead of a specific color.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color_map</td>
<td>"grass", "swamp_grass"</td>
<td>Required</td>
<td>Color map from textures/colormap to determine color of grass.</br></td>
</tr>
</table>
<br>

<h1><p id="Sound Addition">Sound Addition</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>asset</td>
<td>Object of type Sound Reference</td>
<td>Required</td>
<td>Name of the sound asset to play</br></td>
</tr>
<tr>
<td>chance</td>
<td>Float</td>
<td>Required</td>
<td>Probability of the sound playing each interval, between 0.0 and 1.0</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:ambient_sounds">minecraft:ambient_sounds</p></h1>

<p>Set the ambient sounds for the biome. These sounds must be in the 'individual_named_sounds' in a 'sounds.json' file.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>addition</td>
<td>Object of type Sound Addition</td>
<td>Optional</td>
<td>Named sound that occasionally plays at the listener position</br></td>
</tr>
<tr>
<td>loop</td>
<td>Object of type Sound Reference</td>
<td>Optional</td>
<td>Named sound that loops while the listener position is inside the biome</br></td>
</tr>
<tr>
<td>mood</td>
<td>Object of type Sound Reference</td>
<td>Optional</td>
<td>Named sound that rarely plays at a nearby air block position when the light level is low. Biomes without an ambient mood sound will use the 'ambient.cave' sound.</br></td>
</tr>
<tr>
<td>underwater_addition</td>
<td>Object of type Sound Addition</td>
<td>Optional</td>
<td>Named sound that occasionally plays at the listener position when underwater</br></td>
</tr>
<tr>
<td>underwater_loop</td>
<td>Object of type Sound Reference</td>
<td>Optional</td>
<td>Named sound that loops while the listener position is inside the biome and underwater</br></td>
</tr>
<tr>
<td>underwater_mood</td>
<td>Object of type Sound Reference</td>
<td>Optional</td>
<td>Named sound that rarely plays at a nearby water block position when the light level is low. Biomes without an underwater ambient mood sound will use the 'ambient.underwater.loop' sound.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:atmosphere_identifier">minecraft:atmosphere_identifier</p></h1>

<p>Set the identifier used for atmospherics in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Atmospheric Scattering JSON schemas under the "atmospherics" directory. Biomes without this component will have default atmosphere settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>atmosphere_identifier</td>
<td>Object of type Atmosphere Reference</td>
<td>Required</td>
<td>Identifier of atmosphere definition to use</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:biome_music">minecraft:biome_music</p></h1>

<p>Affect how music plays within the biome</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>music_definition</td>
<td>Object of type Music Reference</td>
<td>Optional</td>
<td>Music to be played when inside this biome. If left off or not found the default music will be determined by the dimension. Empty string will result in no music.</br></td>
</tr>
<tr>
<td>underwater_music</td>
<td>Boolean</td>
<td>Optional</td>
<td>Enables underwater music</br></td>
</tr>
<tr>
<td>volume_multiplier</td>
<td>Float</td>
<td>Optional</td>
<td>Multiplier temporarily and gradually applied to music volume when within this biome. Must be a value between 0 and 1, inclusive.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:color_grading_identifier">minecraft:color_grading_identifier</p></h1>

<p>Set the identifier used for color grading in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Color Grading JSON schemas under the "color_grading" directory. Biomes without this component will have default color_grading settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color_grading_identifier</td>
<td>Object of type ColorGrading Reference</td>
<td>Required</td>
<td>Identifier of color_grading definition to use</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:cubemap_identifier">minecraft:cubemap_identifier</p></h1>

<p>Set the identifier used for cubemap in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Cubemap JSON schemas under the "cubemaps" directory. Biomes without this component will have default cubemap settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>cubemap_identifier</td>
<td>Object of type Skybox Reference</td>
<td>Required</td>
<td>Identifier of cubemap definition to use</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:dry_foliage_color">minecraft:dry_foliage_color</p></h1>

<p>Set the dry foliage color used during rendering. Biomes without this component will have default dry foliage color behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Object of type Color255RGB</td>
<td>Required</td>
<td>RGB color of dry foliage</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:fog_appearance">minecraft:fog_appearance</p></h1>

<p>Set the fog settings used during rendering. Biomes without this component will have default fog settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>fog_identifier</td>
<td>Object of type Fog Reference</td>
<td>Required</td>
<td>Identifier of fog definition to use</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:foliage_appearance">minecraft:foliage_appearance</p></h1>

<p>Set the foliage color or color map used during rendering. Biomes without this component will have default foliage appearance.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Object of type Color255RGB or Object of type Foliage Color Map</td>
<td>Optional</td>
<td>RGB color of foliage, or a Foliage Color Map object.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:grass_appearance">minecraft:grass_appearance</p></h1>

<p>Set the grass color or color map used during rendering. Biomes without this component will have default grass appearance.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Object of type Color255RGB or Object of type Grass Color Map</td>
<td>Optional</td>
<td>RGB color of grass.</br></td>
</tr>
<tr>
<td>grass_is_shaded</td>
<td>Boolean</td>
<td>Optional</td>
<td>Adds a shading effect to the grass as if there was a roof.</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:lighting_identifier">minecraft:lighting_identifier</p></h1>

<p>Set the identifier used for lighting in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Lighting JSON schemas under the "lighting" directory. Biomes without this component will have default lighting settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>lighting_identifier</td>
<td>Object of type Lighting Reference</td>
<td>Required</td>
<td>Identifier of lighting definition to use</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:precipitation">minecraft:precipitation</p></h1>

<p>Describes the visuals for a biome's precipitation. Biomes without this component will have default values. At most one precipitation type can be set for a biome.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>ash</td>
<td>Float</td>
<td>Optional</td>
<td>Density of ash precipitation visuals</br></td>
</tr>
<tr>
<td>blue_spores</td>
<td>Float</td>
<td>Optional</td>
<td>Density of blue spore precipitation visuals</br></td>
</tr>
<tr>
<td>red_spores</td>
<td>Float</td>
<td>Optional</td>
<td>Density of blue spore precipitation visuals</br></td>
</tr>
<tr>
<td>white_ash</td>
<td>Float</td>
<td>Optional</td>
<td>Density of white ash precipitation visuals</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:sky_color">minecraft:sky_color</p></h1>

<p>Set the sky color used during rendering. Biomes without this component will have default sky color behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>sky_color</td>
<td>Object of type Color255RGB</td>
<td>Required</td>
<td>RGB color of the sky</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:water_appearance">minecraft:water_appearance</p></h1>

<p>Set the water surface color used during rendering. Biomes without this component will have default water surface color behavior.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>surface_color</td>
<td>Object of type Color255RGB</td>
<td>Optional</td>
<td>RGB color of the water surface</br></td>
</tr>
<tr>
<td>surface_opacity</td>
<td>Float</td>
<td>Optional</td>
<td>Opacity of the water surface (must be between 0 for invisible and 1 for opaque, inclusive)</br></td>
</tr>
</table>
<br>

<h1><p id="minecraft:water_identifier">minecraft:water_identifier</p></h1>

<p>Set the identifier used for rendering water in Vibrant Visuals mode. Identifiers must resolve to identifiers in valid Water JSON schemas under the "water" directory. Biomes without this component will have default water settings.</br>

</p><table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>water_identifier</td>
<td>Object of type Water Reference</td>
<td>Required</td>
<td>Identifier of water definition to use</br></td>
</tr>
</table>
<br>

<br><br>

