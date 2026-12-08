# JSON UI All-in-One — INDEX (line map)

Indexa a: `JSON_UI_ALL_IN_ONE.md` (mismo directorio). El archivo original NO se modifica: los numeros de linea son estables.

## Totales

- Documento: 8756 lineas, 212873 caracteres, 212943 bytes.
- Entradas: 846 headings (H1-H6) + 58 secciones (H2/H3).

## Como usarlo (agente, lectura linea por linea)

1. Busca aqui la entrada (ej. `visible` -> `L261-L268`).
2. Lee SOLO ese rango en `JSON_UI_ALL_IN_ONE.md` (ej. read line 261 to 268). No leas el archivo completo.
3. Formato: `L<inicio>-L<fin>  <heading>` (lineas junto al heading).
4. Indice completo: cada rango va hasta la linea anterior al siguiente heading (contiguos, cubren todo el archivo).
5. Resumen H2/H3: rango de seccion completa (hasta la siguiente seccion H2/H3).

## Resumen por seccion (H2/H3, rango completo)

L5-L12  ## Contents
L13-L14  ## Part 1: JSON UI Documentation (Reference)
L15-L258  ### Element Types
L259-L436  ### Control
L437-L548  ### Layout
L549-L648  ### Data Binding
L649-L658  ### Stack Panel
L659-L716  ### Grid
L717-L866  ### Text
L867-L1022  ### Sprite
L1023-L1202  ### Input
L1203-L1404  ### Focus
L1405-L1438  ### Button
L1439-L1592  ### Toggle
L1593-L1610  ### HardCoded Toggles
L1611-L1636  ### Dropdown
L1637-L1704  ### Sound
L1705-L1714  ### Collection
L1715-L1804  ### Text Edit
L1805-L1934  ### Slider
L1935-L1960  ### Slider Box
L1961-L2058  ### Scroll View
L2059-L2441  ### Custom Render
L2442-L2595  ### Screen
L2596-L2661  ### Selection Wheel
L2662-L2815  ### TTS
L2816-L2856  ### Anchor Properties
L2857-L2915  ### Variables Property
L2916-L3663  ### Property Bag
L3664-L3819  ### Animations
L3820-L4043  ### Global Variables
L4044-L4078  ### Hardcoded Hyperlinks
L4079-L4435  ### Hardcoded Button IDs
L4436-L4748  ### Hardcoded Collection Names
L4749-L5098  ### Hardcoded Binding Names
L5099-L5162  ### Settings - Sliders
L5163-L5630  ### Settings - Toggles
L5631-L5674  ### Settings - Text Boxes
L5675-L5764  ### Item ID Aux (`#item_id_aux`)
L5765-L5766  ## Part 2: General Guides
L5767-L5898  ### Structure, UI Defs, Global Variables, Namespaces, and Screens
L5899-L5983  ### Elements and Animations
L5984-L6119  ### Variables and Operators
L6120-L6217  ### Bindings
L6218-L6560  ### Conditional Rendering
L6561-L6612  ### String Formatting
L6613-L6715  ### Button Mappings
L6716-L6989  ### Modifications
L6990-L7231  ### Best Practices - Maximizing Compatibility
L7232-L7387  ### Best Practices - Maximizing Performance
L7388-L7546  ### Type Conversion
L7547-L7548  ## Part 3: Tutorials
L7549-L7629  ### Adding HUD Elements
L7630-L7691  ### Aseprite Animations
L7692-L7875  ### Buttons and Toggles
L7876-L8217  ### Dynamic Content Generation
L8218-L8662  ### Modifying Server Forms
L8663-L8756  ### Preserving Title Texts

## Indice completo (todos los headings H1-H6)

L1-L4  # Minecraft Bedrock JSON UI — Complete Documentation (All-in-One)
L5-L12  ## Contents
L13-L14  ## Part 1: JSON UI Documentation (Reference)
L15-L16  ### Element Types
L17-L26  #### panel
L27-L38  #### stack_panel
L39-L49  #### collection_panel
L50-L61  #### grid
L62-L72  #### label
L73-L83  #### image
L84-L96  #### input_panel
L97-L110  #### button
L111-L125  #### toggle
L126-L141  #### dropdown
L142-L155  #### slider
L156-L167  #### slider_box
L168-L181  #### edit_box
L182-L193  #### scroll_view
L194-L203  #### scrollbar_track
L204-L213  #### scrollbar_box
L214-L222  #### factory
L223-L233  #### screen
L234-L244  #### custom
L245-L258  #### selection_wheel
L259-L260  ### Control
L261-L268  #### visible
L269-L276  #### enabled
L277-L284  #### layer
L285-L292  #### alpha
L293-L300  #### propagate_alpha
L301-L308  #### clips_children
L309-L316  #### allow_clipping
L317-L324  #### clip_offset
L325-L332  #### clip_state_change_event
L333-L340  #### enable_scissor_test
L341-L348  #### property_bag
L349-L356  #### selected
L357-L364  #### use_child_anchors
L365-L372  #### controls
L373-L380  #### anims
L381-L388  #### disable_anim_fast_forward
L389-L396  #### animation_reset_name
L397-L404  #### ignored
L405-L412  #### variables
L413-L420  #### modifications
L421-L428  #### grid_position
L429-L436  #### collection_index
L437-L438  ### Layout
L439-L456  #### size
L457-L464  #### max_size
L465-L472  #### min_size
L473-L484  #### offset
L485-L492  #### anchor_from
L493-L500  #### anchor_to
L501-L508  #### inherit_max_sibling_width
L509-L516  #### inherit_max_sibling_height
L517-L524  #### use_anchored_offset
L525-L532  #### contained
L533-L540  #### draggable
L541-L548  #### follows_cursor
L549-L550  ### Data Binding
L551-L558  #### bindings
L559-L560  ##### Binding Object
L561-L568  ###### ignored
L569-L576  ###### binding_type
L577-L584  ###### binding_name
L585-L592  ###### binding_name_override
L593-L600  ###### binding_collection_name
L601-L608  ###### binding_collection_prefix
L609-L616  ###### binding_condition
L617-L624  ###### source_control_name
L625-L632  ###### source_property_name
L633-L640  ###### target_property_name
L641-L648  ###### resolve_sibling_scope
L649-L650  ### Stack Panel
L651-L658  #### orientation
L659-L660  ### Grid
L661-L668  #### grid_dimensions
L669-L676  #### maximum_grid_items
L677-L684  #### grid_dimension_binding
L685-L692  #### grid_rescaling_type
L693-L700  #### grid_fill_direction
L701-L708  #### grid_item_template
L709-L716  #### precached_grid_item_count
L717-L718  ### Text
L719-L726  #### text
L727-L734  #### color
L735-L742  #### locked_color
L743-L750  #### shadow
L751-L758  #### hide_hyphen
L759-L766  #### notify_on_ellipses
L767-L794  ##### Example: Using `notify_on_ellipses`
L795-L802  #### enable_profanity_filter
L803-L810  #### locked_alpha
L811-L818  #### font_size
L819-L826  #### font_scale_factor
L827-L834  #### localize
L835-L842  #### line_padding
L843-L850  #### font_type
L851-L858  #### backup_font_type
L859-L866  #### text_alignment
L867-L868  ### Sprite
L869-L876  #### texture
L877-L884  #### allow_debug_missing_texture
L885-L892  #### uv
L893-L900  #### uv_size
L901-L908  #### texture_file_system
L909-L916  #### nineslice_size
L917-L924  #### tiled
L925-L932  #### tiled_scale
L933-L940  #### clip_direction
L941-L948  #### clip_ratio
L949-L956  #### clip_pixelperfect
L957-L964  #### keep_ratio
L965-L972  #### bilinear
L973-L980  #### fill
L981-L988  #### $fit_to_width
L989-L996  #### zip_folder
L997-L1004  #### grayscale
L1005-L1012  #### force_texture_reload
L1013-L1022  #### base_size
L1023-L1024  ### Input
L1025-L1032  #### button_mappings
L1033-L1034  ##### Button Mapping Object
L1035-L1042  ###### ignored
L1043-L1050  ###### from_button_id
L1051-L1058  ###### to_button_id
L1059-L1066  ###### mapping_type
L1067-L1074  ###### scope
L1075-L1082  ###### input_mode_condition
L1083-L1090  ###### ignore_input_scope
L1091-L1098  ###### consume_event
L1099-L1106  ###### handle_select
L1107-L1114  ###### handle_deselect
L1115-L1122  ###### button_up_right_of_first_refusal
L1123-L1130  #### modal
L1131-L1138  #### inline_modal
L1139-L1146  #### always_listen_to_input
L1147-L1154  #### always_handle_pointer
L1155-L1162  #### always_handle_controller_direction
L1163-L1170  #### hover_enabled
L1171-L1178  #### prevent_touch_input
L1179-L1186  #### consume_event
L1187-L1194  #### consume_hover_events
L1195-L1202  #### gesture_tracking_button
L1203-L1204  ### Focus
L1205-L1212  #### default_focus_precedence
L1213-L1220  #### focus_enabled
L1221-L1228  #### focus_wrap_enabled
L1229-L1236  #### focus_magnet_enabled
L1237-L1244  #### focus_identifier
L1245-L1252  #### focus_change_down
L1253-L1260  #### focus_change_up
L1261-L1268  #### focus_change_left
L1269-L1276  #### focus_change_right
L1277-L1284  #### focus_mapping
L1285-L1292  #### focus_container
L1293-L1300  #### use_last_focus
L1301-L1308  #### focus_navigation_mode_left
L1309-L1316  #### focus_navigation_mode_right
L1317-L1324  #### focus_navigation_mode_down
L1325-L1332  #### focus_navigation_mode_up
L1333-L1340  #### focus_container_custom_left
L1341-L1348  #### focus_container_custom_right
L1349-L1356  #### focus_container_custom_down
L1357-L1364  #### focus_container_custom_up
L1365-L1366  ##### Focus Container Custom Object
L1367-L1374  ###### other_focus_container_name
L1375-L1382  ###### focus_id_inside
L1383-L1404  ##### Example: Using `focus_container_custom_up`
L1405-L1406  ### Button
L1407-L1414  #### default_control
L1415-L1422  #### hover_control
L1423-L1430  #### pressed_control
L1431-L1438  #### locked_control
L1439-L1440  ### Toggle
L1441-L1448  #### radio_toggle_group
L1449-L1456  #### toggle_name
L1457-L1464  #### toggle_default_state
L1465-L1472  #### toggle_group_forced_index
L1473-L1480  #### toggle_group_default_selected
L1481-L1488  #### reset_on_focus_lost
L1489-L1496  #### toggle_on_hover
L1497-L1504  #### toggle_on_button
L1505-L1512  #### toggle_off_button
L1513-L1520  #### enable_directional_toggling
L1521-L1528  #### toggle_grid_collection_name
L1529-L1536  #### checked_control
L1537-L1544  #### unchecked_control
L1545-L1552  #### checked_hover_control
L1553-L1560  #### unchecked_hover_control
L1561-L1568  #### checked_locked_control
L1569-L1576  #### unchecked_locked_control
L1577-L1584  #### checked_locked_hover_control
L1585-L1592  #### unchecked_locked_hover_control
L1593-L1610  ### HardCoded Toggles
L1611-L1612  ### Dropdown
L1613-L1620  #### dropdown_name
L1621-L1628  #### dropdown_content_control
L1629-L1636  #### dropdown_area
L1637-L1638  ### Sound
L1639-L1646  #### sound_name
L1647-L1654  #### sound_volume
L1655-L1662  #### sound_pitch
L1663-L1670  #### sounds
L1671-L1672  ##### Sound Object
L1673-L1680  ###### sound_name
L1681-L1688  ###### sound_volume
L1689-L1696  ###### sound_pitch
L1697-L1704  ###### min_seconds_between_plays
L1705-L1706  ### Collection
L1707-L1714  #### collection_name
L1715-L1716  ### Text Edit
L1717-L1724  #### text_box_name
L1725-L1732  #### text_edit_box_grid_collection_name
L1733-L1740  #### constrain_to_rect
L1741-L1748  #### enabled_newline
L1749-L1756  #### text_type
L1757-L1764  #### max_length
L1765-L1772  #### text_control
L1773-L1780  #### place_holder_control
L1781-L1788  #### can_be_deselected
L1789-L1796  #### always_listening
L1797-L1804  #### virtual_keyboard_buffer_control
L1805-L1806  ### Slider
L1807-L1814  #### slider_track_button
L1815-L1822  #### slider_small_decrease_button
L1823-L1830  #### slider_small_increase_button
L1831-L1838  #### slider_steps
L1839-L1846  #### slider_direction
L1847-L1854  #### slider_timeout
L1855-L1862  #### slider_collection_name
L1863-L1870  #### slider_name
L1871-L1878  #### slider_select_on_hover
L1879-L1886  #### slider_selected_button
L1887-L1894  #### slider_deselected_button
L1895-L1902  #### slider_box_control
L1903-L1910  #### background_control
L1911-L1918  #### background_hover_control
L1919-L1926  #### progress_control
L1927-L1934  #### progress_hover_control
L1935-L1936  ### Slider Box
L1937-L1944  #### default_control
L1945-L1952  #### hover_control
L1953-L1960  #### locked_control
L1961-L1962  ### Scroll View
L1963-L1970  #### scrollbar_track_button
L1971-L1978  #### scrollbar_touch_button
L1979-L1986  #### scroll_speed
L1987-L1994  #### gesture_control_enabled
L1995-L2002  #### always_handle_scrolling
L2003-L2010  #### touch_mode
L2011-L2018  #### scrollbar_box
L2019-L2026  #### scrollbar_track
L2027-L2034  #### scroll_view_port
L2035-L2042  #### scroll_content
L2043-L2050  #### scroll_box_and_track_panel
L2051-L2058  #### jump_to_bottom_on_update
L2059-L2060  ### Custom Render
L2061-L2107  #### renderer
L2108-L2109  ##### Renderer Descriptions
L2110-L2113  ###### flying_item_renderer
L2114-L2117  ###### inventory_item_renderer
L2118-L2121  ###### credits_renderer
L2122-L2125  ###### vignette_renderer
L2126-L2129  ###### name_tag_renderer
L2130-L2133  ###### paper_doll_renderer
L2134-L2137  ###### debug_screen_renderer
L2138-L2141  ###### enchanting_book_renderer
L2142-L2145  ###### gradient_renderer
L2146-L2149  ###### live_horse_renderer
L2150-L2153  ###### live_player_renderer
L2154-L2157  ###### hud_player_renderer
L2158-L2161  ###### hotbar_renderer
L2162-L2165  ###### hotbar_cooldown_renderer
L2166-L2169  ###### heart_renderer
L2170-L2173  ###### horse_heart_renderer
L2174-L2177  ###### armor_renderer
L2178-L2181  ###### horse_jump_renderer
L2182-L2185  ###### hunger_renderer
L2186-L2189  ###### bubbles_renderer
L2190-L2193  ###### mob_effects_renderer
L2194-L2197  ###### cursor_renderer
L2198-L2201  ###### equipment_preview_renderer
L2202-L2205  ###### progress_indicator_renderer
L2206-L2209  ###### camera_renderer
L2210-L2213  ###### web_view_renderer
L2214-L2217  ###### banner_pattern_renderer
L2218-L2221  ###### actor_portrait_renderer
L2222-L2225  ###### trial_time_renderer
L2226-L2229  ###### progress_bar_renderer
L2230-L2233  ###### 3d_structure_renderer
L2234-L2237  ###### splash_text_renderer
L2238-L2241  ###### hover_text_renderer
L2242-L2245  ###### ui_holo_cursor
L2246-L2249  ###### panorama_renderer
L2250-L2251  ##### Renderer-Specific Properties
L2252-L2261  ###### gradient_direction
L2262-L2271  ###### color1
L2272-L2281  ###### color2
L2282-L2291  ###### text_color
L2292-L2301  ###### background_color
L2302-L2311  ###### primary_color
L2312-L2321  ###### secondary_color
L2322-L2331  ###### camera_tilt_degrees
L2332-L2341  ###### starting_rotation
L2342-L2351  ###### use_selected_skin
L2352-L2361  ###### use_uuid
L2362-L2371  ###### use_skin_gui_scale
L2372-L2381  ###### use_player_paperdoll
L2382-L2391  ###### rotation
L2392-L2401  ###### end_event
L2402-L2411  ###### item_id_aux
L2412-L2421  ###### item_custom_color
L2422-L2431  ###### armor_trim_material
L2432-L2441  ###### armor_trim_pattern
L2442-L2443  ### Screen
L2444-L2451  #### render_only_when_topmost
L2452-L2459  #### screen_not_flushable
L2460-L2467  #### always_accepts_input
L2468-L2475  #### render_game_behind
L2476-L2483  #### absorbs_input
L2484-L2491  #### is_showing_menu
L2492-L2499  #### is_modal
L2500-L2507  #### should_steal_mouse
L2508-L2515  #### low_frequency_rendering
L2516-L2523  #### screen_draws_last
L2524-L2531  #### vr_mode
L2532-L2539  #### force_render_below
L2540-L2547  #### send_telemetry
L2548-L2555  #### close_on_player_hurt
L2556-L2563  #### cache_screen
L2564-L2571  #### load_screen_immediately
L2572-L2579  #### gamepad_cursor
L2580-L2587  #### gamepad_cursor_deflection_mode
L2588-L2595  #### should_be_skipped_during_automation
L2596-L2597  ### Selection Wheel
L2598-L2605  #### inner_radius
L2606-L2613  #### outer_radius
L2614-L2621  #### state_controls
L2622-L2629  #### slice_count
L2630-L2637  #### button_name
L2638-L2645  #### iterate_left_button_name
L2646-L2653  #### iterate_right_button_name
L2654-L2661  #### initial_button_slice
L2662-L2663  ### TTS
L2664-L2671  #### tts_name
L2672-L2679  #### tts_control_header
L2680-L2687  #### tts_section_header
L2688-L2695  #### tts_control_type_order_priority
L2696-L2703  #### tts_index_priority
L2704-L2711  #### tts_toggle_on
L2712-L2719  #### tts_toggle_off
L2720-L2727  #### tts_override_control_value
L2728-L2735  #### tts_inherit_siblings
L2736-L2743  #### tts_value_changed
L2744-L2751  #### ttsSectionContainer
L2752-L2759  #### tts_ignore_count
L2760-L2767  #### tts_skip_message
L2768-L2775  #### tts_value_order_priority
L2776-L2783  #### tts_play_on_unchanged_focus_control
L2784-L2791  #### tts_ignore_subsections
L2792-L2799  #### text_tts
L2800-L2807  #### use_priority
L2808-L2815  #### priority
L2816-L2856  ### Anchor Properties
L2857-L2860  ### Variables Property
L2861-L2868  #### requires
L2869-L2887  #### Single Variable Block
L2888-L2915  #### Multiple Variable Blocks
L2916-L2919  ### Property Bag
L2920-L2927  #### #filtered_light_multiplier
L2928-L2935  #### #banner_patterns
L2936-L2943  #### #banner_colors
L2944-L2951  #### #item_id_aux
L2952-L2959  #### #item_custom_color
L2960-L2967  #### #disabled_filter_visible
L2968-L2975  #### #item_pickup_time
L2976-L2983  #### #look_at_cursor
L2984-L2991  #### entity_type
L2992-L2999  #### #skin_idx
L3000-L3007  #### #player_uuid
L3008-L3015  #### #skin_rotation
L3016-L3023  #### #custom_rot_y
L3024-L3031  #### #gesture_delta_source
L3032-L3039  #### #gesture_mouse_delta_x
L3040-L3047  #### #pack_id
L3048-L3055  #### #force_skin_update
L3056-L3063  #### #progress_bar_visible
L3064-L3071  #### #progress_bar_total_amount
L3072-L3079  #### #progress_bar_current_amount
L3080-L3087  #### is_durability
L3088-L3095  #### round_value
L3096-L3103  #### #hover_text
L3104-L3111  #### #open
L3112-L3119  #### flying_item_count
L3120-L3127  #### flying_item_id_aux
L3128-L3135  #### flying_item_custom_color
L3136-L3143  #### flying_item_origin_position_x
L3144-L3151  #### flying_item_origin_position_y
L3152-L3159  #### flying_item_origin_scale
L3160-L3167  #### flying_item_destination_position_x
L3168-L3175  #### flying_item_destination_position_y
L3176-L3183  #### flying_item_destination_scale
L3184-L3191  #### flying_item_banner_patterns
L3192-L3199  #### flying_item_banner_colors
L3200-L3207  #### #use_heart_offset
L3208-L3215  #### opacity_override
L3216-L3223  #### #playername
L3224-L3231  #### #x_padding
L3232-L3239  #### #entity_id
L3240-L3247  #### #hyperlink
L3248-L3255  #### #anchored_offset_value_x
L3256-L3263  #### #anchored_offset_value_y
L3264-L3271  #### #size_binding_x
L3272-L3279  #### #size_binding_y
L3280-L3287  #### #has_focus
L3288-L3295  #### #block_position
L3296-L3303  #### #top_right_block
L3304-L3311  #### #bottom_left_block
L3312-L3319  #### #include_entities
L3320-L3327  #### #remove_blocks
L3328-L3335  #### #include_players
L3336-L3343  #### #slider_steps
L3344-L3351  #### #slider_value
L3352-L3359  #### #property_field
L3360-L3367  #### #hover_slice
L3368-L3375  #### #toggle_state
L3376-L3383  #### #start_selected
L3384-L3391  #### #tts_dialog_title
L3392-L3399  #### #tts_dialog_body
L3400-L3407  #### force_update
L3408-L3415  #### #sub_command
L3416-L3423  #### #panel_title
L3424-L3431  #### #index
L3432-L3439  #### #collection_prefix
L3440-L3447  #### #collection_name
L3448-L3455  #### #visible
L3456-L3463  #### #common
L3464-L3471  #### #uncommon
L3472-L3479  #### #rare
L3480-L3487  #### #epic
L3488-L3495  #### #legendary
L3496-L3503  #### reset_group
L3504-L3511  #### #text
L3512-L3519  #### timer_duration
L3520-L3527  #### #should_host
L3528-L3535  #### is_local
L3536-L3543  #### #is_left
L3544-L3551  #### #is_skins
L3552-L3559  #### #is_featured
L3560-L3567  #### #image_name
L3568-L3575  #### #is_dropdown
L3576-L3583  #### #timer_field_count_to_show
L3584-L3591  #### #owned_incompatible_prompt_color
L3592-L3599  #### #modal_title_text
L3600-L3607  #### #modal_label_text
L3608-L3615  #### #buttons_visible
L3616-L3623  #### #no_buttons_visible
L3624-L3631  #### #single_button_visible
L3632-L3639  #### #two_buttons_visible
L3640-L3647  #### is_fixed_inventory
L3648-L3655  #### experimental_radio_button_state
L3656-L3663  #### classic_radio_button_state
L3664-L3667  ### Animations
L3668-L3675  #### anim_type
L3676-L3683  #### duration
L3684-L3691  #### next
L3692-L3699  #### destroy_at_end
L3700-L3707  #### play_event
L3708-L3715  #### end_event
L3716-L3723  #### start_event
L3724-L3731  #### reset_event
L3732-L3739  #### easing
L3740-L3747  #### from
L3748-L3755  #### to
L3756-L3763  #### initial_uv
L3764-L3771  #### fps
L3772-L3779  #### frame_count
L3780-L3787  #### frame_step
L3788-L3795  #### reversible
L3796-L3803  #### resettable
L3804-L3811  #### scale_from_starting_alpha
L3812-L3819  #### activated
L3820-L3823  ### Global Variables
L3824-L3827  #### `$store_disabled`
L3828-L3831  #### `$game_pad`
L3832-L3835  #### `$mouse`
L3836-L3839  #### `$touch`
L3840-L3843  #### `$trial`
L3844-L3847  #### `$build_platform_UWP`
L3848-L3851  #### `$win10_edition`
L3852-L3855  #### `$ignore_add_servers`
L3856-L3859  #### `$disable_gamertag_controls`
L3860-L3863  #### `$console_edition`
L3864-L3867  #### `$osx_edition`
L3868-L3871  #### `$pocket_edition`
L3872-L3875  #### `$education_edition`
L3876-L3879  #### `$world_archive_support`
L3880-L3883  #### `$file_picking_supported`
L3884-L3887  #### `$desktop_screen`
L3888-L3891  #### `$pocket_screen`
L3892-L3895  #### `$is_holographic`
L3896-L3899  #### `$gear_vr`
L3900-L3903  #### `$oculus_rift`
L3904-L3907  #### `$is_living_room_mode`
L3908-L3911  #### `$is_reality_mode`
L3912-L3915  #### `$realms_beta`
L3916-L3919  #### `$fire_tv`
L3920-L3923  #### `$is_ios`
L3924-L3927  #### `$apple_tv`
L3928-L3931  #### `$is_windows_10_mobile`
L3932-L3935  #### `$image_picking_not_supported`
L3936-L3939  #### `$pre_release`
L3940-L3943  #### `$ios`
L3944-L3947  #### `$is_console`
L3948-L3951  #### `$can_quit`
L3952-L3955  #### `$is_settopbox`
L3956-L3959  #### `$microsoft_os`
L3960-L3963  #### `$apple_os`
L3964-L3967  #### `$google_os`
L3968-L3971  #### `$nx_os`
L3972-L3975  #### `$horizontal_safezone_size`
L3976-L3979  #### `$vertical_safezone_size`
L3980-L3983  #### `$can_splitscreen`
L3984-L3987  #### `$is_secondary_client`
L3988-L3991  #### `$multiplayer_requires_live_gold`
L3992-L3995  #### `$xbox_one`
L3996-L3999  #### `$is_pregame`
L4000-L4003  #### `$is_win10_arm`
L4004-L4007  #### `$vibration_supported`
L4008-L4011  #### `$is_mobile_vr`
L4012-L4015  #### `$is_xboxlive_enabled`
L4016-L4019  #### `$device_must_be_removed_for_xbl_signin`
L4020-L4023  #### `$is_publish`
L4024-L4027  #### `$is_desktop`
L4028-L4031  #### `$is_ps4`
L4032-L4035  #### `$is_on_3p_server`
L4036-L4039  #### `$ignore_3rd_party_servers`
L4040-L4043  #### `$is_berwick`
L4044-L4078  ### Hardcoded Hyperlinks
L4079-L4084  ### Hardcoded Button IDs
L4085-L4145  #### Buttons IDs
L4146-L4147  #### Specific Screen Button IDs
L4148-L4167  ##### Settings (`ui/settings_screen.json`)
L4168-L4173  ##### Book (`ui/book_screen.json`)
L4174-L4182  ##### Chat (`ui/chat_screen.json`)
L4183-L4188  ##### Command Block (`ui/command_block_screen.json`)
L4189-L4196  ##### Comment (`ui/comment_screen.json`)
L4197-L4200  ##### Credits (`ui/credits_screen.json`)
L4201-L4205  ##### Death Menu (`ui/death_screen.json`)
L4206-L4219  ##### Emote Wheel (`ui/emote_screen_wheel.json`)
L4220-L4231  ##### Feed (`ui/feed_screen.json`)
L4232-L4246  ##### Game Menu (`ui/pause_screen.json`)
L4247-L4250  ##### In Bed (`ui/in_bed_screen.json`)
L4251-L4256  ##### Invite (`ui/invite_screen.json`)
L4257-L4264  ##### Manage Feed (`ui/manage_feed_screen.json`)
L4265-L4269  ##### Anvil (`ui/anvil_screen.json`)
L4270-L4273  ##### Cartography Table (`ui/cartography_screen.json`)
L4274-L4277  ##### Enchanting Table (`ui/enchanting_table_screen.json`)
L4278-L4282  ##### Grindstone (`ui/grindstone_screen.json`)
L4283-L4287  ##### Loom (`ui/loom_screen.json`)
L4288-L4295  ##### Villager Trade (`ui/trade_screen.json`)
L4296-L4331  ##### Play (`ui/play_screen.json`)
L4332-L4435  #### Others
L4436-L4441  ### Hardcoded Collection Names
L4442-L4443  #### Screen specific
L4444-L4448  ##### Book (`ui/book_screen.json`)
L4449-L4453  ##### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)
L4454-L4463  ##### Chat (`ui/chat_screen.json`)
L4464-L4467  ##### Choose Realm (`ui/choose_realm_screen.json`)
L4468-L4471  ##### Coin Purchase (`ui/coin_purchase_screen.json`)
L4472-L4475  ##### Comment (`ui/comment_screen.json`)
L4476-L4479  ##### Content Log History (`ui/content_log_history_screen.json`)
L4480-L4484  ##### Create World Upsell (`ui/create_world_upsell_screen.json`)
L4485-L4488  ##### Custom Templates (`ui/custom_templates_screen.json`)
L4489-L4492  ##### Feed (`ui/feed_screen.json`)
L4493-L4502  ##### HUD (`ui/hud_screen.json`)
L4503-L4511  ##### Invite (`ui/invite_screen.json`)
L4512-L4515  ##### Manage Feed (`ui/manage_feed_screen.json`)
L4516-L4519  ##### Manifest Validation (`manifest_validation_screen.json`)
L4520-L4523  ##### Mob Effects (`ui/mob_effects_screen.json`)
L4524-L4527  ##### Game Menu (`ui/pause_screen.json`)
L4528-L4532  ##### PDP (`ui/pdp_screen.json`)
L4533-L4537  ##### Permissions (`ui/permissions_screen.json`)
L4538-L4552  ##### Persona (`ui/persona_screen.json`)
L4553-L4571  ##### Play (`ui/play_screen.json`)
L4572-L4575  ##### Portfolio (`ui/portfolio_screen.json`)
L4576-L4580  ##### Progress (`ui/progress_screen.json`)
L4581-L4584  ##### Realms Pending Invitations (`ui/realms_pending_invitations_screen.json`)
L4585-L4594  ##### Realms Settings (`ui/realms_settings_screen.json`)
L4595-L4598  ##### Screenshot Picker (`ui/screenshot_picker_screen.json`)
L4599-L4604  ##### Server Form (`ui/server_form.json`)
L4605-L4637  ##### Settings (`ui/settings_screen.json`)
L4638-L4645  ##### Structure Block (`ui/structure_editor_screen.json`)
L4646-L4649  ##### Seed Picker (`ui/ugc_viewer_screen.json`)
L4650-L4656  ##### World Templates (`ui/world_templates_screen.json`)
L4657-L4662  ##### Anvil (`ui/anvil_screen.json`)
L4663-L4675  ##### Beacon (`ui/beacon_screen.json`)
L4676-L4681  ##### Brewing Stand (`ui/brewing_stand_screen.json`)
L4682-L4687  ##### Cartography Table (`ui/cartography_screen.json`)
L4688-L4693  ##### Enchanting Table (`ui/enchanting_table_screen.json`)
L4694-L4699  ##### Furnace (`ui/furnace_screen.json`)
L4700-L4705  ##### Gridstone (`ui/grindstone_screen.json`)
L4706-L4709  ##### Horse (`ui/horse_screen.json`)
L4710-L4717  ##### Inventory (`ui/inventory_screen.json` and `ui/inventory_screen_pocket.json`)
L4718-L4725  ##### Loom (`ui/loom_screen.json`)
L4726-L4731  ##### Smithing Table (`ui/smithing_table_screen.json`)
L4732-L4737  ##### Stonecutter (`ui/stonecutter_screen.json`)
L4738-L4748  ##### Villager Trade 2 (`ui/trade_2_screen.json`)
L4749-L4754  ### Hardcoded Binding Names
L4755-L4756  #### Screen specific
L4757-L4764  ##### Account Transfer Error (`ui/account_transfer_error_screen.json`)
L4765-L4771  ##### Add External Server (`ui/add_external_server_screen.json`)
L4772-L4775  ##### Adhoc in Progress (`ui/adhoc_in_progress_screen.json`)
L4776-L4796  ##### Authentication (`ui/authentication_screen.json`)
L4797-L4817  ##### Book (`ui/book_screen.json`)
L4818-L4821  ##### Braze (`ui/braze_screen.json`)
L4822-L4828  ##### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)
L4829-L4846  ##### Chat (`ui/chat_screen.json`)
L4847-L4857  ##### Choose Realm (`ui/choose_realm_screen.json`)
L4858-L4871  ##### Coin Purchase (`ui/coin_purchase_screen.json`)
L4872-L4900  ##### Command Block (`ui/command_block_screen.json`)
L4901-L4928  ##### Comment (`ui/comment_screen.json`)
L4929-L4941  ##### Confirm MSA Unlink (`ui/confirm_msa_unlink_screen.json`)
L4942-L4946  ##### Content Log History (`ui/content_log_history_screen.json`)
L4947-L4951  ##### Create World Upsell (`ui/create_world_upsell.json`)
L4952-L4957  ##### Anvil (`ui/anvil_screen.json`)
L4958-L4962  ##### Beacon (`ui/beacon_screen.json`)
L4963-L4970  ##### Brewing Stand (`ui/brewing_stand_screen.json`)
L4971-L4981  ##### Cartography Table (`ui/cartography_screen.json`)
L4982-L4999  ##### Enchanting Table (`ui/enchanting_table_screen.json`)
L5000-L5005  ##### Furnace (`ui/furnace_screen.json`)
L5006-L5021  ##### Horse (`ui/horse_screen.json`)
L5022-L5034  ##### Loom (`ui/loom_screen.json`)
L5035-L5044  ##### Stonecutter (`ui/stonecutter_screen.json`)
L5045-L5052  ##### Death (`ui/death_screen.json`)
L5053-L5082  ##### Villager Trade2 (`ui/trade2_screen.json`)
L5083-L5091  #### Value depends on the screen it is in
L5092-L5098  #### Others
L5099-L5102  ### Settings - Sliders
L5103-L5114  #### Brightness
L5115-L5126  #### Brightness (VR)
L5127-L5138  #### HUD Opacity
L5139-L5150  #### HUD Opacity (Splitscreen)
L5151-L5162  #### Field of View
L5163-L5166  ### Settings - Toggles
L5167-L5174  #### Invert Y Axis (Mouse)
L5175-L5182  #### Auto Jump (Mouse)
L5183-L5190  #### Show Full Keyboard Options
L5191-L5198  #### Hide Keyboard Tooltips
L5199-L5206  #### Content File Log
L5207-L5214  #### Content Gui Log
L5215-L5222  #### Use SSO
L5223-L5230  #### Auto Update OFF
L5231-L5238  #### Auto Update ON with Cellular
L5239-L5246  #### Auto Update on WiFi Only
L5247-L5254  #### Auto Update Enabled
L5255-L5262  #### Cross Platform Enabled
L5263-L5270  #### Allow Cellular Data
L5271-L5278  #### Websocket Encryption
L5279-L5286  #### Only Trusted Skins Allowed
L5287-L5294  #### Storage Location External
L5295-L5302  #### Storage Location App
L5303-L5310  #### First Person Perspective
L5311-L5318  #### Third Person Back Perspective
L5319-L5326  #### Third Person Front Perspective
L5327-L5334  #### Fullscreen
L5335-L5342  #### Hide Hand
L5343-L5350  #### Hide Hand (VR)
L5351-L5358  #### Hide Paperdoll
L5359-L5366  #### Hide HUD
L5367-L5374  #### Hide HUD (VR)
L5375-L5382  #### Screen Animations
L5383-L5390  #### Split Screen Horizontally
L5391-L5398  #### Split Screen Vertically
L5399-L5406  #### Show Auto Save Icon
L5407-L5414  #### Outline Selection
L5415-L5422  #### Outline Selection (VR)
L5423-L5430  #### Show Players Names Ingame
L5431-L5438  #### Show Players Names Ingame (Splitscreen)
L5439-L5446  #### View Bobbing
L5447-L5454  #### Camera Shake
L5455-L5462  #### Fancy Leaves
L5463-L5470  #### Fancy Leaves (VR)
L5471-L5478  #### Fancy Bubbles
L5479-L5486  #### Render Clouds
L5487-L5494  #### Fancy Clouds
L5495-L5502  #### Smooth Lighting
L5503-L5510  #### Smooth Lighting (VR)
L5511-L5518  #### Graphics
L5519-L5526  #### Field of View
L5527-L5534  #### Classic UI Profile
L5535-L5542  #### Pocket UI Profile
L5543-L5550  #### Texel Anti-Aliasing
L5551-L5558  #### 3D Rendering (VR)
L5559-L5566  #### Mirror Texture (VR)
L5567-L5574  #### Hand Pointer Visible (VR)
L5575-L5582  #### Hands Visible (VR)
L5583-L5590  #### Enable Auto TTS
L5591-L5598  #### Enable UI TTS
L5599-L5606  #### Enable Chat TTS
L5607-L5614  #### Enable Open Chat Message
L5615-L5622  #### Camera Shake
L5623-L5630  #### Languages (Collection)
L5631-L5634  ### Settings - Text Boxes
L5635-L5644  #### Name
L5645-L5654  #### Passcode
L5655-L5664  #### Host
L5665-L5674  #### Port
L5675-L5678  ### Item ID Aux (`#item_id_aux`)
L5679-L5680  #### Example Values
L5681-L5686  ##### `diamond`
L5687-L5692  ##### `emerald`
L5693-L5698  ##### `gold_ingot`
L5699-L5704  ##### `iron_ingot`
L5705-L5710  ##### `netherite_ingot`
L5711-L5716  ##### `banner`
L5717-L5722  ##### `saddle`
L5723-L5728  ##### `cartography_table`
L5729-L5734  ##### `chest`
L5735-L5740  ##### `crafting_table`
L5741-L5746  ##### `loom`
L5747-L5752  ##### `stonecutter_block`
L5753-L5764  #### How to Calculate Block/Item Aux Value
L5765-L5766  ## Part 2: General Guides
L5767-L5768  ### Structure, UI Defs, Global Variables, Namespaces, and Screens
L5769-L5776  #### Introduction
L5777-L5783  ##### System files
L5784-L5791  ##### Screens
L5792-L5798  ##### Templates
L5799-L5817  #### UI Defs
L5818-L5858  #### Global Variables
L5859-L5892  #### Namespaces
L5893-L5898  #### Screens
L5899-L5900  ### Elements and Animations
L5901-L5917  #### Elements
L5918-L5931  ##### Types
L5932-L5969  #### Animations
L5970-L5983  ##### Types
L5984-L5985  ### Variables and Operators
L5986-L5989  #### Using Operators
L5990-L5995  ##### Addition
L5996-L6001  ##### Subtraction
L6002-L6007  ##### Multiplication
L6008-L6013  ##### Division
L6014-L6019  ##### Equal to
L6020-L6025  ##### Greater than
L6026-L6031  ##### Less than
L6032-L6037  ##### Greater or equal than
L6038-L6043  ##### Less or equal than
L6044-L6049  ##### Logical AND
L6050-L6055  ##### Logical OR
L6056-L6061  ##### Logical NOT
L6062-L6065  #### Variables
L6066-L6094  ##### Defining variables
L6095-L6119  ##### Deriving variables
L6120-L6217  ### Bindings
L6218-L6221  ### Conditional Rendering
L6222-L6346  ##### Conditional Rendering with Variables
L6347-L6560  ##### Conditional Rendering with Bindings
L6561-L6564  ### String Formatting
L6565-L6574  ##### Unicode Character Width
L6575-L6612  ##### Format Specifiers
L6613-L6647  ### Button Mappings
L6648-L6685  ##### Mapping types
L6686-L6689  ##### Common button IDs
L6690-L6702  ###### Mouse and Keyboard
L6703-L6715  ###### Controllers
L6716-L6719  ### Modifications
L6720-L6733  #### Modification Operations
L6734-L6735  ##### Examples
L6736-L6819  ###### Front/Back
L6820-L6943  ###### After/Before
L6944-L6989  ###### Swap/Replace/Remove
L6990-L6993  ### Best Practices - Maximizing Compatibility
L6994-L6997  #### Maximizing Compatibility and Minimizing the Likelihood of the UI Breaking
L6998-L7039  ##### Only Modify What is Necessary
L7040-L7097  ##### Utilize the Modification Strategies
L7098-L7166  ##### Avoid Modifying Controls in Nested Trees
L7167-L7227  ##### Utilize a Single Entry Point
L7228-L7231  ##### Avoid Working in Vanilla Namespaces
L7232-L7233  ### Best Practices - Maximizing Performance
L7234-L7237  #### Maximizing Performance
L7238-L7241  ##### Minimize the Number of Operators in the UI
L7242-L7245  ##### Minimize the Number of Bindings in the UI
L7246-L7387  ##### Avoid Adding Unneeded Controls
L7388-L7392  ### Type Conversion
L7393-L7438  #### String to Number
L7439-L7469  #### Number to String
L7470-L7511  #### Float to String
L7512-L7546  #### Boolean to Number
L7547-L7548  ## Part 3: Tutorials
L7549-L7552  ### Adding HUD Elements
L7553-L7558  #### Overview
L7559-L7598  #### Individual Elements
L7599-L7629  #### Combined Elements
L7630-L7631  ### Aseprite Animations
L7632-L7640  #### Introduction to Aseprite
L7641-L7666  #### Creating an Animation in Aseprite
L7667-L7691  #### Using Aseprite Animations in JSON UI
L7692-L7693  ### Buttons and Toggles
L7694-L7701  #### Introduction
L7702-L7761  ##### Toggles
L7762-L7784  ##### Buttons
L7785-L7786  #### Advanced Buttons and Toggles
L7787-L7831  ##### Hover Text
L7832-L7875  ##### Play Animation
L7876-L7881  ### Dynamic Content Generation
L7882-L7887  #### Introduction
L7888-L7893  #### Factories
L7894-L7895  ##### Key properties
L7896-L7901  ###### `name`
L7902-L7907  ###### `control_name`
L7908-L7913  ###### `control_ids`
L7914-L7919  ###### `factory_variables`
L7920-L7925  ###### `max_children_size`
L7926-L7927  ##### Usage
L7928-L7968  ###### Using `control_name`:
L7969-L8022  ###### Using `control_ids`:
L8023-L8048  ###### Factory (Extra):
L8049-L8052  #### Grids
L8053-L8054  ##### Key properties
L8055-L8060  ###### `grid_dimensions`
L8061-L8066  ###### `grid_dimension_binding`
L8067-L8072  ###### `grid_item_template`
L8073-L8078  ###### `grid_rescaling_type`
L8079-L8084  ###### `maximum_grid_items`
L8085-L8092  ###### `grid_position`
L8093-L8096  ##### Usage
L8097-L8120  ###### Using `grid_dimensions`:
L8121-L8158  ###### Overriding `#maximum_grid_items`:
L8159-L8162  ##### Grid Position
L8163-L8210  ###### Usage
L8211-L8217  #### Useful Information
L8218-L8219  ### Modifying Server Forms
L8220-L8227  #### Introduction
L8228-L8441  ##### Action Form
L8442-L8662  ##### Modal Forms
L8663-L8666  ### Preserving Title Texts
L8667-L8674  #### Overview
L8675-L8678  #### The Reusable Component
L8679-L8726  ##### The Code
L8727-L8730  ##### How It Works
L8731-L8748  ###### The `data_control` Logic
L8749-L8756  ###### The `preserved_title_display` Binding

---
Generado automaticamente desde `JSON_UI_ALL_IN_ONE.md`. Si el documento cambia, regenerar este indice.
