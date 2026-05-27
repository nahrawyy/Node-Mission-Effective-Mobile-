
const translations = {
  en: {
    // Sidebar
    homeBtn: "Home",
    messagesBtn: "Messages",
    notificationsBtn: "Notifications",
    createBtn: "Create",
    settingsBtn: "Settings",
    logoutBtn: "Logout",
    adminBtn: "Admin Panel",



    // Top bar
    lightBtn: "Light",
    darkBtn: "Dark",
    enBtn: "EN",
    ruBtn: "RU",

    // Profile section (my profile)
    posts: "posts",
    followers: "followers",
    following: "following",
    postsTab: "POSTS",
    editProfile: "Edit Profile",
    notificationsSettings: "Notifications",
    privacySettings: "Privacy",
    bioSettings: "Account Bio",
    bioPlaceholder: "Your Bio will appear here",
    refresh: "Refresh",

    // // Target profile section (other user)
    // follow: "Follow",
    // block: "Block",
    // message: "Message",

    // Settings section
    settingsTitle: "Account Settings",
    firstName: "First Name",
    lastName: "Last Name",
    birthDate: "Birth Date",
    securityCredentials: "Security & Credentials",
    changePassword: "Change Password",
    saveChanges: "Save Changes",

    // Create post section
    createPost: "Create Post",
    addPhoto: "Add Photo",
    writeCaption: "Write a caption...",
    hideLikes: "Hide Likes",
    blockComments: "Block Comments",
    share: "Share",

    // Messages section
    emptyChat: "Choose a conversation to start messaging",
    emptyChatDesc: "You can search for your colleagues from the sidebar.",
    typeMessage: "Type your message here...",
    loadMore: "Load older messages",

    // Notifications section
    noNotifications: "No notifications yet",

    // Security check modal
    securityCheckTitle: "Security Check",
    securityCheckDesc: "You need password to edit the settings",
    verifyPassword: "Verify Password",
    enterPassword: "Enter your password",

    // Change password modal
    changePasswordTitle: "Change Password",
    oldPassword: "Current Password",
    newPassword: "New Password",
    confirmPassword: "Confirm New Password",
    verifyIdentity: "Verify Identity",
    updatePassword: "Update Password",


    // Security Check Modal
    modal_security_desc: "To protect your data, please enter your current password first to access settings.",
    modal_password_placeholder: "Enter your password here",
    modal_confirm_btn: "Confirm Identity",


    // Change Password Modal
    modal_change_desc_step1: "To protect your account, please enter your current password first to verify your identity.",
    modal_change_desc_step2: "Verification successful! Now enter your new password and confirm it.",
    modal_label_old_pass: "Current Password",
    modal_label_new_pass: "New Password",
    modal_label_confirm_pass: "Confirm New Password",
    modal_old_pass_placeholder: "Enter current password",
    modal_new_pass_placeholder: "Enter new password",
    modal_confirm_pass_placeholder: "Confirm new password",
    modal_btn_verify: "Verify Identity",
    modal_btn_update: "Update Password",


    // Notifications
    liked_post: "liked your post",
    commented_post: "commented on your post",
    started_following: "started following you",
    accepted_follow: "accepted your follow request",
    sent_message: "sent you a message",
    tagged_you: "tagged you in a post",
    new_notification_from: "New notification from",
    no_notifications: "No notifications yet",
    
    // Profile
    bio_placeholder: "Your Bio will appear here",
    no_bio: "No bio available...",
    no_posts: "No posts yet.",
    view_post: "view post",

    // Block
    loading_text: "Loading...",
    normal_block: "Normal Block",
    admin_enforcement: "Admin Enforcement",
    admin_tools_title: "Admin Enforcement Tools",
    admin_tools_sub: "Select the restrictions you want to apply to this account:",
    restrict_posts: "Restrict Creating Posts",
    restrict_comments: "Restrict Comments",
    restrict_messages: "Restrict Messages",
    restrict_likes: "Restrict Likes",
    shadow_ban: "Shadow Ban",
    restrict_expiry_label: "Restriction Expiry",
    leave_empty_permanent: "(Leave empty for Permanent)",
    block_warning_title: "Are you sure you want to block this user?",
    block_warning_sub: "Blocked users cannot:",
    warning_send_messages: "Send you messages",
    warning_like_comment: "Like or comment on your posts",
    warning_follow_you: "Follow you",
    enforcement_reason_label: "Enforcement Reason",
    block_reason_placeholder: "Why are you taking this action?",
    block_user_btn: "Block User",

    // 1️⃣ Bio Settings Modal
    modal_bio_title: "Edit Profile Info",
    modal_bio_first_name: "First Name",
    modal_bio_last_name: "Last Name",
    modal_bio_birth_date: "Birth Date",
    modal_bio_account_bio: "Account Bio",
    // أضف داخل كائن en:
    sec_devices_title: "Where You're Logged In",
    btn_update_security: "Update Security Settings",
    bio_title_label: "Professional Title",
    bio_title_plh: "e.g. Full Stack Developer",
    bio_interests_label: "Interests",
    bio_interests_plh: "e.g. AI, UI/UX Design, Space",
    bio_interests_hint: "Separate interests with commas",
    bio_hobbies_label: "Hobbies",
    bio_hobbies_plh: "e.g. Photography, Swimming, Chess",
    bio_location_label: "Location",
    bio_location_plh: "e.g. Cairo, Egypt",
    bio_website_label: "Website or Portfolio",
    bio_website_plh: "https://yourwork.com",
    btn_update_bio: "Update Profile Info",

    // 2️⃣ Notifications Modal
    modal_notif_title: "Notification Preferences",
    modal_notif_panel_title: "Notification Channels",
    notif_dm_title: "Direct Messages",
    notif_dm_desc: "Receive push notifications for new private messages.",
    notif_likes_title: "Likes & Reactions",
    notif_likes_desc: "Notify me when someone likes or reacts to my posts.",
    notif_followers_title: "New Followers",
    notif_followers_desc: "Get notified when someone starts following your account.",
    notif_comments_title: "Comments",
    notif_comments_desc: "Notify me when someone comments on my posts.",
    notif_visits_title: "Profile Visits",
    notif_visits_desc: "Get notified when someone views your profile page.",
    notif_alerts_title: "Blocking Alerts",
    notif_alerts_desc: "Receive a discreet update if someone restricts your account.",
    notif_quiet_title: "Quiet Mode",
    notif_quiet_desc: "Pause all notifications during specific hours.",
    btn_save_changes: "Save All Changes",

    // 3️⃣ Security Modal
    sec_private_title: "Private Account",
    sec_private_desc: "When your account is private, only people you approve can see your photos and videos.",
    sec_2fa_title: "Two-Factor Authentication",
    sec_2fa_desc: "We'll ask for a login code if we notice an attempted login from an unrecognized device.",
    sec_alerts_title: "Login Alerts",
    sec_alerts_desc: "Get an instant notification if someone logs into your account from a new location.",
    sec_devices_title: "Where You're Logged In",
    btn_change_password: "Change Password",
    btn_update_security: "Update Security Settings",

    // Global Action Button inside modals
    modal_btn_save_changes: "Save Changes",
    
    // Buttons
    follow: "Follow",
    block: "Block",
    message: "Message",
    edit_profile: "Edit Profile",
    
    // Create Post
    default_username: "User Name",
    
    // Time ago
    seconds_ago: "seconds ago",
    minute_ago: "minute ago",
    minutes_ago: "minutes ago",
    hour_ago: "hour ago",
    hours_ago: "hours ago",
    day_ago: "day ago",
    days_ago: "days ago",
    week_ago: "week ago",
    weeks_ago: "weeks ago",
    month_ago: "month ago",
    months_ago: "months ago",
    year_ago: "year ago",
    years_ago: "years ago",

    // message texts 
    noConversations: "No conversations",
    newChat: "Start a new conversation...",
    noMessages: "No messages yet",
    searchPlaceholder: "Search users to message...",
    searchUserPlaceholder:"Search users ...",
    typeMessage: "Type your message here...",
    emptyChat: "Choose a conversation to start messaging",
    emptyChatDesc: "You can search for your colleagues from the sidebar.",
    loadMore: "Load older messages",
    cannotSendToSelf: "Cannot send message to yourself",
    sendFailed: "Failed to send message",



    blockAlert_SendMsg: 'there is a block between you and this User .. you can not send him any msg',
    blockAlert_ReadMsgs: 'there is a block between you and this User .. you Can read the old messages only',




    

    // ===================== Admin Dashboard ============================ //
    // الأزرار الرئيسية (Main Buttons)
    
    serverBtn: "Server",
    usersBtn: "Users",
    statsBtn: "Statistics",
    statsTitle: "📊 User Activities & Analytics Status",
    statsAlert: "Notice: This analytics module is currently in simulation mode. Once hooked to the backend API, it will stream live engagement metrics.",
    statsPanelTitle1: "📈 Engagement Rates",
    statsItem1: "Daily Active Users (DAU):",
    statsItem2: "Avg. Session Duration:",
    statsItem3: "Retention Rate:",
    statsPanelTitle2: "📝 Content Creation Stats",
    statsItem4: "New Posts (Today):",
    statsItem5: "Comments Velocity:",
    statsItem6: "Total Likes Triggered:",
    statsPanelTitle3: "🛡️ Safety & Auditing",
    statsItem7: "Reported Content:",
    statsItem8: "Automated Blocks:",
    statsItem9: "Spam Detection Rate:",
    statsPromoText: "💡 If you are interested in activating these live charts and developing custom behavioral analytics engines, please reach out directly:",
    statsDevName: "👨‍💻 Ahmed Elnahrawy",
    statsPhone: "📞 +201060233326",
    statsEmail: "✉️ Email",
    serverTitle: "🖥️ Server Pressure & Performance Core",
    serverAlert: "Status: Engine is offline. Ready for WebSocket or Polling integration to map cluster stress indicators.",
    serverPanelTitle1: "⚡ Resource Allocation",
    serverItem1: "CPU Load (Simulated):",
    serverItem2: "RAM Usage:",
    serverItem3: "Disk I/O Speed:",
    serverPanelTitle2: "🌐 Network & Traffic",
    serverItem4: "API Response Time:",
    serverItem5: "Active HTTP Connections:",
    serverItem6: "Bandwidth Consumed:",
    serverPanelTitle3: "🗄️ Database Health",
    serverItem7: "Connection Pool:",
    serverItem8: "Slow Queries Detected:",
    serverItem9: "Cache Hit Rate (Redis):",
    serverPromoText: "💡 If you are interested in implementing real-time server telemetry dashboard, automated backup hooks, or load balancers, please call:",
    serverDevName: "👨‍💻 Ahmed Elnahrawy",
    serverPhone: "📞 +201060233326",
    serverEmail: "✉️ Email",
    noUsersMsg: "No users found.",
    errorMsg: "Error loading users.",
    chatNoMessages: "No message history recorded.",
    profileImgAlt: "Profile Image",
    roleUserBadge: "USER",
    followersMetric: "Followers",
    followingMetric: "Following",
    postsMetric: "Posts",
    tabPostsLabel: "Posts",
    tabChatsLabel: "Chats",
    tabNotificationsLabel: "Notifications",
    tabLikesLabel: "Likes",
    tabSettingsLabel: "Settings",
    tabSafetyLabel: "Safety",
    postsTitle: "Published Posts",
    noPostsMsg: "No posts available for this user.",
    postCaption: "No caption text provided.",
    postLikes: "Likes",
    postComments: "Comments",
    messagesTitle: "Active Conversations",
    noChatsMsg: "No active conversations found.",
    chatBadge: "Messages",
    chatOpenBtn: "Open Chat",
    notificationsTitle: "Recent System Notifications",
    noNotifsMsg: "Notification log is clear.",
    notifText: "performed",
    notifTime: "Time",
    likesTitle: "Tracked Likes Activity",
    noLikesMsg: "No likes recorded yet.",
    likeHeart: "❤️",
    likePostId: "Post Ref:",
    likePreview: "No preview available",
    likeAuthor: "Author:",
    settingsTitle: "System Settings & Engine Configurations",
    settingsPanelTitle1: "User Preferences",
    settingsItem1: "Language:",
    settingsItem2: "Theme Mode:",
    settingsPanelTitle2: "Notification Channels",
    settingsItem3: "Direct Messages:",
    settingsItem4: "Likes Notifications:",
    settingsItem5: "New Followers:",
    settingsItem6: "Comments Alerts:",
    settingsItem7: "Profile Visits:",
    settingsItem8: "Block Alerts:",
    settingsItem9: "Quiet Mode Status:",
    settingsPanelTitle3: "Privacy & Security Matrix",
    settingsItem10: "Private Account:",
    settingsItem11: "Two-Factor Auth (2FA):",
    settingsItem12: "Instant Login Alerts:",
    moderationTitle: "Moderation & Account Safety",
    blockedByMeTitle: "Blocked By This User",
    noBlockedByMe: "No accounts blocked.",
    blockedByMeReason: "Reason:",
    blockedMeTitle: "Accounts Blocking This User",
    noBlockedMe: "No restrictions applied."
    
    

  },
  ru: {
    // Sidebar
    homeBtn: "Главная",
    messagesBtn: "Сообщения",
    notificationsBtn: "Уведомления",
    createBtn: "Создать",
    settingsBtn: "Настройки",
    logoutBtn: "Выйти",
    adminBtn: "Панель администратора",

    // Top bar
    lightBtn: "Светлая",
    darkBtn: "Тёмная",
    enBtn: "АН",
    ruBtn: "РУ",

    // Profile section (my profile)
    posts: "публикаций",
    followers: "подписчиков",
    following: "подписок",
    postsTab: "ПУБЛИКАЦИИ",
    editProfile: "Редактировать",
    notificationsSettings: "Уведомления",
    privacySettings: "Приватность",
    bioSettings: "Информация",
    bioPlaceholder: "Ваша биография появится здесь",
    refresh: "Обновить",

    // Target profile section (other user)
    follow: "Подписаться",
    block: "Заблокировать",
    message: "Сообщение",

    // Settings section
    settingsTitle: "Настройки аккаунта",
    firstName: "Имя",
    lastName: "Фамилия",
    birthDate: "Дата рождения",
    securityCredentials: "Безопасность и данные",
    changePassword: "Изменить пароль",
    saveChanges: "Сохранить",

    // Create post section
    createPost: "Создать публикацию",
    addPhoto: "Добавить фото",
    writeCaption: "Напишите подпись...",
    hideLikes: "Скрыть лайки",
    blockComments: "Заблокировать комментарии",
    share: "Опубликовать",

    // Messages section
    searchPlaceholder: "Поиск пользователей...",
    searchUserPlaceholder:"Поиск пользователей...",
    emptyChat: "Выберите чат для начала общения",
    emptyChatDesc: "Вы можете найти коллег в боковой панели.",
    typeMessage: "Введите сообщение...",
    loadMore: "Загрузить старые сообщения",

    // Notifications section
    noNotifications: "Нет уведомлений",

    // Security check modal
    securityCheckTitle: "Проверка безопасности",
    securityCheckDesc: "Требуется пароль для редактирования настроек",
    verifyPassword: "Подтвердить пароль",
    enterPassword: "Введите ваш пароль",

    // Change password modal
    changePasswordTitle: "Изменить пароль",
    oldPassword: "Текущий пароль",
    newPassword: "Новый пароль",
    confirmPassword: "Подтвердить пароль",
    verifyIdentity: "Подтвердить личность",
    updatePassword: "Обновить пароль",

    // Security Check Modal
    modal_security_desc: "Для защиты ваших данных, пожалуйста, сначала введите ваш текущий пароль для доступа к настройкам.",
    modal_password_placeholder: "Введите ваш пароль",
    modal_confirm_btn: "Подтвердить личность",


    // Change Password Modal
    modal_change_desc_step1: "Для защиты вашей учетной записи, пожалуйста, введите ваш текущий пароль для подтверждения личности.",
    modal_change_desc_step2: "Проверка успешна! Теперь введите новый пароль и подтвердите его.",
    modal_label_old_pass: "Текущий пароль",
    modal_label_new_pass: "Новый пароль",
    modal_label_confirm_pass: "Подтвердите новый пароль",
    modal_old_pass_placeholder: "Введите текущий пароль",
    modal_new_pass_placeholder: "Введите новый пароль",
    modal_confirm_pass_placeholder: "Подтвердите новый пароль",
    modal_btn_verify: "Подтвердить личность",
    modal_btn_update: "Обновить пароль",


    // Notifications
    liked_post: "понравился ваш пост",
    commented_post: "прокомментировал ваш пост",
    started_following: "начал подписываться на вас",
    accepted_follow: "принял ваш запрос на подписку",
    sent_message: "отправил вам сообщение",
    tagged_you: "отметил вас в посте",
    new_notification_from: "Новое уведомление от",
    no_notifications: "Нет уведомлений",
    
    // Profile
    bio_placeholder: "Ваша биография появится здесь",
    no_bio: "Биография отсутствует...",
    no_posts: "Нет публикаций.",
    view_post: "смотреть пост",
    

    // Block
    loading_text: "Загрузка...",
    normal_block: "Обычная блокировка",
    admin_enforcement: "Административные меры",
    admin_tools_title: "Инструменты модерации",
    admin_tools_sub: "Выберите ограничения для этого аккаунта:",
    restrict_posts: "Ограничить создание публикаций",
    restrict_comments: "Ограничить комментарии",
    restrict_messages: "Ограничить сообщения",
    restrict_likes: "Ограничить лайки",
    shadow_ban: "Теневой бан (Shadow Ban)",
    restrict_expiry_label: "Срок действия ограничений",
    leave_empty_permanent: "(Оставьте пустым для бессрочной блокировки)",
    block_warning_title: "Вы уверены, что хотите заблокировать этого пользователя?",
    block_warning_sub: "Заблокированные пользователи не смогут:",
    warning_send_messages: "Отправлять вам сообщения",
    warning_like_comment: "Ставить лайки и комментировать ваши публикации",
    warning_follow_you: "Подписываться на вас",
    enforcement_reason_label: "Причина применения мер",
    block_reason_placeholder: "Почему вы принимаете эти меры?",
    block_user_btn: "Заблокировать пользователя",


    // 1️⃣ Bio Settings Modal
    modal_bio_title: "Редактировать информацию профиля",
    modal_bio_first_name: "Имя",
    modal_bio_last_name: "Фамилия",
    modal_bio_birth_date: "Дата рождения",
    modal_bio_account_bio: "Биография аккаунта",

    sec_devices_title: "Где вы вошли в систему",
    btn_update_security: "Обновить настройки безопасности",
    bio_title_label: "Профессиональный заголовок",
    bio_title_plh: "например: Full Stack Developer",
    bio_interests_label: "Интересы",
    bio_interests_plh: "например: AI, UI/UX Design, Space",
    bio_interests_hint: "Разделяйте интересы запятыми",
    bio_hobbies_label: "Хобби",
    bio_hobbies_plh: "например: Photography, Swimming, Chess",
    bio_location_label: "Местоположение",
    bio_location_plh: "например: Cairo, Egypt",
    bio_website_label: "Веб-сайт или портфолио",
    bio_website_plh: "https://yourwork.com",
    btn_update_bio: "Обновить информацию профиля",

    // 2️⃣ Notifications Modal
    notif_dm_title: "Личные сообщения",
    notif_dm_desc: "Получать push-уведомления о новых личных сообщениях.",
    notif_likes_title: "Лайки и реакции",
    notif_likes_desc: "Уведомлять меня, когда кто-то ставит лайк или реагирует на мои посты.",
    notif_followers_title: "Новые подписчики",
    notif_followers_desc: "Получать уведомления о новых подписчиках.",
    notif_comments_title: "Комментарии",
    notif_comments_desc: "Уведомлять меня о новых комментариях к моим постам.",
    notif_visits_title: "Посещения профиля",
    notif_visits_desc: "Получать уведомления о просмотрах моего профиля.",
    notif_alerts_title: "Оповещения о блокировке",
    notif_alerts_desc: "Получать уведомления об ограничениях вашего аккаунта.",
    notif_quiet_title: "Тихий режим",
    notif_quiet_desc: "Приостановить все уведомления в определенные часы.",
    btn_save_changes: "Сохранить все изменения",

    // 3️⃣ Security Modal
    sec_private_title: "Закрытый аккаунт",
    sec_private_desc: "Когда ваш аккаунт закрыт, только одобренные вами люди могут видеть ваши фото и видео.",
    sec_2fa_title: "Двухфакторная аутентификация",
    sec_2fa_desc: "Мы запросим код входа, если заметим попытку входа с неизвестного устройства.",
    sec_alerts_title: "Оповещения о входе",
    sec_alerts_desc: "Получать мгновенное уведомление при входе в аккаунт с нового места.",
    sec_devices_title: "Где вы вошли в систему",
    btn_change_password: "Изменить пароль",
    btn_update_security: "Обновить настройки безопасности",

    // Global Action Button inside modals
    modal_btn_save_changes: "Сохранить изменения",

    // Buttons
    follow: "Подписаться",
    block: "Заблокировать",
    message: "Сообщение",
    edit_profile: "Редактировать",
    
    // Create Post
    default_username: "Имя пользователя",
    
    // Time ago
    seconds_ago: "секунд назад",
    minute_ago: "минуту назад",
    minutes_ago: "минут назад",
    hour_ago: "час назад",
    hours_ago: "часов назад",
    day_ago: "день назад",
    days_ago: "дней назад",
    week_ago: "неделю назад",
    weeks_ago: "недель назад",
    month_ago: "месяц назад",
    months_ago: "месяцев назад",
    year_ago: "год назад",
    years_ago: "лет назад",

    // messages texts
    noConversations: "Нет чатов",
    newChat: "Начать новый чат...",
    noMessages: "Нет сообщений",
    searchPlaceholder: "Поиск пользователей...",
    typeMessage: "Введите сообщение...",
    emptyChat: "Выберите чат для начала общения",
    emptyChatDesc: "Вы можете найти коллег в боковой панели.",
    loadMore: "Загрузить старые сообщения",
    cannotSendToSelf: "Нельзя отправить сообщение себе",
    sendFailed: "Не удалось отправить сообщение",


    blockAlert_SendMsg: 'Между вами и этим пользователем возникла блокировка... вы не можете отправлять ему сообщения.',
    blockAlert_ReadMsgs: 'Между вами и этим пользователем установлена ​​блокировка... Вы можете читать только старые сообщения.',

    // =========================== Admin Dashboard =========================== // 
    
    serverBtn: "Сервер",
    usersBtn: "Пользователи",
    statsBtn: "Статистика",
    statsTitle: "📊 Статус активности пользователей и аналитики",
    statsAlert: "Внимание: этот аналитический модуль работает в режиме симуляции. После подключения к бэкенд API он будет передавать живые метрики вовлеченности.",
    statsPanelTitle1: "📈 Показатели вовлеченности",
    statsItem1: "Активные пользователи в день (DAU):",
    statsItem2: "Средняя продолжительность сессии:",
    statsItem3: "Коэффициент удержания:",
    statsPanelTitle2: "📝 Статистика создания контента",
    statsItem4: "Новых постов (сегодня):",
    statsItem5: "Скорость комментариев:",
    statsItem6: "Всего поставлено лайков:",
    statsPanelTitle3: "🛡️ Безопасность и аудит",
    statsItem7: "Пожаловались на контент:",
    statsItem8: "Автоматических блокировок:",
    statsItem9: "Уровень обнаружения спама:",
    statsPromoText: "💡 Если вы заинтересованы в активации этих живых графиков и разработке собственных механизмов поведенческой аналитики, пожалуйста, свяжитесь напрямую:",
    statsDevName: "👨‍💻 Ахмед Эльнахрави",
    statsPhone: "📞 +201060233326",
    statsEmail: "✉️ Электронная почта",
    serverTitle: "🖥️ Ядро нагрузки и производительности сервера",
    serverAlert: "Статус: Двигатель отключен. Готов к интеграции WebSocket или Polling для отслеживания индикаторов нагрузки кластера.",
    serverPanelTitle1: "⚡ Распределение ресурсов",
    serverItem1: "Нагрузка ЦП (симулированная):",
    serverItem2: "Использование ОЗУ:",
    serverItem3: "Скорость ввода-вывода диска:",
    serverPanelTitle2: "🌐 Сеть и трафик",
    serverItem4: "Время ответа API:",
    serverItem5: "Активных HTTP соединений:",
    serverItem6: "Потреблено пропускной способности:",
    serverPanelTitle3: "🗄️ Здоровье базы данных",
    serverItem7: "Пул соединений:",
    serverItem8: "Обнаружено медленных запросов:",
    serverItem9: "Коэффициент попадания в кэш (Redis):",
    serverPromoText: "💡 Если вы заинтересованы во внедрении информационной панели телеметрии сервера в реальном времени, автоматических резервных копий или балансировщиков нагрузки, пожалуйста, позвоните:",
    serverDevName: "👨‍💻 Ахмед Эльнахрави",
    serverPhone: "📞 +201060233326",
    serverEmail: "✉️ Электронная почта",
    noUsersMsg: "Пользователи не найдены.",
    errorMsg: "Ошибка загрузки пользователей.",
    chatNoMessages: "История сообщений не записана.",
    profileImgAlt: "Изображение профиля",
    roleUserBadge: "ПОЛЬЗОВАТЕЛЬ",
    followersMetric: "Подписчики",
    followingMetric: "Подписки",
    postsMetric: "Посты",
    tabPostsLabel: "Посты",
    tabChatsLabel: "Чаты",
    tabNotificationsLabel: "Уведомления",
    tabLikesLabel: "Лайки",
    tabSettingsLabel: "Настройки",
    tabSafetyLabel: "Безопасность",
    postsTitle: "Опубликованные посты",
    noPostsMsg: "Нет постов для этого пользователя.",
    postCaption: "Текст описания отсутствует.",
    postLikes: "Лайки",
    postComments: "Комментарии",
    messagesTitle: "Активные разговоры",
    noChatsMsg: "Активных разговоров не найдено.",
    chatBadge: "Сообщения",
    chatOpenBtn: "Открыть чат",
    notificationsTitle: "Недавние системные уведомления",
    noNotifsMsg: "Журнал уведомлений пуст.",
    notifText: "выполнил",
    notifTime: "Время",
    likesTitle: "Отслеживаемая активность лайков",
    noLikesMsg: "Лайков пока нет.",
    likeHeart: "❤️",
    likePostId: "Ссылка на пост:",
    likePreview: "Нет доступного предпросмотра",
    likeAuthor: "Автор:",
    settingsTitle: "Системные настройки и конфигурации движка",
    settingsPanelTitle1: "Предпочтения пользователя",
    settingsItem1: "Язык:",
    settingsItem2: "Режим темы:",
    settingsPanelTitle2: "Каналы уведомлений",
    settingsItem3: "Личные сообщения:",
    settingsItem4: "Уведомления о лайках:",
    settingsItem5: "Новые подписчики:",
    settingsItem6: "Оповещения о комментариях:",
    settingsItem7: "Посещения профиля:",
    settingsItem8: "Оповещения о блокировке:",
    settingsItem9: "Статус тихого режима:",
    settingsPanelTitle3: "Матрица конфиденциальности и безопасности",
    settingsItem10: "Закрытый аккаунт:",
    settingsItem11: "Двухфакторная аутентификация (2FA):",
    settingsItem12: "Мгновенные оповещения о входе:",
    moderationTitle: "Модерация и безопасность аккаунта",
    blockedByMeTitle: "Заблокированные этим пользователем",
    noBlockedByMe: "Нет заблокированных аккаунтов.",
    blockedByMeReason: "Причина:",
    blockedMeTitle: "Аккаунты, заблокировавшие этого пользователя",
    noBlockedMe: "Нет примененных ограничений."
  

  }
};

const alertTranslations = {
  en: {
    enter_current_pass: "Please enter your current password first!",
    incorrect_current_pass: "Current password is incorrect!",
    fill_new_pass: "Please fill in all new password fields!",
    pass_mismatch: "New password and confirmation do not match!",
    pass_too_short: "New password must be 6 characters or more.",
    update_success: "Password updated successfully! 🔒",
    verify_success: "Identity verified successfully.",
    server_error: "Connection error with the server.",
    update_failed: "Failed to update password!",
    bio_update_success: "✅ Your profile information has been updated successfully!",
    bio_update_error: "❌ Failed to update profile information.",
    notification_save_success: "Notification preferences saved successfully.",
    security_update_success: "Security settings updated successfully.",
    generic_error: "An error occurred while updating.",

    verifying: "Verifying password...",


    /// blcok part
    blockAlert_Profile: 'there is a block between you and this User .. you can not be here',
    blockAlert_ReadMsgs: 'there is a block between you and this User .. you Can read the old messages only',

    create_Post_Ban :'you are banned and not allowed to create post',
    Post_Created_Succ:'Post has been created successfully.',

    like_Okay :'❤️',
    like_drop :'💔',
    like_Post_Ban:'Sorry, you cannot like this post. Your account`s privileges have been restricted by the administration',
    message_Ban:'Sorry, you cannot send or receive messages. Your account`s privileges have been restricted by the administration',


    user_blocked_success: "User blocked successfully",
    block_failed: "Error in the blocking process",
    admin_reason_required: "⚠️ Admin: You must provide a reason for the restriction!",
    target_not_found: "❌ Error: Target user not found or not loaded yet!",
    admin_restrict_success: "✅ Administrative restrictions applied successfully",
    server_error: "❌ An error occurred while communicating with the server",

    // errors
    Usernotfound: 'User not found',
    
  },
  ru: {
    enter_current_pass: "Пожалуйста, введите ваш текущий пароль!",
    incorrect_current_pass: "Неверный текущий пароль!",
    fill_new_pass: "Пожалуйста, заполните все поля нового пароля!",
    pass_mismatch: "Новый пароль и подтверждение не совпадают!",
    pass_too_short: "Новый пароль должен содержать не менее 6 символов.",
    update_success: "Пароль успешно обновлён! 🔒",
    verify_success: "Личность успешно подтверждена.",
    server_error: "Ошибка подключения к серверу.",
    update_failed: "Не удалось обновить пароль!",
    bio_update_success: "✅ Ваша информация успешно обновлена!",
    bio_update_error: "❌ Не удалось обновить информацию профиля.",
    notification_save_success: "Настройки уведомлений сохранены.",
    security_update_success: "Настройки безопасности обновлены.",
    generic_error: "Произошла ошибка при обновлении.",

    verifying: "Проверка пароля...",



    /// block part

    blockAlert_Profile: 'Между вами и этим пользователем возникла блокировка... Вы не можете здесь находиться.',
    blockAlert_ReadMsgs: 'Между вами и этим пользователем установлена ​​блокировка... Вы можете читать только старые сообщения.',
    
    
    create_Post_Ban :'Вы забанены и вам запрещено создавать сообщения.',
    Post_Created_Succ:'Пост успешно создан.',

    like_Okay :'❤️',
    like_drop :'💔',
    like_Post_Ban:'Извините, вы не можете ставить лайки. Ваши действия были ограничены администрацией.',
    message_Ban:'Извините, вы не можете отправлять или получать сообщения. Ваши права доступа к учетной записи ограничены администрацией.',
    
    user_blocked_success: "Пользователь успешно заблокирован",
    block_failed: "Ошибка в процессе блокировки",
    admin_reason_required: "⚠️ Администратор: Необходимо указать причину ограничения!",
    target_not_found: "❌ Ошибка: Целевой пользователь не найден или еще не загружен!",
    admin_restrict_success: "✅ Административные ограничения успешно применены",
    server_error: "❌ Произошла ошибка при обращении к серверу",

    // errors
    Usernotfound: 'Пользователь не найден',
  }
};


const lightBtn = document.querySelector('.js-light-mode');
const darkBtn = document.querySelector('.js-dark-mode');
const langEnBtn = document.querySelector('.js-lang-en');
const langRuBtn = document.querySelector('.js-lang-ru'); 


function updateActiveButton(buttons, activeButton) {
  console.log("Updating active button..."); // للتشخيص
  buttons.forEach(btn => {
    if (btn) {
      btn.classList.remove('active');
    }
  });
  if (activeButton) {
    activeButton.classList.add('active');
  } else {
    console.warn("Active button is null or undefined!");
  }
}
function updateUILanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-plh]').forEach(el => {
    const key = el.getAttribute('data-i18n-plh');
    if (translations[lang] && translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
}

async function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = 'ltr'; 

  localStorage.setItem('preferred-lang', lang);
  updateUILanguage(lang);

  if (langEnBtn && langRuBtn) {
    const activeBtn = lang === 'en' ? langEnBtn : langRuBtn;
    updateActiveButton([langEnBtn, langRuBtn], activeBtn);
  }

  const user = localStorage.getItem('user'); 
  if (user) {
    try {
      await fetch('/api/update-language', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang })
      });
    } catch (error) {
      console.error('Failed to save language to DB:', error);
    }
  }
}

function getCurrentLanguage() {
  return localStorage.getItem('preferred-lang') || document.documentElement.lang || 'en';
}

async function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('preferred-theme', theme);
  
  if (lightBtn && darkBtn) {
    const activeBtn = theme === 'light' ? lightBtn : darkBtn;
    updateActiveButton([lightBtn, darkBtn], activeBtn);
  }

  const user = localStorage.getItem('user');
  if (user) {
    try {
      await fetch('/api/update-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme })
      });
    } catch (error) {
      console.error('Failed to save theme to DB:', error);
    }
  }
}

if (lightBtn) lightBtn.addEventListener('click', () => setTheme('light'));
if (darkBtn) darkBtn.addEventListener('click', () => setTheme('dark'));
if (langEnBtn) langEnBtn.addEventListener('click', () => setLanguage('en'));
if (langRuBtn) langRuBtn.addEventListener('click', () => setLanguage('ru'));

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferred-lang') || 'en';
  const savedTheme = localStorage.getItem('preferred-theme') || 'light';
  
  setLanguage(savedLang);
  setTheme(savedTheme);
});