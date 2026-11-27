---
title: "Lighting"
version: 1.26.60.5
channel: stable
source: https://bedrock.dev/docs/stable/Lighting
---

> Documentation index: https://bedrock.dev/llms.txt
> Append `.md` to any /docs/stable/ or /docs/beta/ URL for markdown.

<h1>LIGHTING DOCUMENTATION </h1>
<h2><p id="Index">Index</p></h2>


<h1><p id="Overview">Overview</p></h1>

<p>There are many different Lighting controls in Minecraft. Things like sun color, ambient color, and moon illuminance are all lighting controls. </br>You can override all of these lighting controls to change the colors and illuminance of many things!</br><br></p>

<h1><p id="JSON Format">JSON Format</p></h1>

<p>All lighting settings overrides should specify the version that they target via the "format_version" field. The remainder of the lighting data is divided up into independent JSON sub-objects for each lighting control. </br>These overrides define the lighting data of the overarching light settings collection. To be valid, a definition must include exactly one of these type objects. See the full lighting schema below for additional details and the full list of supported lighting overrides.</br>
Here is a sample lighting file.<br / ></p>

```json
{
        "format_version": "1.21.40",
        "description": {
          "identifier": "myResourcePack:default_lighting"
        },
        "directional_lights": {
          "sun": {
            "illuminance": {
              "0.0": 109880.0,
              "0.25": 20000.0,
              "0.35": 400.0,
              "0.5": 1.0,
              "0.65": 400.0,
              "0.75": 20000.0,
              "1.0": 109880.0
            },
            "color": [ 255.0, 255.0, 255.0, 255.0 ]
          },
          "moon": {
            "illuminance": 0.27,
            "color": {
              "0.0": "#ffffffff",
              "1.0": "#ffffffff"
            }
          },
          "orbital_offset_degrees": 3.0
        },
      "emissive": {
          "desaturation": 0.1
        }
      }
```

 </br>
<br>

<h1><p id="Adding Lighting Settings">Adding Lighting Settings</p></h1>

<p>Lighting Settings are read from JSON files in the "lighting" subfolder of behavior packs. Loading enforces one lighting settings collection per file. The settings collection's identifier acts as its name and must be namespaced. If two behavior packs define the same lighting settings name (including namespace), then the settings from the highest pack in the stack will be used. Adding a file with a new name to the lighting data location will make it available for the game to use, while existing lighting settings can be overridden using another settings collection with the same identifier. </br><br></p>

<h1><p id="Schema">Schema</p></h1>

<h1><p id="AmbientLight">AmbientLight</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Object of type Keyframes</td>
<td>Required</td>
<td>The 'color' value can be expressed either as an array of three numerical values in the range of 0–255, or as a six-digit hexadecimal string. This can also be specified using keyframes in a time_of_day:color format where time_of_day ranges from 0-1 inclusive.</br></td>
</tr>
<tr>
<td>illuminance</td>
<td>Object of type Keyframes</td>
<td>Required</td>
<td>The 'illuminance' value corresponds to the strength, in lux (lx), of the ambient light, and should be kept quite low in general. The allowed range for this value is 0.0 - 5.0. This can also be specified using keyframes in a time_of_day:illuminance format where time_of_day ranges from 0-1 inclusive.</br></td>
</tr>
</table>
<br>

<h1><p id="DirectionalLights">DirectionalLights</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>flash</td>
<td>Object of type StaticDirectionalLight</td>
<td>Optional</td>
<td>A single Static Directional Light definition, containing Static Directional Light settings defined by resource pack</br></td>
</tr>
<tr>
<td>orbital</td>
<td>Object of type OrbitalLights</td>
<td>Optional</td>
<td>A single Orbital Light definition, containing Orbital Light settings defined by resource pack</br></td>
</tr>
</table>
<br>

<h1><p id="Emissive">Emissive</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>desaturation</td>
<td>Float</td>
<td>Optional</td>
<td>The 'desaturation' is a factor from 0.0 to 1.0 that controls how much the albedo of a given pixel is desaturated when computing the color of emissive light.</br></td>
</tr>
</table>
<br>

<h1><p id="KeyframedDirectionalLightImpl">KeyframedDirectionalLightImpl</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Object of type Keyframes</td>
<td>Optional</td>
<td>The 'color' value can be expressed either as an array of three numerical values in the range of 0–255, or as a six-digit hexadecimal string. This can also be specified using keyframes in a time_of_day:color format where time_of_day ranges from 0-1 inclusive.</br></td>
</tr>
<tr>
<td>illuminance</td>
<td>Object of type Keyframes</td>
<td>Optional</td>
<td>The 'illuminance' value corresponds to the strength, in lux (lx) as a float. This can also be specified using keyframes in a time_of_day:illuminance format where time_of_day ranges from 0-1 inclusive.</br></td>
</tr>
</table>
<br>

<h1><p id="Lighting JSON File">Lighting JSON File</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>format_version</td>
<td>String</td>
<td>Required</td>
<td>Specifies the version of the game this entity was made in. If the version is lower than the current version, any changes made to the entity in the vanilla version will be applied to it.</br></td>
</tr>
<tr>
<td>minecraft:lighting_settings</td>
<td>Object of type LightingSettings</td>
<td>Optional</td>
<td>Lighting Settings definition which includes the 'description,' 'ambient,' 'directional_lights,' 'emissive,' and 'sky sections.</br></td>
</tr>
</table>
<br>

<h1><p id="LightingDescription">LightingDescription</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>identifier</td>
<td>Object of type Lighting Identifier</td>
<td>Required</td>
<td>The name of this Lighting Description in the format 'namespace_name:description_name'.</br></td>
</tr>
</table>
<br>

<h1><p id="LightingSettings">LightingSettings</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>ambient</td>
<td>Object of type AmbientLight</td>
<td>Optional</td>
<td>Parameters to control ambient lighting.</br></td>
</tr>
<tr>
<td>description</td>
<td>Object of type LightingDescription</td>
<td>Optional</td>
<td>Identifier for the Lighting Settings.</br></td>
</tr>
<tr>
<td>directional_lights</td>
<td>Object of type DirectionalLights</td>
<td>Optional</td>
<td>Parameters to control directional lights like the sun and moon.</br></td>
</tr>
<tr>
<td>emissive</td>
<td>Object of type Emissive</td>
<td>Optional</td>
<td>Parameters to control emissives.</br></td>
</tr>
<tr>
<td>sky</td>
<td>Object of type SkyIntensity</td>
<td>Optional</td>
<td>Parameters to control sky intensity.</br></td>
</tr>
</table>
<br>

<h1><p id="OrbitalLights">OrbitalLights</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>moon</td>
<td>Object of type KeyframedDirectionalLightImpl</td>
<td>Optional</td>
<td>The directional light description including color and illuminance values to control the moon.</br></td>
</tr>
<tr>
<td>orbital_offset_degrees</td>
<td>Object of type Keyframes</td>
<td>Optional</td>
<td>A pair of float:float values with the format time_of_day:orbital_offset, where the time_of_day is in a range from 0-1 inclusive.</br></td>
</tr>
<tr>
<td>sun</td>
<td>Object of type KeyframedDirectionalLightImpl</td>
<td>Optional</td>
<td>The directional light description including color and illuminance values to control the sun.</br></td>
</tr>
</table>
<br>

<h1><p id="SkyIntensity">SkyIntensity</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>intensity</td>
<td>Object of type Keyframes</td>
<td>Optional</td>
<td>The sky's 'intensity' value is a factor from 0.1 to 1.0 that controls how much sky light is factored into the indirect term for both diffuse and specular. A value of 1.0 causes the sky to contribute more to indirect light, and will result in shadows being less dark; a value of 0.1 will result in darker shadows, because less indirect light is contributed from the sky. The default value, if not provided, is 1.0.</br></td>
</tr>
</table>
<br>

<h1><p id="StaticDirectionalLight">StaticDirectionalLight</p></h1>



<table>
<tr> <th>Name</th> <th>Type</th> <th>Required?</th> <th>Description</th> </tr>
<tr>
<td>color</td>
<td>Object of type Color255RGB</td>
<td>Optional</td>
<td>The 'color' value can be expressed either as an array of three numerical values in the range of 0–255, or as a six-digit hexadecimal string.</br></td>
</tr>
<tr>
<td>illuminance</td>
<td>Float</td>
<td>Optional</td>
<td>The 'illuminance' value corresponds to the strength, in lux(lx) as a float.</br></td>
</tr>
</table>
<br>

<br><br>

