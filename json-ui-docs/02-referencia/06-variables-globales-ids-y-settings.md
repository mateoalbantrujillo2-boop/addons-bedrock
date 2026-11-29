# Referencia: Variables Globales, Button IDs, Hyperlinks y Settings

> Catálogo de variables globales (`$...`), enlaces hardcoded, `Hardcoded Button IDs` por pantalla y controles de `Settings` (sliders, toggles y text boxes).

## Global Variables

| Variable | Note |
| --- | --- |
| $store_disabled |  |
| $game_pad | There's a controller connected to the device |
| $mouse | There's a mouse connected to the device |
| $touch |  |
| $trial | It's in the trial version of the game |
| $build_platform_UWP |  |
| $win10_edition |  |
| $ignore_add_servers |  |
| $disable_gamertag_controls |  |
| $console_edition |  |
| $osx_edition |  |
| $pocket_edition |  |
| $education_edition |  |
| $world_archive_support |  |
| $file_picking_supported |  |
| $desktop_screen | If the classic UI is selected |
| $pocket_screen | If the pocket UI is selected |
| $is_holographic |  |
| $gear_vr |  |
| $oculus_rift |  |
| $is_living_room_mode |  |
| $is_reality_mode |  |
| $realms_beta |  |
| $fire_tv |  |
| $is_ios |  |
| $apple_tv |  |
| $is_windows_10_mobile |  |
| $image_picking_not_supported |  |
| $pre_release |  |
| $ios |  |
| $is_console |  |
| $can_quit |  |
| $is_settopbox |  |
| $microsoft_os |  |
| $apple_os |  |
| $google_os |  |
| $nx_os |  |
| $horizontal_safezone_size |  |
| $vertical_safezone_size |  |
| $can_splitscreen |  |
| $is_secondary_client |  |
| $multiplayer_requires_live_gold |  |
| $xbox_one |  |
| $is_pregame | If it's a out-game screen. It's in-game when you are playing in a world, server or realms |
| $is_win10_arm |  |
| $vibration_supported |  |
| $is_mobile_vr |  |
| $is_xboxlive_enabled |  |
| $device_must_be_removed_for_xbl_signin |  |
| $is_publish | It's public and not a developer version |
| $is_desktop |  |
| $is_ps4 |  |
| $is_on_3p_server |  |
| $ignore_3rd_party_servers |  |
| $is_berwick |  |

## Hardcoded Hyperlinks

`#hyperlink` doesn't allow custom urls. These are the ones that will work:

-   `http://education.minecraft.net/eula`
-   `http://pocketbeta.minecraft.net/p/how-to-join-and-leave-beta.html`
-   `http://aka.ms/minecraftrealmsfb`
-   `http://aka.ms/minecraftrealmsterms`
-   `http://aka.ms/minecraftfb`
-   `http://aka.ms/minecraftedusupport`
-   `https://aka.ms/blockxboxmessages`
-   `http://aka.ms/minecraftfbbeta`
-   `https://minecraft.net/attribution`
-   `http://aka.ms/mcedulogs`
-   `https://minecraft.net/licensed-content/`
-   `https://education.minecraft.net/eula`
-   `https://aka.ms/mcedulogs`
-   `https://aka.ms/minecraftrealmsterms`
-   `https://aka.ms/minecraftfb`
-   `https://aka.ms/minecraftfbbeta`
-   `https://aka.ms/minecraftedusupport`
-   `https://itunes.apple.com/us/app/minecraft/id479516143?mt=8`
-   `https://account.xbox.com/Settings`
-   `https://aka.ms/meeterms`
-   `https://aka.ms/privacy`
-   `https://aka.ms/MCBanned`
-   `https://aka.ms/MCMultiplayerHelp`
-   `https://aka.ms/meeeula`
-   `https://aka.ms/mee_privacy`
-   `https://www.minecraft.net/attribution/?hideChrome`
-   `https://aka.ms/switchattribution`
-   `https://www.minecraft.net/licensed-content/?hideChrome`
-   `https://aka.ms/switchcontent`
-   `https://social.xbox.com/changegamertag`

## Hardcoded Button IDs

Some of them only work in specific screens.

### Buttons IDs:

-   `button.menu_exit`
-   `button.menu_cancel` (`Escape` key or Controller `B`)
-   `button.menu_inventory_cancel` (`Open Inventory` keybinding)
-   `button.menu_ok` (`Enter` key)
-   `button.menu_select` (Mouse click)
-   `button.controller_select` (Controller `X`)
-   `button.menu_secondary_select`
-   `button.controller_secondary_select`
-   `button.controller_secondary_select_left`
-   `button.controller_secondary_select_right` (Controller `R3`)
-   `button.controller_start`
-   `button.menu_up` (`Arrow Up` key)
-   `button.menu_down` (`Arrow Down` key)
-   `button.menu_left` (`Arrow Left` key)
-   `button.menu_right` (`Arrow Right` key)
-   `button.menu_tab_left` (`Menu Tab Left` keybinding or Controller `Left Bumper`)
-   `button.menu_tab_right` (`Menu Tab Right` keybinding or Controller `Right Bumper`)
-   `button.menu_alternate_tab_left`
-   `button.menu_alternate_tab_right`
-   `button.menu_autocomplete` (Uses `Tab` key)
-   `button.menu_autocomplete_back`
-   `button.controller_autocomplete`
-   `button.controller_autocomplete_back`
-   `button.menu_textedit_up` (Uses `Arrow Up` key)
-   `button.menu_textedit_down` (Uses `Arrow Down` key)
-   `button.controller_textedit_up`
-   `button.controller_textedit_down`
-   `button.menu_auto_place`
-   `button.menu_inventory_drop` (`Drop Item` keybinding)
-   `button.menu_inventory_drop_all` (`Drop Item` + `Control` key)
-   `button.menu_clear`
-   `button.chat` (`Open Chat` keybinding)
-   `button.mobeffects` (`Mob Effects` keybinding)
-   `key.emote` (`Emote` keybinding)
-   `button.slot1` (Emote Wheel) (`1` key)
-   `button.slot2` (Emote Wheel) (`2` key)
-   `button.slot3` (Emote Wheel) (`3` key)
-   `button.slot4` (Emote Wheel) (`4` key)
-   `button.slot5` (Emote Wheel) (`5` key)
-   `button.slot6` (Emote Wheel) (`6` key)
-   `button.inventory_right` (`Mouse Wheel Up`)
-   `button.inventory_left` (`Mouse Wheel Down`)
-   `button.scoreboard`
-   `button.hide_gui` (`F1` key)
-   `button.hide_tooltips`
-   `button.hide_paperdoll`
-   `button.slot0`
-   `button.slot1` (`1` key)
-   `button.slot2` (`2` key)
-   `button.slot3` (`3` key)
-   `button.slot4` (`4` key)
-   `button.slot5` (`5` key)
-   `button.slot6` (`6` key)
-   `button.slot7` (`7` key)
-   `button.slot8` (`8` key)
-   `button.slot9` (`9` key)
-   `button.menu_vr_realign`
-   `any` (literally the name of it)

### Specific Screen Button IDs:

#### Settings (`ui/settings_screen.json`)

-   `button.open_content_log_history`
-   `button.clear_content_log_files`
-   `button.clear_msa_token_button`
-   `button.terms_and_conditions_popup`
-   `button.credits`
-   `button.unlink_msa`
-   `button.attribute_popup`
-   `button.licensed_content`
-   `button.font_license`
-   `button.tos_hyperlink`
-   `button.privpol_hyperlink`
-   `button.tos_popup`
-   `button.privpol_popup`
-   `button.binding_button`
-   `button.reset_binding`
-   `button.reset_keyboard_bindings`
-   `button.view_account_errors`

#### Book (`ui/book_screen.json`)

-   `button.prev_page`
-   `button.next_page`
-   `button.book_exit`

#### Chat (`ui/chat_screen.json`)

-   `button.send`
-   `button.chat_autocomplete`
-   `button.chat_autocomplete_back`
-   `button.chat_previous_message`
-   `button.chat_next_message`
-   `button.chat_menu_cancel`

#### Command Block (`ui/command_block_screen.json`)

-   `command_block.input_minimize`
-   `button.chat_autocomplete`
-   `button.chat_autocomplete_back`

#### Comment (`ui/comment_screen.json`)

-   `button.comment_options_close`
-   `button.comment_feed_options_close`
-   `button.close_comments`
-   `button.comment_next_button`
-   `button.comment_prev_button`

#### Credits (`ui/credits_screen.json`)

-   `button.show_skip`

#### Death Menu (`ui/death_screen.json`)

-   `button.respawn_button`
-   `button.main_menu_button`

#### Emote Wheel (`ui/emote_screen_wheel.json`)

-   `button.rebind_mode`
-   `button.dressing_room`
-   `button.emote_selected`
-   `button.select_emote_slot_0`
-   `button.select_emote_slot_1`
-   `button.select_emote_slot_2`
-   `button.select_emote_slot_3`
-   `button.select_emote_slot_4`
-   `button.select_emote_slot_5`
-   `button.iterate_selection_left`
-   `button.iterate_selection_right`

#### Feed (`ui/feed_screen.json`)

-   `button.feed_image`
-   `button.newpost`
-   `button.add_screenshot`
-   `button.feed_comment`
-   `button.feed_prev_button`
-   `button.feed_next_button`
-   `button.feed_new_post_close`
-   `button.feed_options_close`
-   `button.close_feed`

#### Game Menu (`ui/pause_screen.json`)

-   `button.to_profile_or_skins_screen`
-   `button.player_profile_card`
-   `button.menu_continue`
-   `button.menu_server_store`
-   `button.screenshot`
-   `button.menu_how_to_play`
-   `button.menu_feedback`
-   `button.menu_permission`
-   `button.menu_invite_players`
-   `button.menu_quit`
-   `button.menu_feed`
-   `button.pause_focus_filler`

#### In Bed (`ui/in_bed_screen.json`)

-   `button.wake_up_button`

#### Invite (`ui/invite_screen.json`)

-   `button.add_friend`
-   `button.add_member`
-   `button.send_invites`

#### Manage Feed (`ui/manage_feed_screen.json`)

-   `button.manage_feed_prev_button`
-   `button.manage_feed_next_button`
-   `button.manage_feed_ignore`
-   `button.manage_feed_delete`
-   `button.close_manage_feed`

#### Anvil (`ui/anvil_screen.json`)

-   `button.anvil_take_all_place_all`
-   `button.anvil_coalesce_stack`

#### Cartography Table (`ui/cartography_screen.json`)

-   `button.cartography_result_take_all_place_all`

#### Enchanting Table (`ui/enchanting_table_screen.json`)

-   `button.enchant`

#### Grindstone (`ui/grindstone_screen.json`)

-   `button.grindstone_take_all_place_all`
-   `button.grindstone_coalesce_stack`

#### Loom (`ui/loom_screen.json`)

-   `button.loom_result_take_all_place_all`
-   `button.pattern_select`

#### Villager Trade (`ui/trade_screen.json`)

-   `button.cycle_recipe_left`
-   `button.cycle_recipe_right`
-   `button.trade_take_all_place_all`
-   `button.trade_take_half_place_one`
-   `button.trade_coalesce_stack`

#### Play (`ui/play_screen.json`)

-   `button.menu_sign_in_to_view_realms`
-   `button.menu_realms_world_item_edit`
-   `button.menu_realms_feed`
-   `button.menu_realms_world_item_remove`
-   `button.menu_network_world_item`
-   `button.menu_network_server_world_edit`
-   `button.connect_to_third_party_server`
-   `button.view_third_party_server_offers`
-   `button.description_read_toggle`
-   `button.news_read_toggle`
-   `button.local_world_upload`
-   `button.menu_start_local_world`
-   `button.convert_legacy_world`
-   `button.menu_local_world_item_edit`
-   `button.menu_legacy_world_item_delete`
-   `button.import_beta_retail_local_world`
-   `button.import_beta_retail_legacy_world`
-   `button.menu_network_add_friend`
-   `button.menu_network_join_by_code`
-   `button.menu_quick_play`
-   `button.new_world_upload`
-   `button.menu_local_world_create`
-   `button.create_on_realms_button`
-   `button.archived_world_upload`
-   `button.menu_import_level`
-   `button.menu_sync_legacy_worlds`
-   `button.realms_warning_more_info`
-   `button.menu_realm_world_trial`
-   `button.menu_realm_nintendo_first_realm_purchase_button`
-   `button.no_local_worlds_launch_help`
-   `button.menu_network_join_by_code_popup_join`
-   `button.join_server_anyway`
-   `button.cancel_join_server`

### Others

-   `button.try_menu_exit`
-   `button.close_dialog`
-   `button.menu_play`
-   `$play_button_target` (**hardcoded**)
-   `button.menu_store`
-   `button.menu_achievements`
-   `button.menu_settings`
-   `button.signin`
-   `button.menu_skins`
-   `button.to_profile_screen`
-   `button.menu_courses`
-   `button.menu_tutorial`
-   `button.featured_world`
-   `button.switch_accounts`
-   `button.launch_editions`
-   `button.edu_feedback`
-   `button.edu_resources`
-   `button.menu_buy_game`
-   `button.menu_invite_notification`
-   `button.search`
-   `button.hotbar_inventory_button`
-   `button.select_offer`
-   `button.action_button`
-   `button.create_realm`
-   `button.switch_accounts`
-   `button.hotbar_select`
-   `button.hotbar_ok`
-   `button.slot_pressed`
-   `button.hotbar_inventory_left`
-   `button.hotbar_inventory_right`
-   `button.hide_gui_all`
-   `button.hide_tooltips_hud`
-   `button.hide_paperdoll_hud`
-   `button.slot_1`
-   `button.slot_2`
-   `button.slot_3`
-   `button.slot_4`
-   `button.slot_5`
-   `button.slot_6`
-   `button.slot_7`
-   `button.slot_8`
-   `button.slot_9`
-   `button.slot_0`
-   `button.chat`
-   `button.menu_continue`
-   `user_confirm_dialog.escape`
-   `user_confirm_dialog.left_button`
-   `user_confirm_dialog.middle_button`
-   `user_confirm_dialog.rightcancel_button`
-   `button.view_skin`
-   `button.delete_action`
-   `button.exit_student`
-   `button.play_video`
-   `button.menu_store_error`
-   `button.left_panel_tab_increment`
-   `button.left_panel_tab_decrement`
-   `button.right_panel_tab_increment`
-   `button.right_panel_tab_decrement`
-   `button.layout_increment`
-   `button.layout_decrement`
-   `button.is_hovered`
-   `button.container_take_all_place_all`
-   `button.container_take_half_place_one`
-   `button.container_auto_place`
-   `button.coalesce_stack`
-   `button.shape_drawing`
-   `button.destroy_selection`
-   `button.clear_selected_recipe`
-   `button.clear_hotbar_or_remove_one`
-   `button.clear_hotbar_or_drop`
-   `button.container_reset_held`
-   `button.container_auto_place`
-   `button.container_slot_hovered`
-   `button.button_hovered`
-   `button.shift_pane_focus`
-   `button.focus_left`
-   `button.focus_right`
-   `button.filter_toggle_hovered`
-   `button.drop_one`
-   `button.cursor_drop_one`
-   `button.drop_all`
-   `button.cursor_drop_all`
-   `button.search_bar_clear`
-   `button.search_bar_selected`
-   `button.search_bar_deselected`
-   `button.menu_leave_screen`
-   `button.turn_doll`
-   `button.select_skin`
-   `button.skin_hovered`
-   `button.skin_unhovered`
-   `button.leave`
-   `button.leave_on_device`
-   `button.text_edit_box_selected`
-   `button.text_edit_box_deselected`
-   `button.text_edit_box_hovered`
-   `button.text_edit_box_clear`
-   `button.help`
-   `button.menu_open_uri`
-   `button.no_interaction`
-   `button.copy_to_clipboard`
-   ...

## Settings

### Sliders

| Name | Slider Name | Value Binding Name | TTS Value (`tts_value_changed`) | Slider Text | Enabled Binding Name |
| --- | --- | --- | --- | --- | --- |
| Brightness | `gamma` | `#gamma` | `#gamma_text_value` | `#gamma_slider_label` | `#gamma_enabled` |
| Brightness (VR) | `vr_gamma` | `#vr_gamma` | `#vr_gamma_text_value` | `#vr_gamma_slider_label` | `#vr_gamma_enabled` |
| HUD Opacity | `interface_opacity` | `#interface_opacity` | `#interface_opacity_text_value` | `#interface_opacity_slider_label` | `#interface_opacity_enabled` |
| HUD Opacity (Splitscreen) | `splitscreen_interface_opacity` | `#splitscreen_interface_opacity` | `#interface_opacity_text_value` | `#splitscreen_interface_opacity_slider_label` | `#splitscreen_interface_opacity_enabled` |
| Field of View | `field_of_view` | `#field_of_view` | `#field_of_view_text_value` | `#field_of_view_slider_label` | `#field_of_view_enabled` |

### Toggles

| Name | Toggle Name | State Binding Name | Enabled Binding Name |
| --- | --- | --- | --- |
| Invert Y Axis (Mouse) | `keyboard_mouse_invert_y_axis` | `#keyboard_mouse_invert_y_axis` | `#keyboard_mouse_invert_y_axis_enabled` |
| Auto Jump (Mouse) | `keyboard_mouse_autojump` | `#keyboard_mouse_autojump` | `#keyboard_mouse_autojump_enabled` |
| Show Full Keyboard Options | `keyboard_show_full_keyboard_options` | `#keyboard_show_full_keyboard_options` | `#keyboard_show_full_keyboard_options_enabled` |
| Hide Keyboard Tooltips | `hide_keyboard_tooltips` | `#hide_keyboard_tooltips` | `#hide_keyboard_tooltips_enabled` |
| Content File Log | `content_log_file` | `#content_log_file` | `#content_log_file_enabled` |
| Content Gui Log | `content_log_gui` | `#content_log_gui` | `#content_log_gui_enabled` |
| Use SSO | `ad_use_single_sign_on` | `#ad_use_single_sign_on` |  |
| Auto Update OFF | `#auto_update_mode_off` | `#auto_update_mode_off` |  |
| Auto Update ON with Cellular | `#auto_update_mode_on_with_cellular` | `#auto_update_mode_on_with_cellular` |  |
| Auto Update on WiFi Only | `#auto_update_mode_on_wifi_only` | `#auto_update_mode_on_wifi_only` |  |
| Auto Update Enabled | `auto_update_enabled` | `#auto_update_enabled` |  |
| Cross Platform Enabled | `crossplatform_toggle` | `#crossplatform_toggle` | `#crossplatform_toggle_enabled` |
| Allow Cellular Data | `allow_cellular_data` | `#allow_cellular_data` | `#allow_cellular_data_enabled` |
| Websocket Encryption | `websocket_encryption` | `#websocket_encryption` | `#websocket_encryption_enabled` |
| Only Trusted Skins Allowed | `only_trusted_skins_allowed` | `#only_trusted_skins_allowed` | `#only_trusted_skins_allowed_enabled` |
| Storage Location External | `#storage_location_radio_external` | `#storage_location_radio_external` | `#file_storage_location_enabled` |
| Storage Location App | `#storage_location_radio_package` | `#storage_location_radio_package` | `#file_storage_location_enabled` |
| First Person Perspective | `#thirdperson_radio_first` | `#thirdperson_radio_first` | `#third_person_dropdown_enabled` |
| Third Person Back Perspective | `#thirdperson_radio_third_back` | `#thirdperson_radio_third_back` | `#third_person_dropdown_enabled` |
| Third Person Front Perspective | `#thirdperson_radio_third_front` | `#thirdperson_radio_third_front` | `#third_person_dropdown_enabled` |
| Fullscreen | `full_screen` | `#full_screen` | `#full_screen_enabled` |
| Hide Hand | `hide_hand` | `#hide_hand` | `#hide_hand_enabled` |
| Hide Hand (VR) | `vr_hide_hand` | `#vr_hide_hand` | `#vr_hide_hand_enabled` |
| Hide Paperdoll | `hide_paperdoll` | `#hide_paperdoll` | `#hide_paperdoll_enabled` |
| Hide HUD | `hide_hud` | `#hide_hud` | `#hide_hud_enabled` |
| Hide HUD (VR) | `vr_hide_hud` | `#vr_hide_hud` | `#vr_hide_hud_enabled` |
| Screen Animations | `screen_animations` | `#screen_animations` | `#screen_animations_enabled` |
| Split Screen Horizontally | `#split_screen_radio_horizontal` | `#split_screen_radio_horizontal` | `#split_screen_dropdown_enabled` |
| Split Screen Vertically | `#split_screen_radio_vertical` | `#split_screen_radio_vertical` | `#split_screen_dropdown_enabled` |
| Show Auto Save Icon | `show_auto_save_icon` | `#show_auto_save_icon` | `#show_auto_save_icon_enabled` |
| Outline Selection | `classic_box_selection` | `#classic_box_selection` | `#classic_box_selection_enabled` |
| Outline Selection (VR) | `vr_classic_box_selection` | `#vr_classic_box_selection` | `#vr_classic_box_selection_enabled` |
| Show Players Names Ingame | `ingame_player_names` | `#ingame_player_names` | `#ingame_player_names_enabled` |
| Show Players Names Ingame (Splitscreen) | `splitscreen_ingame_player_names` | `#splitscreen_ingame_player_names` | `#splitscreen_ingame_player_names_enabled` |
| View Bobbing | `view_bobbing` | `#view_bobbing` | `#view_bobbing_enabled` |
| Camera Shake | `camera_shake` | `#camera_shake` | `#camera_shake_enabled` |
| Fancy Leaves | `transparent_leaves` | `#transparent_leaves` | `#transparent_leaves_enabled` |
| Fancy Leaves (VR) | `vr_transparent_leaves` | `#vr_transparent_leaves` | `#vr_transparent_leaves_enabled` |
| Fancy Bubbles | `bubble_particles` | `#bubble_particles` | `#bubble_particles_enabled` |
| Render Clouds | `render_clouds` | `#render_clouds` | `#render_clouds_enabled` |
| Fancy Clouds | `fancy_skies` | `#fancy_skies` | `#fancy_skies_enabled` |
| Smooth Lighting | `smooth_lighting` | `#smooth_lighting` | `#smooth_lighting_enabled` |
| Smooth Lighting (VR) | `graphics_toggle` | `#graphics_toggle` | `#graphics_toggle_enabled` |
| Graphics | `graphics_toggle` | `#graphics_toggle` | `#graphics_toggle_enabled` |
| Field of View | `field_of_view_toggle` | `#field_of_view_toggle` | `#field_of_view_toggle_enabled` |
| Classic UI Profile | `#ui_profile_radio_classic` | `#ui_profile_radio_classic` | `#ui_profile_dropdown_enabled` |
| Pocket UI Profile | `#ui_profile_radio_pocket` | `#ui_profile_radio_pocket` | `#ui_profile_dropdown_enabled` |
| Texel Anti-Aliasing | `texel_aa` | `#texel_aa` | `#texel_aa_enabled` |
| 3D Rendering (VR) | `vr_3d_rendering` | `#vr_3d_rendering` | `#vr_3d_rendering_enabled` |
| Mirror Texture (VR) | `vr_mirror_texture` | `#vr_mirror_texture` | `#vr_mirror_texture_enabled` |
| Hand Pointer Visible (VR) | `vr_hand_pointer` | `#vr_hand_pointer` | `#vr_hand_pointer_enabled` |
| Hands Visible (VR) | `vr_hands_visible` | `#vr_hands_visible` | `#vr_hands_visible_enabled` |
| Enable Auto TTS | `enable_auto_text_to_speech` | `#enable_auto_text_to_speech` | `#enable_auto_text_to_speech_enabled` |
| Enable UI TTS | `enable_ui_text_to_speech` | `#enable_ui_text_to_speech` | `#enable_ui_text_to_speech_enabled` |
| Enable Chat TTS | `enable_chat_text_to_speech` | `#enable_chat_text_to_speech` | `#enable_chat_text_to_speech_enabled` |
| Enable Open Chat Message | `enable_open_chat_message` | `#enable_open_chat_message` | `#enable_open_chat_message_enabled` |
| Camera Shake | `camera_shake` | `#camera_shake` | `#camera_shake_enabled` |
| Languages (Collection) | `languages` | `#language_initial_selected` |  |

### Text Boxes

| Name | Text Box Name | State Binding Name | Enabled Binding Name | Visible Binding Name |
| --- | --- | --- | --- | --- |
| Name | `player_name_text_box` | `#player_name` | `#player_name_enabled` |  |
| Passcode | `script_debugger_passcode` | `#script_debugger_passcode` |  | `#script_debugger_passcode_visible` |
| Host | `script_debugger_host` | `#script_debugger_host` | `#script_debugger_attach_mode_connect` |  |
| Port | `script_debugger_port` | `#script_debugger_port` |  |  |
