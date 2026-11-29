# Referencia: Data Binding, Property Bag y Hardcoded Binding Names

> Propiedades de `Data Binding` y objetos del array `bindings`, referencia de `Property Bag` y catálogo completo de `#binding_names` hardcoded por pantalla.

## Data Binding

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| bindings | Vector of [binding object](#data-binding-array-object) |  | Bind and work with hardcoded values in the element |

### Data Binding Array Object

Data Binding allows to bind hardcoded values/variables to an element property.

| Property Name | Type | Default Value | Description |
| --- | :---: | :---: | --- |
| ignored | boolean | `false` | If binding should be ignored |
| binding_type | enum |  | Possible values: <br> `global` <br> `view` <br> `collection` <br> `collection_details` <br> `none` |
| binding_name | string |  | Stores the value of the data binding name or condition with it |
| binding_name_override | string |  | Name of the UI element property that will apply the stored value in `binding_name` |
| binding_collection_name | string |  | Name of the collection of items to be used |
| binding_collection_prefix | string |  |  |
| binding_condition | enum |  | Condition for the data binding to happen. <br> Possible values: <br> `always` <br> `always_when_visible` <br> `visible` <br> `once` <br> `none` <br> `visibility_changed` |
| source_control_name | string |  | Name of the UI element to observe its property values |
| source_property_name | string |  | Store the value of the property value of the UI element referred in `source_control_name` |
| target_property_name | string |  | The UI element property that the stored value in `source_property_name` will be applied to |
| resolve_sibling_scope | boolean |  | If `true`, only allows the selection of a sibling element in the same control and blocks all the control names outside the sibling scope, for `source_control_name`. If both sibling and parent have the same name, the parent is given priority even if `true`. |

## Property Bag

| Name | Type | Requirements | Description |
| --- | :---: | --- | --- |
| #filtered_light_multiplier | float | type[custom] <br> renderer[inventory_item_renderer] |  |
| #banner_patterns | string | type[custom] <br> renderer[inventory_item_renderer] |  |
| #banner_colors | string | type[custom] <br> renderer[inventory_item_renderer] |  |
| #item_id_aux | int | type[custom] <br> renderer[inventory_item_renderer] |  |
| #item_custom_color | int | type[custom] <br> renderer[inventory_item_renderer] |  |
| #disabled_filter_visible | boolean | type[custom] <br> renderer[inventory_item_renderer] |  |
| #item_pickup_time | float | type[custom] <br> renderer[inventory_item_renderer] |  |
| #look_at_cursor | boolean | type[custom] <br> renderer[hud_player_renderer] |  |
| entity_type | enum | type[custom] <br> renderer[paper_doll_renderer] | Possible values: <br> `player` <br> `npc` |
| #skin_idx | int | type[custom] <br> renderer[paper_doll_renderer] |  |
| #player_uuid | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #skin_rotation | boolean | type[custom] <br> renderer[paper_doll_renderer] |  |
| #custom_rot_y | float | type[custom] <br> renderer[paper_doll_renderer] |  |
| #gesture_delta_source | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #gesture_mouse_delta_x | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #pack_id | int | type[custom] <br> renderer[paper_doll_renderer] |  |
| #force_skin_update | string | type[custom] <br> renderer[paper_doll_renderer] |  |
| #progress_bar_visible | boolean | type[custom] <br> renderer[paper_doll_renderer] |  |
| #progress_bar_total_amount | float | type[custom] <br> renderer[progress_bar_renderer] |  |
| #progress_bar_current_amount | float | type[custom] <br> renderer[progress_bar_renderer] |  |
| is_durability | boolean | type[custom] <br> renderer[progress_bar_renderer] |  |
| round_value | boolean | type[custom] <br> renderer[progress_bar_renderer] |  |
| #hover_text | string | type[custom] <br> renderer[hover_text_renderer] |  |
| #open | boolean | type[custom] <br> renderer[enchanting_book_renderer] |  |
| flying_item_count | int | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_id_aux | int | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_custom_color | int | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_origin_position_x | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_origin_position_y | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_origin_scale | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_destination_position_x | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_destination_position_y | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_destination_scale | float | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_banner_patterns | string | type[custom] <br> renderer[flying_item_renderer] |  |
| flying_item_banner_colors | string | type[custom] <br> renderer[flying_item_renderer] |  |
| #use_heart_offset | boolean | type[custom] <br> renderer[armor_renderer] |  |
| opacity_override | float | type[custom] <br> renderer[vignette_renderer] |  |
| #playername | string | type[custom] <br> renderer[name_tag_renderer] |  |
| #x_padding | number | type[custom] <br> renderer[name_tag_renderer] |  |
| #entity_id | string or int | type[custom] <br> renderer[live_horse_renderer] |  |
| #hyperlink | string | type[button] |  |
| #anchored_offset_value_x | number | `use_anchored_offset` property |  |
| #anchored_offset_value_y | number | `use_anchored_offset` property |  |
| #size_binding_x | number | `use_anchored_offset` property |  |
| #size_binding_y | number | `use_anchored_offset` property |  |
| #has_focus | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #block_position | Vector [x, y, z] | type[custom] <br> renderer[3d_structure_renderer] |  |
| #top_right_block | Vector [x, y, z] | type[custom] <br> renderer[3d_structure_renderer] |  |
| #bottom_left_block | Vector [x, y, z] | type[custom] <br> renderer[3d_structure_renderer] |  |
| #include_entities | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #remove_blocks | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #include_players | boolean | type[custom] <br> renderer[3d_structure_renderer] |  |
| #slider_steps | number | type[slider] |  |
| #slider_value | number | type[slider] |  |
| #property_field | string | type[edit_box] |  |
| #hover_slice | int | type[selection_wheel] |  |
| #toggle_state | boolean | type[toggle] |  |
| #start_selected | boolean |  |  |
| #tts_dialog_title | string |  |  |
| #tts_dialog_body | string |  |  |
| force_update | boolean |  |  |
| #sub_command | string |  |  |
| #panel_title | string |  |  |
| #index | int |  |  |
| #collection_prefix | string |  |  |
| #collection_name | string |  |  |
| #visible | boolean |  |  |
| #common | Vector [r, g, b, a] |  |  |
| #uncommon | Vector [r, g, b, a] |  |  |
| #rare | Vector [r, g, b, a] |  |  |
| #epic | Vector [r, g, b, a] |  |  |
| #legendary | Vector [r, g, b, a] |  |  |
| reset_group | enum |  | Possible values: <br> `video` <br> `audio` <br> `accessibility` |
| #text | string |  |  |
| timer_duration | number |  |  |
| #should_host | boolean |  |  |
| is_local | boolean |  |  |
| #is_left | boolean |  |  |
| #is_skins | boolean |  |  |
| #is_featured | boolean |  |  |
| #image_name | string |  |  |
| #is_dropdown | boolean |  |  |
| #timer_field_count_to_show | number |  |  |
| #owned_incompatible_prompt_color | Vector [r, g, b] |  |  |
| #modal_title_text | string |  |  |
| #modal_label_text | string |  |  |
| #buttons_visible | boolean |  |  |
| #no_buttons_visible | boolean |  |  |
| #single_button_visible | boolean |  |  |
| #two_buttons_visible | boolean |  |  |
| is_fixed_inventory | boolean |  |  |
| experimental_radio_button_state | string |  |  |
| classic_radio_button_state | string |  |  |

## Hardcoded Binding Names

Some of them only work in specific screens.

### Screen specific:

#### Account Transfer Error (`ui/account_transfer_error_screen.json`)

-   `#error_title_text`
-   `#error_number_label`
-   `#error_number`
-   `#correlation_id_label`
-   `#correlation_id`

#### Add External Server (`ui/add_external_server_screen.json`)

-   `#play_button_enabled`
-   `#play_button_disabled`
-   `#save_button_enabled`
-   `#save_button_disabled`

#### Adhoc in Progress (`ui/adhoc_in_progress_screen.json`)

-   `#adhoc_title`

#### Authentication (`ui/authentication_screen.json`)

-   `#sign_in_visible`
-   `#sign_in_ios_visible`
-   `#sign_in_button_visible`
-   `#sign_in_ios_buttons_visible`
-   `#authentication_message`
-   `#confirm_button_enabled`
-   `#edu_store_visible`
-   `#edu_store_purchase_info`
-   `#asking_to_buy_visible`
-   `#confirming_purchase_visible`
-   `#demo_choice_visible`
-   `#eula_visible`
-   `#popup_text`
-   `#popup_message_student_text`
-   `#popup_message_student_visible`
-   `#generic_popup_link_visible`
-   `#trial_purchase_link_visible`
-   `#show_popup_dismiss_button`

#### Book (`ui/book_screen.json`)

-   `#screenshot_path`
-   `#is_photo_page`
-   `#is_text_page`
-   `#pick_grid_dimensions`
-   `#page_number`
-   `#title_text_box_item_name`
-   `#author_editable`
-   `#author_text_box_item_name`
-   `#editable`
-   `#viewing`
-   `#signing`
-   `#picking`
-   `#exporting`
-   `#page_visible`
-   `#pick_item_visible`
-   `#close_button_visible`
-   `#edit_controls_active`
-   `#finalize_button_enabled`

#### Braze (`ui/braze_screen.json`)

-   `#image_texture`

#### Bundle Purchase Warning (`ui/bundle_purchase_warning_screen.json`)

-   `#banner_visible`
-   `#offer_title`
-   `#keyart_path`
-   `#keyart_texture_file_system`

#### Chat (`ui/chat_screen.json`)

-   `#keyboard_being_use`
-   `#keyboard_button_focus_override_up`
-   `#keyboard_button_focus_override_down`
-   `#keyboard_button_visible`
-   `#send_button_visible`
-   `#send_button_accessibility_text`
-   `#chat_visible`
-   `#message_text_box_content`
-   `#text_edit_box_focus_override_up`
-   `#text_edit_box_focus_override_down`
-   `#auto_complete_item`
-   `#auto_complete_text`
-   `#get_grid_size`
-   `#chat_title_text`
-   `#chat_typeface_visible`

#### Choose Realm (`ui/choose_realm_screen.json`)

-   `#realms_grid_dimension`
-   `#world_button_focus_identifier`
-   `#ten_player_button_visible`
-   `#two_player_button_visible`
-   `#realms_world_player_count`
-   `#realms_game_online`
-   `#realms_game_unavailable`
-   `#realms_game_offline`

#### Coin Purchase (`ui/coin_purchase_screen.json`)

-   `#bonus_coins`
-   `#coins_without_bonus`
-   `#coin_offer_texture_name`
-   `#coin_offer_texture_file_system`
-   `#bonus_coins_visible`
-   `#price_text`
-   `#coins_required_for_purchase`
-   `#show_missing_coins`
-   `#coin_offer_size`
-   `#has_coin_offers`
-   `#coin_loading_visible`

#### Command Block (`ui/command_block_screen.json`)

-   `#maximized_input_visible`
-   `#block_type_icon_texture`
-   `#close_button_visible_binding_name`
-   `#command_impulse_mode`
-   `#command_chain_mode`
-   `#command_repeat_mode`
-   `#block_type_dropdown_toggle_label`
-   `#block_type_dropdown_label_color_binding`
-   `#block_type_dropdown_enabled`
-   `#command_conditional_mode`
-   `#command_unconditional_mode`
-   `#condition_dropdown_toggle_label`
-   `#condition_dropdown_enabled`
-   `#command_always_on_mode`
-   `#command_needs_redstone_mode`
-   `#redstone_dropdown_enabled`
-   `#command_hover_note`
-   `#execute_on_first_tick_enabled`
-   `#command_tick_delay`
-   `#command_text_edit`
-   `#command_output_text`
-   `#previous_block_type_text`
-   `#previous_block_type_text_color`
-   `#previous_condition_mode_text`
-   `#previous_redstone_mode_text`
-   `#minimize_button_visible_binding_name`

#### Comment (`ui/comment_screen.json`)

-   `#report_to_club_button_visible_feeditem`
-   `#report_to_enforcement_button_visible_feeditem`
-   `#delete_button_visible_feeditem`
-   `#report_to_club_button_visible_comment`
-   `#report_to_enforcement_button_visible_comment`
-   `#delete_button_visible_comment`
-   `#comment_buttons_visible`
-   `#feed_comment_page_collection_length`
-   `#comment_content`
-   `#is_author_linked_account`
-   `#content`
-   `#text_visible`
-   `#likes_and_comments`
-   `#screenshot_texture`
-   `#screenshot_texture_source`
-   `#textpost_content`
-   `#textpost_visible`
-   `#comment_text_box`
-   `#comment_platform_tag`
-   `#comment_gamertag`
-   `#likes_and_time_since_comment_post`
-   `#author_gamertag`
-   `#time_since_feed_post`
-   `#author_platform_tag`
-   `#author_gamertag`

#### Confirm MSA Unlink (`ui/confirm_msa_unlink_screen.json`)

-   `#unlink_warning_text`
-   `#unlink_consequences_acknowledged`
-   `#confirm_0`
-   `#confirm_0_enabled`
-   `#confirm_1`
-   `#confirm_1_enabled`
-   `#confirm_2`
-   `#confirm_2_enabled`
-   `#confirm_3`
-   `#confirm_3_enabled`

#### Content Log History (`ui/content_log_history_screen.json`)

-   `#content_log_text`
-   `#messages_size`

#### Create World Upsell (`ui/create_world_upsell.json`)

-   `#realm_button_text`
-   `#realm_trial_available`

#### Anvil (`ui/anvil_screen.json`)

-   `#cost_text`
-   `#cost_text_green`
-   `#cost_text_red`

#### Beacon (`ui/beacon_screen.json`)

-   `#supports_netherite`
-   `#extra_image_selection`

#### Brewing Stand (`ui/brewing_stand_screen.json`)

-   `#empty_bottle_image_visible`
-   `#empty_fuel_image_visible`
-   `#brewing_bubbles_ratio`
-   `#brewing_fuel_ratio`
-   `#brewing_arrow_ratio`

#### Cartography Table (`ui/cartography_screen.json`)

-   `#is_none_mode`
-   `#is_clone_mode`
-   `#is_rename_mode`
-   `#is_basic_map_mode`
-   `#is_locator_map_mode`
-   `#is_extend_mode`
-   `#is_locked_mode`
-   `#output_description`

#### Enchanting Table (`ui/enchanting_table_screen.json`)

-   `#selectable_dust_is_visible`
-   `#unselectable_dust_is_visible`
-   `#runes`
-   `#cost`
-   `#unselectable_button_visibility`
-   `#selectable_button_visibility`
-   `#show_selected_button_highlight`
-   `#active_enchant`
-   `#inactive_enchant`
-   `#input_item_id`
-   `#output_item_id`
-   `#enchant_hint`
-   `#player_level_color`
-   `#player_level_info`
-   `#enchant_error`

#### Furnace (`ui/furnace_screen.json`)

-   `#furnace_arrow_ratio`
-   `#furnace_flame_ratio`
-   `#output_name`

#### Horse (`ui/horse_screen.json`)

-   `#entity_id`
-   `#equip_grid_dimensions`
-   `#inv_grid_dimensions`
-   `#sadle_slot_centered`
-   `#has_saddle_slot`
-   `#has_armor_slot`
-   `#has_only_armor_slot`
-   `#has_only_carpet_slot`
-   `#has_armor_and_saddle_slot`
-   `#has_carpet_and_saddle_slot`
-   `#is_chested`
-   `#renderer_tab_toggle`
-   `#chest_tab_toggle`

#### Loom (`ui/loom_screen.json`)

-   `#pattern_cell_background_texture`
-   `#container_cell_background_texture`
-   `#empty_image_visible`
-   `#banner_patterns`
-   `#banner_colors`
-   `#pattern_selector_total_items`
-   `#result_patterns`
-   `#result_colors`
-   `#is_right_tab_loom`
-   `#is_left_tab_patterns`

#### Stonecutter (`ui/stonecutter_screen.json`)

-   `#stone_cell_background_texture`
-   `#container_cell_background_texture`
-   `#item_stack_count`
-   `#stone_selector_total_items`
-   `#has_input_item`
-   `#is_right_tab_stonecutter`
-   `#is_left_tab_stones`

#### Death (`ui/death_screen.json`)

-   `#death_reason_text`
-   `#respawn_visible`
-   `#quit_enabled`
-   `#quit_visible`
-   `#buttons_and_deathmessage_visible`

#### Villager Trade2 (`ui/trade2_screen.json`)

-   `#name_label`
-   `#trade_cell_background_texture`
-   `#trade_item_count`
-   `#single_slash_visible`
-   `#double_slash_visible`
-   `#second_trade_item_count`
-   `#trade_price_different`
-   `#trade_cross_out_visible`
-   `#padding_around_sell_item`
-   `#trade_possible`
-   `#trade_toggle_state`
-   `#trade_toggle_enabled`
-   `#trade_tier_total`
-   `#tier_name`
-   `#is_tier_unlocked`
-   `#is_left_tab_trade`
-   `#show_level`
-   `#tier_visible`
-   `#trade_selector_total`
-   `#has_second_buy_item`
-   `#exp_bar_visible`
-   `#exp_progress`
-   `#exp_possible_progress`
-   `#trade_details_button_1_visible`
-   `#trade_details_button_2_visible`
-   `#enchantment_details_button_visible`
-   `#item_valid`

### Value depends on the screen it is in:

-   `#title_text`
-   `#body_text`
-   `#hover_text`
-   `#cross_out_icon`
-   `#is_left_tab_inventory`
-   `#selected_hover_text`

### Others:

-   `#tts_dialog_body`
-   `#button_enabled`
-   `#using_touch`
-   `#close_button_visible`
