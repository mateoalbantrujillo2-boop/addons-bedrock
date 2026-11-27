---
title: "Atmospherics"
version: 1.26.60.5
channel: stable
source: https://bedrock.dev/docs/stable/Atmospherics
---

> Documentation index: https://bedrock.dev/llms.txt
> Append `.md` to any /docs/stable/ or /docs/beta/ URL for markdown.

<h1>ATMOSPHERICS DOCUMENTATION </h1>
<h2><p id="Index">Index</p></h2>


<h1><p id="Overview">Overview</p></h1>

<p>There are many different Atmospherics controls in Minecraft. Things such as sky zenith color, moon mie stength, and sun glare shape are all atmospherics settings. </br>You can override all of these settings to change the sky, sun, and moon visuals.</br><br></p>

<h1><p id="JSON Format">JSON Format</p></h1>

<p>All atmospheric settings overrides should specify the version that they target via the "format_version" field. The remainder of the atmospheric data is divided up into independent JSON sub-objects and individual variables for each atmospheric control. </br>These overrides define the data of the overarching atmospherics settings collection. To be valid, a definition must include exactly one of these type objects. See the full atmospherics settings schema below for additional details and the full list of supported atmospheric overrides. Any of these values can be individually key framed, as shown in the `sky_zenith_color` in the below example.</br>
Here is a sample atmospheric settings file.<br / ></p>

```json
{
          string "format_version", // The 3-part schema version for parsing these atmosphere settings.
          object "minecraft:atmosphere_settings"
          {
          object "description"
          {
            string "identifier" // The identifier for these atmosphere settings. The identifier must include a namespace.
          },
          object "horizon_blend_stops" // How the atmosphere is divided up
          {
            float "min" : optkeyframe, // The minimum horizon height
            float "start" : optkeyframe, // The height relative to the horizon where the zenith contribution will take over
            float "mie_start" : optkeyframe, // The height relative to the horizon where mie scattering begins
            float "max" : optkeyframe // The maximum horizon height
          }
          float "rayleigh_strength" : optkeyframe, // How strong the atmosphere's rayleigh scattering term is
          float "sun_mie_strength" : optkeyframe, // How strong the sun's mie scattering term is
          float "moon_mie_strength" : optkeyframe, // How strong the moon's mie scattering term is
          float "sun_glare_shape" : optkeyframe, // How the lobe of the mie scattering is shaped
          "sky_zenith_color": { 
            "0.0": [0, 125, 164], 
            "0.25": [11, 55, 97], 
            "0.5": [7, 10, 36], 
            "0.75": [50, 88, 170] 
          },
          color "sky_horizon_color" : optkeyframe // The RGB color of the horizon region of the atmosphere; supports RGB array or HEX string
          }
        }
```

 </br>
<br>

<h1><p id="Adding Atmospherics Settings">Adding Atmospherics Settings</p></h1>

<p>Atmospheric Settings are read from JSON files in the "atmospherics" subfolder of resource packs. Loading enforces one atmospherics settings collection per file. The settings collection's identifier acts as its name and must be namespaced. If two resource packs define the same atmospherics settings name (including namespace), then the settings from the highest pack in the stack will be used. Adding a file with a new name to the atmospherics data location will make it available for the game to use, while existing atmospherics settings can be overridden using another settings collection with the same identifier. </br><br></p>

<h1><p id="Schema">Schema</p></h1>

<h1><p id="Atmospheric Scattering Configuration Settings">Atmospheric Scattering Configuration Settings</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>format_version</td>
<td>String</td>
<td>Required</td>
<td>Specifies the version of the game these Atmospheric Settings were made in. If the version is lower than the current version, any changes made to the settings in the vanilla version will be applied to it.</br></td>
</tr>
<tr>
<td>minecraft:atmosphere_settings</td>
<td>Object of type AtmosphericScatteringSettings</td>
<td>Required</td>
<td>Atmospheric Settings definition which includes the 'sky_horizon_color,' 'sky_zenith_color,' 'sun_glare_shape,' 'moon_mie_strength,' 'sun_mie_strength,' 'rayleigh_strength,' and 'horizon_blend_stops' sections.</br></td>
</tr>
</table>
<br>

<h1><p id="AtmosphericScatteringDescription">AtmosphericScatteringDescription</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>identifier</td>
<td>Object of type Atmosphere Identifier</td>
<td>Required</td>
<td>The name of this Asmotspheric Scattering Description in the format 'namespace_name:description_name'.</br></td>
</tr>
</table>
<br>

<h1><p id="AtmosphericScatteringSettings">AtmosphericScatteringSettings</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>description</td>
<td>Object of type AtmosphericScatteringDescription</td>
<td>Required</td>
<td>Identifier for the Atmospheric Settings.</br></td>
</tr>
<tr>
<td>horizon_blend_stops</td>
<td>Object of type HorizonBlendKeyFrames</td>
<td>Optional</td>
<td>How the atmosphere is divided up.</br></td>
</tr>
<tr>
<td>moon_mie_strength</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>How strong the moon's mie scattering term is.</br></td>
</tr>
<tr>
<td>rayleigh_strength</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>How strong the atmosphere's rayleigh scattering term is.</br></td>
</tr>
<tr>
<td>sky_horizon_color</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>The RGB color of the horizon region of the atmosphere; supports RGB array or HEX string.</br></td>
</tr>
<tr>
<td>sky_zenith_color</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>The RGB color of the zenith region of the atmosphere; supports RGB array or HEX string.</br></td>
</tr>
<tr>
<td>sun_glare_shape</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>How the lobe of the mie scattering is shaped.</br></td>
</tr>
<tr>
<td>sun_mie_strength</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>How strong the sun's mie scattering term is.</br></td>
</tr>
</table>
<br>

<h1><p id="HorizonBlendKeyFrames">HorizonBlendKeyFrames</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>max</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>The maximum horizon height.</br></td>
</tr>
<tr>
<td>mie_start</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>The height relative to the horizon where mie scattering begins.</br></td>
</tr>
<tr>
<td>min</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>The minimum horizon height.</br></td>
</tr>
<tr>
<td>start</td>
<td>Object of type TimeKeyframes</td>
<td>Optional</td>
<td>The height relative to the horizon where the zenith contribution will take over.</br></td>
</tr>
</table>
<br>

<br><br>

