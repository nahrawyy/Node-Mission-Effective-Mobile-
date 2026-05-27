const sidebarCol = document.getElementById('admin-sidebar-col');
const subNav = document.getElementById('admin-sub-nav');
const subContent = document.getElementById('admin-sub-content');



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================   get all users for Admin    ============================== //

async function fetchAndConsoleUsers() {
  try {
    var response = await fetch('/api/All_users');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();


    return users;

  } catch (error) {
    console.error('❌ حدث خطأ أثناء جلب المستخدمين:', error.message);
  }
}




async function loadAdminDashboardData() {

  if (!sidebarCol || !subNav || !subContent) return;
  subNav.innerHTML = '';



  // =================================================    
  // =================================================     1. UI Button toggle


  function handleButtonClick(clickedBtn) {
    const allBtns = subNav.querySelectorAll('.nav-btn');
    allBtns.forEach(btn => btn.classList.remove('active'));

    clickedBtn.classList.add('active');

  }

  
  // =================================================
  // =================================================     2. Users Button
  const usersBtn = document.createElement('button');
  usersBtn.className = 'nav-btn';
  usersBtn.textContent = 'Users'; 
  usersBtn.setAttribute('dltn8', 'usersBtn'); 
  usersBtn.setAttribute('data-i18n', 'usersBtn');
  usersBtn.addEventListener('click', function() {
    Usersfunction();
    handleButtonClick(usersBtn);
  });
  subNav.appendChild(usersBtn);
  usersBtn.click();


  // =================================================    
  // =================================================     1. Server Button
  const serverBtn = document.createElement('button');
  serverBtn.className = 'nav-btn';
  serverBtn.textContent = 'Server'; 
  serverBtn.setAttribute('dltn8', 'serverBtn'); 
  serverBtn.setAttribute('data-i18n', 'serverBtn');
  serverBtn.addEventListener('click', function() {
    serverfunctions();
    handleButtonClick(serverBtn);
  });
  subNav.appendChild(serverBtn);
  
  // ================================================ 
  // ------------------------------------------------     3. Statistics Button
  const statsBtn = document.createElement('button');
  statsBtn.className = 'nav-btn';
  statsBtn.textContent = 'Statistics'; 
  statsBtn.setAttribute('dltn8', 'statsBtn');
  statsBtn.setAttribute('data-i18n', 'statsBtn');
  statsBtn.addEventListener('click', function() {
    statsfucntions();
    handleButtonClick(statsBtn);
  });
  subNav.appendChild(statsBtn);

  const currentLang = getCurrentLanguage();
  updateUILanguage(currentLang);
  
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================   stats Function    ======================================= //

function statsfucntions(){
  const container = document.getElementById('admin-sidebar-col');
  
  if (!container) {
    return;
  }

  container.innerHTML = ``;
  subContent.style.display = 'none';

  container.innerHTML = `
    <div class="view-section-card">
      <h3 class="view-section-title" data-i18n="statsTitle">📊 User Activities & Analytics Status</h3>
      
      <div class="info-alert-box">
        <p data-i18n="statsAlert"><strong>Notice:</strong> This analytics module is currently in simulation mode. Once hooked to the backend API, it will stream live engagement metrics.</p>
      </div>

      <div class="settings-layout-grid" style="margin-top: 20px;">
        <div class="settings-card-panel">
          <h4 class="panel-inner-title" data-i18n="statsPanelTitle1">📈 Engagement Rates</h4>
          <ul class="panel-info-list">
            <li data-i18n="statsItem1"><span>Daily Active Users (DAU):</span> <strong>1,240 <small style="color:#10b981;">(+12%)</small></strong></li>
            <li data-i18n="statsItem2"><span>Avg. Session Duration:</span> <strong>4m 32s</strong></li>
            <li data-i18n="statsItem3"><span>Retention Rate:</span> <strong>78.4%</strong></li>
          </ul>
        </div>

        <div class="settings-card-panel">
          <h4 class="panel-inner-title" data-i18n="statsPanelTitle2">📝 Content Creation Stats</h4>
          <ul class="panel-info-list">
            <li data-i18n="statsItem4"><span>New Posts (Today):</span> <strong>142 Posts</strong></li>
            <li data-i18n="statsItem5"><span>Comments Velocity:</span> <strong>18.5 / hour</strong></li>
            <li data-i18n="statsItem6"><span>Total Likes Triggered:</span> <strong>3,420 Likes</strong></li>
          </ul>
        </div>

        <div class="settings-card-panel">
          <h4 class="panel-inner-title" data-i18n="statsPanelTitle3">🛡️ Safety & Auditing</h4>
          <ul class="panel-info-list">
            <li data-i18n="statsItem7"><span>Reported Content:</span> <strong>2 Pending</strong></li>
            <li data-i18n="statsItem8"><span>Automated Blocks:</span> <strong>5 Accounts</strong></li>
            <li data-i18n="statsItem9"><span>Spam Detection Rate:</span> <strong>99.2%</strong></li>
          </ul>
        </div>
      </div>

      <footer class="developer-promo-footer">
        <p class="promo-text" data-i18n="statsPromoText">💡 If you are interested in activating these live charts and developing custom behavioral analytics engines, please reach out directly:</p>
        <div class="dev-contact-row">
          <span class="dev-name" data-i18n="statsDevName">👨‍💻 Ahmed Elnahrawy</span>
          <div class="dev-badges">
            <a href="tel:+201060233326" class="contact-badge phone" data-i18n="statsPhone">📞 +201060233326</a>
            <a href="mailto:ahmednahrawyyyy@gmail.com" class="contact-badge email" data-i18n="statsEmail">✉️ Email</a>
          </div>
        </div>
      </footer>
    </div>
  `;

  const currentLang = getCurrentLanguage();
  updateUILanguage(currentLang);
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================   server function   ======================================= //

function serverfunctions(){
  const container = document.getElementById('admin-sidebar-col');
  
  if (!container) {
    return;
  }

  container.innerHTML = ``;
  subContent.style.display = 'none';
  container.innerHTML = `
    <div class="view-section-card">
      <h3 class="view-section-title" data-i18n="serverTitle">🖥️ Server Pressure & Performance Core</h3>
      
      <div class="info-alert-box warning">
        <p data-i18n="serverAlert"><strong>Status:</strong> Engine is offline. Ready for WebSocket or Polling integration to map cluster stress indicators.</p>
      </div>

      <div class="settings-layout-grid" style="margin-top: 20px;">
        <div class="settings-card-panel">
          <h4 class="panel-inner-title" data-i18n="serverPanelTitle1">⚡ Resource Allocation</h4>
          <ul class="panel-info-list">
            <li data-i18n="serverItem1"><span>CPU Load (Simulated):</span> <strong>24% <small style="color:#10b981;">(Healthy)</small></strong></li>
            <li data-i18n="serverItem2"><span>RAM Usage:</span> <strong>1.4 GB / 4.0 GB</strong></li>
            <li data-i18n="serverItem3"><span>Disk I/O Speed:</span> <strong>142 MB/s</strong></li>
          </ul>
        </div>

        <div class="settings-card-panel">
          <h4 class="panel-inner-title" data-i18n="serverPanelTitle2">🌐 Network & Traffic</h4>
          <ul class="panel-info-list">
            <li data-i18n="serverItem4"><span>API Response Time:</span> <strong>45ms <small style="color:#10b981;">(Excellent)</small></strong></li>
            <li data-i18n="serverItem5"><span>Active HTTP Connections:</span> <strong>312 Concurrent</strong></li>
            <li data-i18n="serverItem6"><span>Bandwidth Consumed:</span> <strong>12.4 GB / Day</strong></li>
          </ul>
        </div>

        <div class="settings-card-panel">
          <h4 class="panel-inner-title" data-i18n="serverPanelTitle3">🗄️ Database Health</h4>
          <ul class="panel-info-list">
            <li data-i18n="serverItem7"><span>Connection Pool:</span> <strong>15 / 100 Active</strong></li>
            <li data-i18n="serverItem8"><span>Slow Queries Detected:</span> <strong>0 Queries</strong></li>
            <li data-i18n="serverItem9"><span>Cache Hit Rate (Redis):</span> <strong>94.2%</strong></li>
          </ul>
        </div>
      </div>

      <footer class="developer-promo-footer">
        <p class="promo-text" data-i18n="serverPromoText">💡 If you are interested in implementing real-time server telemetry dashboard, automated backup hooks, or load balancers, please call:</p>
        <div class="dev-contact-row">
          <span class="dev-name" data-i18n="serverDevName">👨‍💻 Ahmed Elnahrawy</span>
          <div class="dev-badges">
            <a href="tel:+201060233326" class="contact-badge phone" data-i18n="serverPhone">📞 +201060233326</a>
            <a href="mailto:ahmednahrawyyyy@gmail.com" class="contact-badge email" data-i18n="serverEmail">✉️ Email</a>
          </div>
        </div>
      </footer>
    </div>
  `;

  const currentLang = getCurrentLanguage();
  updateUILanguage(currentLang);
}





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//======================   help functions for Users came from fetchAndConsoleUsers    ================ //


async function Usersfunction() {
  const container = document.getElementById('admin-sidebar-col');
  
  if (!container) {
    return;
  }

  container.innerHTML = ``;
  subContent.style.display = 'flex';
  subContent.innerHTML = '';

  const Admin_searchInp = document.getElementById('admin-user-search');

  if (Admin_searchInp && !Admin_searchInp.dataset.listenerAttached) {
    Admin_searchInp.addEventListener('input', () => {
      const currentQuery = Admin_searchInp.value.trim();
      
      const dropdown = document.getElementById('admin-search-results');
      if (dropdown) dropdown.innerHTML = ''; 

      Admin_searchUsers(currentQuery); 
    });
    Admin_searchInp.dataset.listenerAttached = "true"; 
  }

  try {
    const users = await fetchAndConsoleUsers(); 

    if (users && users.length > 0) {
      users.forEach(function(user) {
        const userBtn = document.createElement('div');
        userBtn.className = 'user_Avatar';
        userBtn.id = `User_config_${user.user_Id || 'default'}`;

        const userImg = user.profileImg ? '/' + user.profileImg : '/default.png';

        userBtn.innerHTML = `
            <img src="${userImg}" alt="${user.username}" class='User_Avatar_AdminDash'>
        `;

        userBtn.addEventListener('click', async () => {
          const allActiveAvatars = subContent.querySelectorAll('.user_Avatar.active-avatar');
          allActiveAvatars.forEach(avatar => {
            avatar.classList.remove('active-avatar');
          });
        
          subContent.prepend(userBtn);
          subContent.scrollTo({ top: 0, behavior: 'smooth' });
          userBtn.classList.add('active-avatar');
        
          await getUserWholeData(user.user_Id); 
        });
        
        subContent.appendChild(userBtn);
      });
    } else {
      subContent.innerHTML = '<p data-i18n="noUsersMsg">No users found.</p>';
      const currentLang = getCurrentLanguage();
      updateUILanguage(currentLang);
    }
  } catch (error) {
    console.error("❌ [Admin Load Error] حدث خطأ أثناء جلب المستخدمين الافتراضيين:", error);
    subContent.innerHTML = '<p data-i18n="errorMsg">Error loading users.</p>';
    const currentLang = getCurrentLanguage();
    updateUILanguage(currentLang);
  }
}





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Search function for Admin   ==================================== //

async function Admin_searchUsers(query) {
  const Admin_searchResults = document.getElementById('admin-search-results');
  if (!Admin_searchResults) {
    return;
  }

  if (!query || !query.trim()) {
    return Admin_searchResults.classList.add('hidden');
  }
  
  try {
    const targetUrl = `/api/users_search?query=${encodeURIComponent(query.trim())}`;

    const response = await fetch(targetUrl);
    
    if (!response.ok) {
      console.error(`❌ [Admin Search HTTP Error] Status: ${response.status} ${response.statusText}`);
    }

    const res = await response.json();
    
    if (res.success && res.data && res.data.length) {
      
      Admin_searchResults.innerHTML = res.data.map(u => {
        const avatarSrc = u.avatar ? '/' + u.avatar : (u.profileImg ? '/' + u.profileImg : '/default-avatar.png');
        
        return `
          <div class="search-item" 
               data-username="${u.username}" 
               data-avatar="${u.avatar || ''}"
               data-firstname="${u.firstName || ''}"
               data-lastname="${u.lastName || ''}">
            
            <div class="conv-avatar" style="width:30px; height:30px; border-radius:50%; overflow:hidden; background:#ccc; display:flex; align-items:center; justify-content:center;">
              <img src="${avatarSrc}" style="width:100%; height:100%; object-fit:cover;" alt="avatar">
            </div>
            
            <span class="search-item-username"><span>@${u.username}</span></span>
            
          </div>
        `;
      }).join('');
      
      // // ربط أحداث الضغط على عناصر البحث الجديدة
      // Admin_searchResults.querySelectorAll('.search-item').forEach(item => {
      //   item.addEventListener('click', () => handleSearchClick(item));
      // });
      
      Admin_searchResults.classList.remove('hidden');
    } else {
      Admin_searchResults.classList.add('hidden');
    }
  } catch (err) {
    console.error("❌ [Admin Search Catch Block] Error during fetch operations:", err); 
    Admin_searchResults.classList.add('hidden');
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==============================   Get choosen individual User whole Data   ========================== //

async function getUserWholeData(userId) {
  try {
    const response = await fetch(`/api/Super_Fetch_All/${userId}`);
    
    if (!response.ok) {
      throw new Error('فشل في جلب بيانات المستخدم كاملة');
    }

    const fullUserData = await response.json();
    
    User_dash_Data(fullUserData);
    return fullUserData;
  } catch (error) {
    console.error("حدث خطأ أثناء جلب البيانات الشاملة:", error);
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=============================   User Filling Data function   ======================================= //

function User_dash_Data(data) {
  const container = document.getElementById('admin-sidebar-col');
  
  if (!container) {
    console.error("Container #admin-sidebar-col not found in the DOM");
    return;
  }

  container.innerHTML = ``;

  const profile = data.profile || {};
  const preferences = data.preferences || {};
  const posts = data.Posts || [];
  const comments = data.userComments || [];
  const userLikes = data.userLikes || [];
  const notificationSettings = data.notificationSettings?.dataValues || data.notificationSettings || {};
  const privacySettings = data.privacySettings?.dataValues || data.privacySettings || {};
  const sentMessages = data.sentMessages || [];
  const receivedMessages = data.receivedMessages || [];
  const blockedByMe = profile.BlockedByMee || [];
  const blockedMe = profile.BlockedMee || [];
  const receivedNotifications = profile.receivedNotifications || [];

  const currentUserImg = data.profileImg ? '/' + data.profileImg : '/default.png';
  const currentUsername = data.username || 'username';

  // ==========================================
  // (Chat Groups Generator)
  // ==========================================
  const chatGroups = {};

  sentMessages.forEach(msg => {
    const targetId = msg.receiver_Id || 'unknown';
    const targetUsername = msg.receiver_username || 'user';
    const targetImg = msg.receiver.profileImg ? '/' + msg.receiver.profileImg : '/default.png';

    if (!chatGroups[targetId]) {
      chatGroups[targetId] = { username: targetUsername, profileImg: targetImg, count: 0 };
    }
    chatGroups[targetId].count += 1;
  });

  receivedMessages.forEach(msg => {
    const targetId = msg.sender_Id || 'unknown';
    const targetUsername = msg.sender_username || 'user';
    const targetImg = msg.sender.profileImg ? '/' + msg.sender.profileImg : '/default.png';

    if (!chatGroups[targetId]) {
      chatGroups[targetId] = { username: targetUsername, profileImg: targetImg, count: 0 };
    }
    chatGroups[targetId].count += 1;
  });

  const chatList = Object.values(chatGroups);

  // =========================================================================
  // 🟢 make the function connected to window click
  // =========================================================================
  window.openUserChatModal = function(targetUsername, targetProfileImg) {
    const modal = document.getElementById('universal-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    modal.style.display = 'flex';

    modalTitle.innerHTML = `<span data-i18n="chatModalTitlePrefix">Conversation History with</span> <span>@${targetUsername}</span>`;

    const currentUserAvatarEl = document.querySelector('.topbar-avatar');
    const currentUserImg = currentUserAvatarEl ? currentUserAvatarEl.getAttribute('src') : '/default.png';

    const allRelatedMessages = [];

    if (Array.isArray(sentMessages)) {
      sentMessages.forEach(msg => {
        if (msg.receiver_username === targetUsername) {
          allRelatedMessages.push({
            ...msg,
            isOutgoing: true,
            avatar: currentUserImg
          });
        }
      });
    }

    if (Array.isArray(receivedMessages)) {
      receivedMessages.forEach(msg => {
        if (msg.sender_username === targetUsername) {
          allRelatedMessages.push({
            ...msg,
            isOutgoing: false,
            avatar: targetProfileImg
          });
        }
      });
    }

    allRelatedMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    let messagesHTML = '';

    if (allRelatedMessages.length === 0) {
      messagesHTML = `<p class="no-data-msg" style="text-align:center; padding: 40px 10px;" data-i18n="chatNoMessages">No message history recorded.</p>`;
    } else {
      messagesHTML = allRelatedMessages.map(msg => {
        const msgClass = msg.isOutgoing ? 'outgoing' : 'incoming';
        const msgDate = new Date(msg.createdAt);
        const formattedTime = msgDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const formattedDate = msgDate.toLocaleDateString([], { month: 'short', day: 'numeric' });

        return `
          <div class="chat-msg-row ${msgClass}">
            <img src="${msg.avatar}" class="chat-msg-avatar" alt="avatar">
            <div class="chat-msg-bubble-wrapper">
              <div class="chat-msg-bubble"><span>${msg.text || ''}</span></div>
              <small class="chat-msg-timestamp"><span>${formattedDate}</span> • <span>${formattedTime}</span></small>
            </div>
          </div>
        `;
      }).join('');
    }

    modalBody.innerHTML = `
      <div class="chat-window-container read-only-archive">
        <div class="chat-messages-display" id="chat-messages-box">
          ${messagesHTML}
        </div>
      </div>
    `;

    modal.classList.add('active');

    const msgBox = document.getElementById('chat-messages-box');
    if (msgBox) {
      msgBox.scrollTop = msgBox.scrollHeight;
    }
  }

  container.innerHTML = `
    <div class="modern-topbar-dashboard">
      
      <header class="dash-topbar">
        <div class="topbar-left-user">
          <div class="topbar-avatar-wrapper">
            <img src="${currentUserImg}" alt="Profile Image" class="topbar-avatar" data-i18n="[alt]profileImgAlt">
            <span class="status-indicator online"></span>
          </div>
          <div class="topbar-user-meta">
            <h2 class="user-full-name"><span>${data.firstName || ''}</span> <span>${data.lastName || ''}</span></h2>
            <p class="user-handle"><span>@${currentUsername}</span></p>
            <span class="role-badge"><span>${data.role ? data.role.toUpperCase() : 'USER'}</span></span>
          </div>
        </div>

        <div class="topbar-metrics-panel">
          <div class="metric-box">
            <strong><span>${profile.FollowStatus.length || 0}</span></strong>
            <small data-i18n="followersMetric">Followers</small>
          </div>
          <div class="metric-box">
            <strong><span>${profile.FollowingStatus.length || 0}</span></strong>
            <small data-i18n="followingMetric">Following</small>
          </div>
          <div class="metric-box">
            <strong><span>${data.Posts.length || 0}</span></strong>
            <small data-i18n="postsMetric">Posts</small>
          </div>
        </div>

        <nav class="topbar-nav-tabs">
          <button class="nav-tab-btn active" data-tab="tab-posts">
            <span data-i18n="tabPostsLabel">Posts</span> (<span>${posts.length}</span>)
          </button>
          <button class="nav-tab-btn" data-tab="tab-messages">
            <span data-i18n="tabChatsLabel">Chats</span> (<span>${chatList.length}</span>)
          </button>
          <button class="nav-tab-btn" data-tab="tab-notifications">
            <span data-i18n="tabNotificationsLabel">Notifications</span> (<span>${receivedNotifications.length}</span>)
          </button>
          <button class="nav-tab-btn" data-tab="tab-likes">
            <span data-i18n="tabLikesLabel">Likes</span> (<span>${userLikes.length}</span>)
          </button>
          <button class="nav-tab-btn" data-tab="tab-settings">
            <span data-i18n="tabSettingsLabel">Settings</span>
          </button>
          <button class="nav-tab-btn" data-tab="tab-moderation">
            <span data-i18n="tabSafetyLabel">Safety</span> (<span>${blockedByMe.length + blockedMe.length}</span>)
          </button>
        </nav>
      </header>

      <main class="dash-dynamic-body" id="dash-main-content-area">
      </main>

    </div>
  `;


  const currentLang = getCurrentLanguage();
  updateUILanguage(currentLang);




  // ================================
  // 3. (Tab View Engine)
  // ================================
  function renderTabContent(tabId) {
    const contentArea = document.getElementById('dash-main-content-area');
    if (!contentArea) return;

    let html = '';

    switch (tabId) {
      case 'tab-posts':
        html = `
          <div class="view-section-card">
            <h3 class="view-section-title" data-i18n="postsTitle">Published Posts</h3>
            ${posts.length === 0 ? '<p class="no-data-msg" data-i18n="noPostsMsg">No posts available for this user.</p>' : `
              <div class="advanced-posts-grid">
                ${posts.map(post => {
                  const pImg = post.imageUrl.startsWith('front_end/') ? post.imageUrl.replace('front_end/', '/') : '/' + post.imageUrl;
                  return `
                    <div class="advanced-post-card">
                      <div class="post-owner-strip">
                        <img src="${currentUserImg}" class="owner-strip-avatar">
                        <span class="owner-strip-name"><span>@${currentUsername}</span></span>
                      </div>
                      
                      ${pImg ? `<div class="post-media-box"><img src="${pImg}" class="post-main-img" /></div>` : ''}
                      
                      <div class="post-content-box">
                        <p class="post-caption-text"><span>${post.caption || 'No caption text provided.'}</span></p>
                        <div class="post-counters-row">
                          <span class="stat-pill"><span>❤️</span> <strong><span>${post.Likes_count || 0}</span></strong></span>
                          <span class="stat-pill"><span>💬</span> <strong><span>${post.comments_count || 0}</span></strong></span>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;
        break;

      case 'tab-messages':
        html = `
          <div class="view-section-card">
            <h3 class="view-section-title" data-i18n="messagesTitle">Active Conversations</h3>
            ${chatList.length === 0 ? '<p class="no-data-msg" data-i18n="noChatsMsg">No active conversations found.</p>' : `
              <div class="chats-dashboard-grid">
                ${chatList.map(chat => `
                  <div class="chat-user-card">
                    <div class="chat-card-user-info">
                      <img src="${chat.profileImg}" class="chat-card-avatar" alt="${chat.username}">
                      <div class="chat-card-meta">
                        <h4 class="chat-target-name"><span>@${chat.username}</span></h4>
                        <span class="chat-messages-badge"><strong><span>${chat.count}</span></strong> <span data-i18n="chatBadge">Messages</span></span>
                      </div>
                    </div>
                    <button class="btn-open-chat" onclick="openUserChatModal('${chat.username}', '${chat.profileImg}')" data-i18n="chatOpenBtn">Open Chat</button>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        `;
        break;

      case 'tab-notifications':
        html = `
          <div class="view-section-card">
            <h3 class="view-section-title" data-i18n="notificationsTitle">Recent System Notifications</h3>
            ${receivedNotifications.length === 0 ? '<p class="no-data-msg" data-i18n="noNotifsMsg">Notification log is clear.</p>' : `
              <div class="notification-modern-stack">
                ${receivedNotifications.map(notif => {

                  let icon = 'fa-regular fa-bell';
                  switch (notif.actionType) {
                    case 'like':
                      icon = 'fa-solid fa-heart';
                      break;
                    case 'comment':
                      icon = 'fa-regular fa-comment';
                      break;
                    case 'follower':
                      icon = 'fa-solid fa-user-plus';
                      break;
                    case 'follower_accepted':
                      icon = 'fa-solid fa-user-check';
                      break;
                    case 'message':
                      icon = 'fa-regular fa-envelope';
                      break;
                    case 'tag':
                      icon = 'fa-regular fa-tag';
                      break;
                    default:
                      icon = 'fa-regular fa-bell';
                  }
                  const sender = notif.sender || {};
                  const sImg = sender.profileImg ? '/' + sender.profileImg : '/default.png';
                  return `
                    <div class="notification-item ${notif.isRead ? '' : 'unread'}"
                        data-notification-id="${notif.notification_Id}">

                      <div class="notification-avatar">
                        <img src="${ sImg|| '/default-avatar.png'}" alt="avatar">
                        <strong class="notifyName">
                          ${sender.username || sender.sender_Username || 'مستخدم'}
                        </strong>
                      </div>

                      <div class="notification-content">
                        <p class="notification-text">
                          ${getNotificationText(notif)}
                        </p>

                        <span class="notification-time" data-created-at="${notif.createdAt}">
                          ${formatTimeAgo(notif.createdAt)}
                        </span>

                      </div>

                      <div class="notification-icon">
                        <i class="${icon}"></i>
                      </div>

                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;
        break;

      case 'tab-likes':
        html = `
          <div class="view-section-card">
            <h3 class="view-section-title" data-i18n="likesTitle">Tracked Likes Activity</h3>
            ${userLikes.length === 0 ? '<p class="no-data-msg" data-i18n="noLikesMsg">No likes recorded yet.</p>' : `
              <div class="likes-activity-grid">
                ${userLikes.map(like => {
                  const targetPost = like.post || {};
                  const liker = like.LikerProfile || {};
                  
                  // تأمين الروابط الافتراضية للصور
                  const pImg = targetPost.postOwner.profileImg ? '/' + targetPost.postOwner.profileImg : '/default-avatar.png';
                  const postImg = targetPost.imageUrl.startsWith('front_end/') ? targetPost.imageUrl.replace('front_end/', '/') : '';

                  return `
                    <div class="like-activity-box">
                      
                      <div class="like-box-header">
                        <div class="liker-info">
                          <img src="${pImg}" class="liker-avatar" alt="avatar">
                          <div class="liker-text-details">
                            <strong class="liker-name"><span>@${targetPost.postOwner.username || 'User'}</span></strong>
                            <small class="like-time"><span>${new Date(like.createdAt).toLocaleDateString()}</span></small>
                          </div>
                        </div>
                        <span class="heart-icon">❤️</span>
                      </div>

                      <div class="like-box-body">
                        ${postImg ? `<img src="${postImg}" class="liked-post-img" alt="post">` : ''}
                        <p class="like-preview-desc">"<span>${targetPost.caption || 'No preview available'}</span>"</p>
                      </div>

                      <div class="like-box-footer">
                        <div class="post-meta-badges">
                          <span class="meta-badge">
                            <i class="fa-regular fa-heart"></i> <span>${targetPost.Likes_count || 0}</span>
                          </span>
                          <span class="meta-badge">
                            <i class="fa-regular fa-comment"></i> <span>${targetPost.comments_count || 0}</span>
                          </span>
                        </div>
                        <span class="target-post-ref">
                          <span data-i18n="likePostRefLabel">Ref:</span> #<span>${like.post_Id ? like.post_Id.substring(0, 8) : 'N/A'}</span>
                        </span>
                      </div>

                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        `;
        break;

      case 'tab-settings':
        html = `
          <div class="view-section-card">
            <h3 class="view-section-title" data-i18n="settingsTitle">System Settings & Engine Configurations</h3>
            <div class="settings-layout-grid">
              <div class="settings-card-panel">
                <h4 class="panel-inner-title" data-i18n="settingsPanelTitle1">User Preferences</h4>
                <ul class="panel-info-list">
                  <li><span data-i18n="settingsLangLabel">Language:</span> <strong><span>${preferences.language || 'EN'}</span></strong></li>
                  <li><span data-i18n="settingsThemeLabel">Theme Mode:</span> <strong><span>${preferences.theme || 'Default'}</span></strong></li>
                </ul>
              </div>
              <div class="settings-card-panel">
                <h4 class="panel-inner-title" data-i18n="settingsPanelTitle2">Notification Channels</h4>
                <ul class="panel-info-list">
                  <li><span data-i18n="settingsItem3">Direct Messages:</span> <strong><span>${notificationSettings.notify_messages ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem4">Likes Notifications:</span> <strong><span>${notificationSettings.notify_likes ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem5">New Followers:</span> <strong><span>${notificationSettings.notify_followers ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem6">Comments Alerts:</span> <strong><span>${notificationSettings.notify_comments ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem7">Profile Visits:</span> <strong><span>${notificationSettings.notify_visits ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem8">Block Alerts:</span> <strong><span>${notificationSettings.notify_blocked ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem9">Quiet Mode Status:</span> <strong><span>${notificationSettings.quiet_mode ? '🟢' : '🔴'}</span></strong></li>
                </ul>
              </div>
              <div class="settings-card-panel">
                <h4 class="panel-inner-title" data-i18n="settingsPanelTitle3">Privacy & Security Matrix</h4>
                <ul class="panel-info-list">
                  <li><span data-i18n="settingsItem10">Private Account:</span> <strong><span>${privacySettings.private_account ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem11">Two-Factor Auth (2FA):</span> <strong><span>${privacySettings.two_factor_auth ? '🟢' : '🔴'}</span></strong></li>
                  <li><span data-i18n="settingsItem12">Instant Login Alerts:</span> <strong><span>${privacySettings.login_alerts ? '🟢' : '🔴'}</span></strong></li>
                </ul>
              </div>
            </div>
          </div>
        `;
        break;

      case 'tab-moderation':
        html = `
          <div class="view-section-card">
            <h3 class="view-section-title" data-i18n="moderationTitle">Moderation & Account Safety</h3>
            <div class="safety-split-container">
              <div class="safety-zone-box danger-zone">
                <h4 class="zone-title"><span data-i18n="blockedByMeTitleOnly">Blocked By This User</span> (<span>${blockedByMe.length}</span>)</h4>
                <div class="safety-chips-flex">
                  ${blockedByMe.length === 0 ? '<p class="no-data-msg" data-i18n="noBlockedByMe">No accounts blocked.</p>' : blockedByMe.map(b => `
                    <div class="safety-user-chip">
                      <img src="${b.blockedUserProfilee?.profileImg ? '/' + b.blockedUserProfilee.profileImg : '/default.png'}" class="chip-avatar-img">
                      <div class="chip-info-text">
                        <span><span>@${b.blocked_username || 'user'}</span></span>
                        <small><span data-i18n="blockReasonLabel">Reason:</span> <span>${b.blockReason || 'None'}</span></small>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="safety-zone-box warning-zone">
                <h4 class="zone-title"><span data-i18n="blockedMeTitleOnly">Accounts Blocking This User</span> (<span>${blockedMe.length}</span>)</h4>
                <div class="safety-chips-flex">
                  ${blockedMe.length === 0 ? '<p class="no-data-msg" data-i18n="noBlockedMe">No restrictions applied.</p>' : blockedMe.map(b => `
                    <div class="safety-user-chip">
                      <img src="${b.blockerUserProfilee?.profileImg ? '/' + b.blockerUserProfilee.profileImg : '/default.png'}" class="chip-avatar-img">
                      <div class="chip-info-text">
                        <span><span>@${b.blocker_username || 'user'}</span></span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
        break;
    }

    contentArea.innerHTML = html;
    const currentLang = getCurrentLanguage();
    updateUILanguage(currentLang);
  }

  const tabsButtons = container.querySelectorAll('.nav-tab-btn');
  tabsButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      tabsButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      renderTabContent(this.getAttribute('data-tab'));
    });
  });

  renderTabContent('tab-posts');
}