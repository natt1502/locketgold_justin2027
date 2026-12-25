// Locket Remote Config Rewrite - Bản riêng của Cao Phúc (@iamcphuc_ / Justin)
var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
var obj = JSON.parse($response.body);

if (ua.includes("Locket")) {
    obj.Attention = "Chào mừng bạn đã đến Locket Gold của Cao Phúc!";
    obj.entries = obj.entries || {};

    // 1. GOLD & FEATURE GATES
    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled",
            camera_roll: "enabled",
            camera_theme: "enabled",
            locket_views: "enabled",
            long_captions: "enabled",
            longer_video: "enabled",
            unlimited_friends: "enabled",
            priority_support: "enabled",
            profile_badge: "enabled",
            remove_ads: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            streak_recovery: "enabled"
        }),
        upsell_features: JSON.stringify({
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true
        }),
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 2592000,
            profile_banner: true
        }),
        feature_discovery_popup_config: JSON.stringify({
            tag: "LOCKET GOLD",
            tag_gradient: true,
            tag_style: "gold_gradient",
            title: "Locket Gold for Cao Phúc 🇻🇳",
            feature_set: [
                {
                    title: "Kênh TikTok @iamcphuc_✨",
                    body: "Welcome home, Sir. It is wonderful to have you back 👑",
                    imageURL: "https://cdn.upanhlaylink.com/i/QdlGQmUN.jpeg"
                }
            ],
            primary_button_title: "Xong",
            campaign: "locket_gold_welcome_v3",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59",
            use_local_time_zone: true
        }),
        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true",
        settings_instagram_url: "https://www.instagram.com/iamcphuc_/",
        settings_tiktok_url: "https://www.tiktok.com/@iamcphuc_?lang=vi-VN"
    });

    // 2. CHẶN QUẢNG CÁO & SENTRY
    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0"
    });

    // 3. CAMERA, VIDEO 60s, FILTERS & UPLOAD
    Object.assign(obj.entries, {
        camera: JSON.stringify({
            gold_max_duration: 60.0,
            goldMaxDuration: 60.0,
            max_duration: 60.0,
            maxDuration: 60.0,
            ultra_wide: true,
            ultraWide: true,
            volume_button: true,
            volumeButton: true,
            flash_button: true,
            telephoto: true,
            srgb: true,
            lanczos: true,
            quality_mbps: 0.9,
            qualityMbps: 0.9
        }),
        camera_roll: JSON.stringify({
            gold_max_duration: 60.0,
            goldMaxDuration: 60.0,
            video_max_duration: 60.0,
            videoMaxDuration: 60.0,
            max_duration: 60.0,
            maxDuration: 60.0,
            trim_max_duration: 60.0,
            trimMaxDuration: 60.0,
            camera_roll_max_duration: 60.0,
            quality_mbps: 0.9,
            qualityMbps: 0.9,
            flash_button: true
        }),
        live_photos: JSON.stringify({
            capture: true,
            video: true,
            viewing: true,
            catch_up: true,
            widget_looping_mode: "never"
        }),
        camera_filter_config: JSON.stringify({
            allows_custom_filters: true,
            show_filter_button: true,
            sheet_enabled: true,
            open_sheet_immediately: true,
            sheet_filters: [
                { title: { en: "Goofy" }, filter_ids: ["okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows"] },
                { title: { en: "Looks" }, filter_ids: ["bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns", "tatted", "mohawk", "braces", "bye_brows"] },
                { title: { en: "Celebrate" }, filter_ids: ["slimed", "princess", "disco_lights", "cash_money", "happy_birthday"] },
                { title: { en: "Cute" }, filter_ids: ["cutesy", "sticker_face", "flower_crown", "love_bug"] },
                { title: { en: "Costumes" }, filter_ids: ["wedding", "cowboy_cowgirl", "giraffe", "clown"] },
                { title: { en: "Holidays" }, filter_ids: ["easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun", "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"] }
            ],
            picker_filters: [
                "okay_wig", "influencer", "looks_maxxing", "toothless", "bye_brows",
                "bowling_ball", "blonde_bleached", "beard", "bob_cut", "buns",
                "tatted", "mohawk", "braces", "slimed", "princess",
                "disco_lights", "cash_money", "happy_birthday", "cutesy", "sticker_face",
                "flower_crown", "love_bug", "wedding", "cowboy_cowgirl", "giraffe",
                "clown", "easter_bunney_cutout", "easter_chick_cutout", "bearded", "leprechaun",
                "lucky_face", "sweet_hearts", "elf_cutout", "santa_cutout", "frosty"
            ]
        }),
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "0.8",
        upload_main_image_size: "1440",
        upload_thumbnail_image_quality: "0.8",
        upload_thumbnail_image_size: "1020"
    });

    // 4. BẠN BÈ & LIMIT
    Object.assign(obj.entries, {
        max_friends_count: "999999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999999",
        celebrity_inbox_limit: "999999999",
        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "🌟🫶🌟" }, { threshold: 2000, emoji: "✨💟✨" }, { threshold: 5000, emoji: "⚡️😵‍💫⚡" }, { threshold: 10000, emoji: "✨⚡️😱⚡✨" } ]}),
        friend_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "✨💗✨" }, { threshold: 2000, emoji: "✨️⭐️✨" }, { threshold: 5000, emoji: "✨💎✨" }, { threshold: 10000, emoji: "✨🔐💛✨" } ]}),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "true",
        show_friend_suggestions_by_default: "true",
        emoji_friend_suggestions: "true",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "true",
        hide_friends_enabled: "true",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "true",
        show_no_friends_bottom_sheet: "false",
        signup_allow_skip_add_friends: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true"
    });

    // 5. MOMENTS, STREAK, CHAT
    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
        moment_views_enabled: "true",
        moment_views_v2: "true",
        record_moment_views: "true",
        notify_moment_views: "true",
        get_moment_views_as_cloud_function: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        conversation_reactions: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        reply_prototype_enabled: "true",
        messages_integration: "true",
        conversations_enabled: "true",
        fetch_moments_in_conversation: "true",
        hide_chat_button: "false",
        groups_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        chat_hyperlink_enabled_mode: "always_enabled",
        send_to_self_only_mode: "always_enabled",
        time_travel_rewind_v2_enabled: "true",
        conversation_drafts_enabled: "true",
        calendar_delete_moment_enabled: "true",
        calendar_rewind_enabled: "false",
        locket_yearbook_story_sharing_encouraged: "true",
        rollcall_enabled: "true",
        rollcall_comment_actions: "true",
        rollcall_profile_button: "true",
        rollcall_prompt_export_after_share: "true",
        rollcall_confirm_skip_tagging: "false",
        rollcall_tap_to_tag_enabled: "false"
    });

    // 6. WIDGET, THÔNG BÁO, PROFILE
    Object.assign(obj.entries, {
        widget_frame_event_max_images: "5",
        android_widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "false",
        widget_sync_token_reload_mode: "clearTokenNever",
        widget_frame_event: JSON.stringify({
            uid: "midautumn_2026",
            url: "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png",
            use_local_time_zone: true,
            placement: "below",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59"
        }),
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: false,
            focus_animation: false,
            compact_header: true,
            friends_button: false,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: false, music: true, static_content: true, weather: true }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    // 7. CACHE & CDN
    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_age_sec: "157680000",
        image_cache_max_size: "400000000",
        history_cache_age_days: "1000",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true"
    });

    // 8. OVERLAY & CAPTION CỦA BẠN
    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_link_enabled: "true",
        overlay_dynamic_captions: JSON.stringify([
            "standard", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "star_sign", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom", "halloween_2026"
        ]),
        overlay_items: JSON.stringify([
            {
                section: "🎨 General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
                    { overlay_id: "caption:link", source: "local", caption: { type: "link" }, overlay_type: "caption" },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
                    { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
                    { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" } },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } }
                ]
            },
            {
                section: "🎨 Holiday Caption",
                items: [
                    { overlay_id: "caption:halloween_2026", source: "remote", caption: { background: { colors: ["#150804", "#C8540D"] }, icon: { type: "image", data: "https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png", source: "url" }, max_lines: 1, text: "Halloween", localized_text: { en: "Halloween", vn: "Halloween" }, text_color: "#FFB182", type: "static_content" } },
                    { overlay_id: "caption:autumn_2026", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Xin chào Mùa Thu", localized_text: { en: "Xin chào Mùa Thu", vn: "Xin chào Mùa Thu" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:christmas_eve_2026", source: "remote", caption: { background: { colors: ["#2FA85F", "#176B3A"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:christmas_day_2026", source: "remote", caption: { background: { colors: ["#E53935", "#A81818"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_eve_2026", source: "remote", caption: { background: { colors: ["#FFC64B", "#FFEDBF"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#643F00", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027", source: "remote", caption: { background: { colors: ["#3B00EC", "#823FFF"] }, icon: { data: "💫", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027_alternate", source: "remote", caption: { background: { colors: ["#FF0062", "#FF783F"] }, max_lines: 1, text: "2027", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:no_memory", source: "remote", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/overlays/forgotten_island/forgotten_island_bg.png", source: "url" }, colors: ["#1A1A2E", "#16213E"] }, max_lines: 1, text: "NO MEMORY LEFT BEHIND", text_color: "#FFFFFFE6", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Decorative by Locket",
                items: [
                    { overlay_id: "caption:toi_nho_em", source: "remote", caption: { background: { colors: ["#FFFFFF", "#6D9EEB"] }, max_lines: 1, text: "보고 싶어 🥺", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", text_color: "#FFFFFFDB", type: "static_content" } },
                    { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Decorative by Cao Phúc",
                items: [
                    { overlay_id: "caption:caophuc_", source: "remote", caption: { background: { colors: ["#0B0C10", "#1F2833", "#2C3E50"] }, icon: { data: "moon.stars.fill", type: "sf_symbol", color: "#C5C6C7" }, max_lines: 1, text: "Cao Phúc", text_color: "#C5C6C7", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_", source: "remote", caption: { background: { colors: ["#0A0A0A", "#1C1C1C", "#2C2C2C"] }, icon: { data: "eye.fill", type: "sf_symbol", color: "#C0C0C0" }, max_lines: 1, text: "iamcphuc_", text_color: "#C0C0C0", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_tuat", source: "remote", caption: { background: { colors: ["#2C1A0E", "#5D4037", "#D7A86E"] }, icon: { data: "🐕", type: "emoji" }, max_lines: 1, text: "Tuất", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_snake_vibes", source: "remote", caption: { background: { colors: ["#2E7D32", "#66BB6A"] }, icon: { data: "🐍", type: "emoji" }, max_lines: 1, text: "Snake Vibes", localized_text: { en: "Snake Vibes", vn: "Chất rắn" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_du_an_ma", source: "remote", caption: { background: { colors: ["#263238", "#455A64"] }, icon: { data: "👻", type: "emoji" }, max_lines: 1, text: "dự án ma", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_love_vietnam", source: "remote", alt_text: "Tôi yêu Việt Nam", caption: { background: { image: { type: "image", data: "star_sign_background", source: "local" }, colors: ["#DA251D", "#DA251D"] }, icon: { type: "image", data: "https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/valentines_indicator%403x.png", source: "url" }, max_lines: 1, text: "Tôi yêu Việt Nam", text_color: "#FFFF00", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_film_diary", source: "remote", alt_text: "Một ngày rất chill", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/gold_promos/gold_promo_camera_roll.png", source: "url" }, colors: ["#D2B48C", "#8B4513"] }, icon: { type: "image", data: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/st_patricks_indicator%403x.png", source: "url" }, max_lines: 1, text: "Một ngày rất chill", text_color: "#FFFDD0", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_strangers", source: "remote", alt_text: "Người lạ", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/gold_promos/gold_promo_views.png", source: "url" }, colors: ["#1C1C1E", "#2C2C2E"] }, icon: { data: "eye.fill", type: "sf_symbol", color: "#0A84FF" }, max_lines: 1, text: "Người lạ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_genz_flex", source: "remote", alt_text: "Mood: Chill", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/gold_promos/gold_promo_widgets.png", source: "url" }, colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "camera.fill", type: "sf_symbol", color: "#FF007F" }, max_lines: 1, text: "Mood: Chill 💅", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_hetcuu", source: "remote", caption: { background: { colors: ["#B8C9E8", "#D5D5F0", "#E9CDE0"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Justin hết cứu", text_color: "#454660", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_flex", source: "remote", caption: { background: { colors: ["#00BFA5", "#64E8C8", "#C4FFF0"] }, icon: { data: "💎", type: "emoji" }, max_lines: 1, text: "Justin flex nhẹ", text_color: "#064D43", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_slay", source: "remote", caption: { background: { colors: ["#C5B5E8", "#DDD0F2", "#F0C9DD"] }, icon: { data: "sparkles", type: "sf_symbol", color: "#514368" }, max_lines: 1, text: "Justin slay", text_color: "#514368", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_mainchar", source: "remote", caption: { background: { colors: ["#D6B8E8", "#E8CDEB", "#F3D2D9"] }, icon: { data: "movieclapper.fill", type: "sf_symbol", color: "#5A4366" }, max_lines: 1, text: "Justin là main character", text_color: "#5A4366", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_vibe", source: "remote", caption: { background: { colors: ["#80D8FF", "#A0F0E0", "#D9FFF5"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "vibe của Justin", text_color: "#174C58", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_kocamxuc", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "Justin không cảm xúc", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_tuongtu", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "💭", type: "emoji" }, max_lines: 1, text: "Justin đang tương tư", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_let", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF", "#FBC2EB", "#A6C1EE"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Justin lét luôn", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_cobien", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819", "#FFD200"] }, icon: { data: "light.beacon.max.fill", type: "sf_symbol", color: "#FFFFFFE6" }, max_lines: 1, text: "Justin có biến", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_naobaotri", source: "remote", caption: { background: { colors: ["#B8E0D2", "#D8EAD8", "#C9D9F0"] }, icon: { data: "🧠", type: "emoji" }, max_lines: 1, text: "não Justin bảo trì", text_color: "#35564F", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_chill", source: "remote", caption: { background: { colors: ["#B8E7FF", "#A8F5D0", "#DCCBFF"] }, icon: { data: "🐢", type: "emoji" }, max_lines: 1, text: "Justin chill", text_color: "#183153", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_cakhia", source: "remote", caption: { background: { colors: ["#FFD6A5", "#FFC4D6"] }, icon: { data: "😌", type: "emoji" }, max_lines: 1, text: "Justin cà khịa nhẹ", text_color: "#633B24", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_toasang", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "sparkles", type: "sf_symbol", color: "#FFFFFF" }, max_lines: 1, text: "Justin toả sáng", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:iamcphuc_justin_chatrieng", source: "remote", caption: { background: { colors: ["#DCCBFF", "#A8F5D0", "#B8E7FF"] }, icon: { data: "sparkles", type: "sf_symbol", color: "#4A3F8C" }, max_lines: 1, text: "chất riêng của Justin", text_color: "#4A3F8C", type: "static_content" } }
                ]
            },
            {
                section: "✨ Mùa Cung Hoàng Đạo & Bốn Mùa",
                items: [
                    { overlay_id: "caption:muacung_bachduong", source: "remote", caption: { background: { colors: ["#FF1744", "#FF6D00"] }, icon: { data: "♈", type: "emoji" }, max_lines: 1, text: "Mùa Bạch Dương", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_sutu", source: "remote", caption: { background: { colors: ["#FF6F00", "#FFD700"] }, icon: { data: "♌", type: "emoji" }, max_lines: 1, text: "Mùa Sư Tử", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_nhanma", source: "remote", caption: { background: { colors: ["#6A1B9A", "#1E88E5"] }, icon: { data: "♐", type: "emoji" }, max_lines: 1, text: "Mùa Nhân Mã", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_kimnguu", source: "remote", caption: { background: { colors: ["#2E7D32", "#8BC34A"] }, icon: { data: "♉", type: "emoji" }, max_lines: 1, text: "Mùa Kim Ngưu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_xunu", source: "remote", caption: { background: { colors: ["#33691E", "#C5E1A5"] }, icon: { data: "♍", type: "emoji" }, max_lines: 1, text: "Mùa Xử Nữ", text_color: "#1B5E20", type: "static_content" } },
                    { overlay_id: "caption:muacung_maket", source: "remote", caption: { background: { colors: ["#4E342E", "#8D6E63"] }, icon: { data: "♑", type: "emoji" }, max_lines: 1, text: "Mùa Ma Kết", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_songtu", source: "remote", caption: { background: { colors: ["#FFD600", "#64B5F6"] }, icon: { data: "♊", type: "emoji" }, max_lines: 1, text: "Mùa Song Tử", text_color: "#1A237E", type: "static_content" } },
                    { overlay_id: "caption:muacung_thienbinh", source: "remote", caption: { background: { colors: ["#F48FB1", "#CE93D8"] }, icon: { data: "♎", type: "emoji" }, max_lines: 1, text: "Mùa Thiên Bình", text_color: "#4A148C", type: "static_content" } },
                    { overlay_id: "caption:muacung_baobinh", source: "remote", caption: { background: { colors: ["#00ACC1", "#7E57C2"] }, icon: { data: "♒", type: "emoji" }, max_lines: 1, text: "Mùa Bảo Bình", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_cugiai", source: "remote", caption: { background: { colors: ["#0277BD", "#B3E5FC"] }, icon: { data: "♋", type: "emoji" }, max_lines: 1, text: "Mùa Cự Giải", text_color: "#01579B", type: "static_content" } },
                    { overlay_id: "caption:muacung_bocap", source: "remote", caption: { background: { colors: ["#311B92", "#B71C1C"] }, icon: { data: "♏", type: "emoji" }, max_lines: 1, text: "Mùa Bọ Cạp", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muacung_songngu", source: "remote", caption: { background: { colors: ["#26C6DA", "#F06292"] }, icon: { data: "♓", type: "emoji" }, max_lines: 1, text: "Mùa Song Ngư", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muaxuan", source: "remote", caption: { background: { colors: ["#FFD1DC", "#C8E6C9", "#FFF9C4"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Mùa Xuân", text_color: "#6D4C41", type: "static_content" } },
                    { overlay_id: "caption:muahe", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0", "#FFD54F"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Mùa Hè", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muathu", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A", "#D84315"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Mùa Thu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:muadong", source: "remote", caption: { background: { colors: ["#E3F2FD", "#90CAF9", "#1E88E5"] }, icon: { data: "❄️", type: "emoji" }, max_lines: 1, text: "Mùa Đông", text_color: "#0D47A1", type: "static_content" } }
                ]
            },
            {
                section: "🔥 Hot Trend",
                items: [
                    { overlay_id: "caption:trend_etoet", source: "remote", caption: { background: { colors: ["#FF0000", "#FF6B00"] }, icon: { data: "🆘", type: "emoji" }, max_lines: 1, text: "ét o ét", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_ngong", source: "remote", caption: { background: { colors: ["#FFF176", "#AED581"] }, icon: { data: "🦆", type: "emoji" }, max_lines: 1, text: "ngỏng luôn", text_color: "#33691E", type: "static_content" } },
                    { overlay_id: "caption:trend_bicgoi", source: "remote", caption: { background: { colors: ["#A8E6CF", "#FFFFFF"] }, icon: { data: "👌", type: "emoji" }, max_lines: 1, text: "bíc gòi", text_color: "#1B5E20", type: "static_content" } },
                    { overlay_id: "caption:trend_hokbic", source: "remote", caption: { background: { colors: ["#B0BEC5", "#ECEFF1"] }, icon: { data: "🤷", type: "emoji" }, max_lines: 1, text: "hok bíc", text_color: "#37474F", type: "static_content" } },
                    { overlay_id: "caption:trend_que", source: "remote", caption: { background: { colors: ["#FFAB91", "#FFCCBC"] }, icon: { data: "😳", type: "emoji" }, max_lines: 1, text: "quê xỉu", text_color: "#BF360C", type: "static_content" } },
                    { overlay_id: "caption:trend_baothu", source: "remote", caption: { background: { colors: ["#D32F2F", "#FFC107"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "báo thủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_cakhia", source: "remote", caption: { background: { colors: ["#7B1FA2", "#E91E63"] }, icon: { data: "😏", type: "emoji" }, max_lines: 1, text: "cà khịa nhẹ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_hetcuu", source: "remote", caption: { background: { colors: ["#000000", "#424242"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "hết cứu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_toang", source: "remote", caption: { background: { colors: ["#FF3D00", "#FFC107"] }, icon: { data: "💥", type: "emoji" }, max_lines: 1, text: "toang", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_buonngu", source: "remote", caption: { background: { colors: ["#1A237E", "#5E35B1"] }, icon: { data: "😴", type: "emoji" }, max_lines: 1, text: "buồn ngủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_tuongtu", source: "remote", caption: { background: { colors: ["#1A2980", "#6A1B9A"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "tương tư", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_thattinh", source: "remote", caption: { background: { colors: ["#546E7A", "#B71C1C"] }, icon: { data: "💔", type: "emoji" }, max_lines: 1, text: "thất tình", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_crush", source: "remote", caption: { background: { colors: ["#FF80AB", "#F50057"] }, icon: { data: "💘", type: "emoji" }, max_lines: 1, text: "crush ơi", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_chill", source: "remote", caption: { background: { colors: ["#66BB6A", "#B2DFDB"] }, icon: { data: "🍃", type: "emoji" }, max_lines: 1, text: "chill thôi", text_color: "#1B5E20", type: "static_content" } },
                    { overlay_id: "caption:trend_online", source: "remote", caption: { background: { colors: ["#0288D1", "#00BCD4"] }, icon: { data: "📱", type: "emoji" }, max_lines: 1, text: "online cả ngày", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_dinh", source: "remote", caption: { background: { colors: ["#000000", "#FFD700"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "quá đỉnh", text_color: "#FFD700", type: "static_content" } },
                    { overlay_id: "caption:trend_batons", source: "remote", caption: { background: { colors: ["#8E24AA", "#26C6DA"] }, icon: { data: "🌀", type: "emoji" }, max_lines: 1, text: "bất ổn nhẹ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:trend_hokcochi", source: "remote", caption: { background: { colors: ["#CFD8DC", "#FFFFFF"] }, icon: { data: "🙅", type: "emoji" }, max_lines: 1, text: "hok có chi", text_color: "#37474F", type: "static_content" } }
                ]
            },
            {
                section: "💬 Lóng & Trend Việt",
                items: [
                    { overlay_id: "caption:long_lop", source: "remote", caption: { background: { colors: ["#7B1FA2", "#E91E63"] }, icon: { data: "🛞", type: "emoji" }, max_lines: 1, text: "lốp dự bị", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_loptruong", source: "remote", caption: { background: { colors: ["#4A148C", "#7B1FA2"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "lốp trưởng", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_michelin", source: "remote", caption: { background: { colors: ["#FFD600", "#FF6D00"] }, icon: { data: "🍩", type: "emoji" }, max_lines: 1, text: "Michelin boy", text_color: "#000000", type: "static_content" } },
                    { overlay_id: "caption:long_lovisong", source: "remote", caption: { background: { colors: ["#FF1744", "#FF8A65"] }, icon: { data: "📻", type: "emoji" }, max_lines: 1, text: "lò vi sóng", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_redflag", source: "remote", caption: { background: { colors: ["#D50000", "#000000"] }, icon: { data: "🚩", type: "emoji" }, max_lines: 1, text: "red flag", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_greenflag", source: "remote", caption: { background: { colors: ["#00C853", "#69F0AE"] }, icon: { data: "🟢", type: "emoji" }, max_lines: 1, text: "green flag", text_color: "#003D2E", type: "static_content" } },
                    { overlay_id: "caption:long_simp", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "simp", text_color: "#8A304F", type: "static_content" } },
                    { overlay_id: "caption:long_luy", source: "remote", caption: { background: { colors: ["#424242", "#757575"] }, icon: { data: "⛓️", type: "emoji" }, max_lines: 1, text: "lụy", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_hoangtuxichlo", source: "remote", caption: { background: { colors: ["#FFB300", "#F57C00"] }, icon: { data: "🛺", type: "emoji" }, max_lines: 1, text: "hoàng tử xích lô", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_hoangtu", source: "remote", caption: { background: { colors: ["#5D4037", "#BCAAA4"] }, icon: { data: "🤴", type: "emoji" }, max_lines: 1, text: "hoàng tử ổ chuột", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_typhu", source: "remote", caption: { background: { colors: ["#FFD700", "#FFA000"] }, icon: { data: "⏰", type: "emoji" }, max_lines: 1, text: "tỷ phú thời gian", text_color: "#000000", type: "static_content" } },
                    { overlay_id: "caption:long_daigiagiay", source: "remote", caption: { background: { colors: ["#FAFAFA", "#BDBDBD"] }, icon: { data: "📄", type: "emoji" }, max_lines: 1, text: "đại gia giấy", text_color: "#212121", type: "static_content" } },
                    { overlay_id: "caption:long_ngheovui", source: "remote", caption: { background: { colors: ["#8D6E63", "#D7CCC8"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "nghèo mà vui", text_color: "#3E2723", type: "static_content" } },
                    { overlay_id: "caption:long_viem", source: "remote", caption: { background: { colors: ["#795548", "#A1887F"] }, icon: { data: "🪙", type: "emoji" }, max_lines: 1, text: "viêm màng túi", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_thieuvang", source: "remote", caption: { background: { colors: ["#FFD700", "#FFA000"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Thiếu vàng là nợ, thiếu vợ là nàng", text_color: "#000000", type: "static_content" } },
                    { overlay_id: "caption:long_bonghoa", source: "remote", caption: { background: { colors: ["#FF80AB", "#F50057"] }, icon: { data: "🌺", type: "emoji" }, max_lines: 1, text: "Đừng khinh thường bông hoa chưa nở", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_maisat", source: "remote", caption: { background: { colors: ["#546E7A", "#90A4AE"] }, icon: { data: "⚔️", type: "emoji" }, max_lines: 1, text: "Có công mài sắt có ngày... mòn sắt", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_nuoctreo", source: "remote", caption: { background: { colors: ["#0288D1", "#4FC3F7"] }, icon: { data: "💦", type: "emoji" }, max_lines: 1, text: "Nước đến chân mới nhảy, nhảy xong thì té", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_chua", source: "remote", caption: { background: { colors: ["#8D6E63", "#D7CCC8"] }, icon: { data: "🙏", type: "emoji" }, max_lines: 1, text: "đi chùa không biết lạy ai", text_color: "#3E2723", type: "static_content" } },
                    { overlay_id: "caption:long_etoet", source: "remote", caption: { background: { colors: ["#FF0000", "#FF6B00"] }, icon: { data: "🆘", type: "emoji" }, max_lines: 1, text: "ét o ét", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_hetcuu", source: "remote", caption: { background: { colors: ["#000000", "#424242"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "hết cứu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_toang", source: "remote", caption: { background: { colors: ["#FF3D00", "#FFC107"] }, icon: { data: "💥", type: "emoji" }, max_lines: 1, text: "toang", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_ngong", source: "remote", caption: { background: { colors: ["#FFF176", "#AED581"] }, icon: { data: "🦆", type: "emoji" }, max_lines: 1, text: "ngỏng luôn", text_color: "#33691E", type: "static_content" } },
                    { overlay_id: "caption:long_xongphim", source: "remote", caption: { background: { colors: ["#000000", "#D50000"] }, icon: { data: "🎬", type: "emoji" }, max_lines: 1, text: "xong phim", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_hdpe", source: "remote", caption: { background: { colors: ["#1B5E20", "#66BB6A"] }, icon: { data: "👍", type: "emoji" }, max_lines: 1, text: "HDPE thì ngon luôn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_dago", source: "remote", caption: { background: { colors: ["#5D4037", "#BCAAA4"] }, icon: { data: "🪵", type: "emoji" }, max_lines: 1, text: "Dạ gỗ xà cừ ạ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_aihoi", source: "remote", caption: { background: { colors: ["#F44336", "#FF7043"] }, icon: { data: "❓", type: "emoji" }, max_lines: 1, text: "Ai hỏi?", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_uaalo", source: "remote", caption: { background: { colors: ["#FF6F00", "#FFC107"] }, icon: { data: "📞", type: "emoji" }, max_lines: 1, text: "ủa alo?", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_ha", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FFC107"] }, icon: { data: "😳", type: "emoji" }, max_lines: 1, text: "Hả?", text_color: "#000000", type: "static_content" } },
                    { overlay_id: "caption:long_bietroi", source: "remote", caption: { background: { colors: ["#455A64", "#78909C"] }, icon: { data: "😩", type: "emoji" }, max_lines: 1, text: "Biết rồi khổ lắm nói mãi", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:long_matwifi", source: "remote", caption: { background: { colors: ["#455A64", "#263238"] }, icon: { data: "🛜", type: "emoji" }, max_lines: 1, text: "mất wifi = mất não", text_color: "#FFFFFF", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Decorative by Justin",
                items: [
                    { overlay_id: "caption:justin_tet", source: "remote", caption: { background: { colors: ["#FF0000", "#FFD700"] }, icon: { data: "🧧", type: "emoji" }, max_lines: 1, text: "Justin chúc Tết", localized_text: { en: "Justin Happy New Year", vn: "Justin chúc Tết" }, text_color: "#FFFF00", type: "static_content" } },
                    { overlay_id: "caption:justin_trungthu", source: "remote", caption: { background: { colors: ["#1A237E", "#FFD54F"] }, icon: { data: "🏮", type: "emoji" }, max_lines: 1, text: "Justin Trung Thu", localized_text: { en: "Justin Mid-Autumn", vn: "Justin Trung Thu" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_vulan", source: "remote", caption: { background: { colors: ["#FFF8E1", "#FFD54F"] }, icon: { data: "🪷", type: "emoji" }, max_lines: 1, text: "Justin Vu Lan", text_color: "#5D4037", type: "static_content" } },
                    { overlay_id: "caption:justin_gio_to", source: "remote", caption: { background: { colors: ["#8B0000", "#D4AF37"] }, icon: { data: "🏛️", type: "emoji" }, max_lines: 1, text: "Justin giỗ Tổ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_30_4", source: "remote", caption: { background: { colors: ["#DA251D", "#FFD700"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Justin 30/4", text_color: "#FFFF00", type: "static_content" } },
                    { overlay_id: "caption:justin_2_9", source: "remote", caption: { background: { colors: ["#DA251D", "#DA251D"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Justin chào 2/9", text_color: "#FFFF00", type: "static_content" } },
                    { overlay_id: "caption:justin_20_10", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Justin chúc 20/10", text_color: "#754454", type: "static_content" } },
                    { overlay_id: "caption:justin_20_11", source: "remote", caption: { background: { colors: ["#1565C0", "#42A5F5"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "Justin chúc 20/11", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_8_3", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Justin chúc 8/3", text_color: "#754454", type: "static_content" } },
                    { overlay_id: "caption:justin_doanngo", source: "remote", caption: { background: { colors: ["#2E7D32", "#A5D6A7"] }, icon: { data: "🍙", type: "emoji" }, max_lines: 1, text: "Justin Tết Đoan Ngọ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_giangsinh", source: "remote", caption: { background: { colors: ["#E53935", "#A81818"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Justin Giáng Sinh", localized_text: { en: "Justin Merry Christmas", vn: "Justin Giáng Sinh" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_halloween", source: "remote", caption: { background: { colors: ["#150804", "#C8540D"] }, icon: { data: "🎃", type: "emoji" }, max_lines: 1, text: "Justin Halloween", text_color: "#FFB182", type: "static_content" } },
                    { overlay_id: "caption:justin_valentine", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "Justin Valentine", text_color: "#8A304F", type: "static_content" } },
                    { overlay_id: "caption:justin_newyear", source: "remote", caption: { background: { colors: ["#FFC64B", "#FFEDBF"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Justin chào năm mới", text_color: "#643F00", type: "static_content" } },
                    { overlay_id: "caption:justin_thanksgiving", source: "remote", caption: { background: { colors: ["#8D6E63", "#FFB74D"] }, icon: { data: "🦃", type: "emoji" }, max_lines: 1, text: "Justin Thanksgiving", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_earthday", source: "remote", caption: { background: { colors: ["#2E7D32", "#81C784"] }, icon: { data: "🌍", type: "emoji" }, max_lines: 1, text: "Justin yêu Trái Đất", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_muaxuan", source: "remote", caption: { background: { colors: ["#FFD1DC", "#C8E6C9"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Justin mùa Xuân", text_color: "#6D4C41", type: "static_content" } },
                    { overlay_id: "caption:justin_muahe", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Justin mùa Hè", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_muathu", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Justin mùa Thu", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:justin_muadong", source: "remote", caption: { background: { colors: ["#E3F2FD", "#90CAF9"] }, icon: { data: "❄️", type: "emoji" }, max_lines: 1, text: "Justin mùa Đông", text_color: "#0D47A1", type: "static_content" } }
                ]
            }
        ])
    });
}

$done({ body: JSON.stringify(obj) });
