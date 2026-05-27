//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ===================================== side bar profile UI ========================================= //

const userString = localStorage.getItem('user');
let User_Data 
const initUserProfile = () => {
  if (!userString || userString === "undefined") {
    return;
  }

  try {
    const userData = JSON.parse(userString);

    User_Data = userData;

    const sidebarImg = document.getElementById('sidebarUserImg');
    const usernameLabel = document.getElementById('userfirstName');

    if (usernameLabel) usernameLabel.textContent = userData.firstName || 'Guest';
    if (sidebarImg) {
      sidebarImg.src = userData.profileImg ? `/${userData.profileImg}` : '/imgs/default.png';
    }

    updateCreatePostUI();

  } catch (error) {
    console.error("Error parsing user data:", error);
  }
};



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ============================================== post UI ============================================ //

async function updateCreatePostUI() {

  const userData = await verifySession();

  
  const userNameElement = document.getElementById('createPostUserName');
  const userImgElement = document.getElementById('createPostUserImg');

  if (userData && userNameElement && userImgElement) {
    userNameElement.textContent = userData.firstName || 'User Name';

    userImgElement.src = userData.profileImg ? `/${userData.profileImg}` : '/imgs/default.png';
    userImgElement.alt = `${userData.firstName || 'User'}'s profile picture`;
  }
}

//==================================================================================================== //
// =========================================  options hiding ========================================= //
const setupEventListeners = () => {
  document.querySelectorAll('.option-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const checkbox = item.querySelector('input[type="checkbox"]');
      if (e.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });
  });
};

//==================================================================================================== //
// ====================================== prepare everything when DOM ================================ //

document.addEventListener('DOMContentLoaded', () => {
  initUserProfile();
  setupEventListeners();
  fillProfileData(User_Data);
});



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ========================================= Create Posts ============================================ //

document.getElementById('postImageInput').addEventListener('change', function(e) {
  const file = e.target.files[0];
  const preview = document.getElementById('postImagePreview');
  const hint = document.getElementById('uploadHint');

  if (file) {
    const reader = new FileReader();
    
    reader.onload = function(event) {
      preview.src = event.target.result;
      preview.style.display = 'block'; 
      hint.style.display = 'none';    
    }
    
    reader.readAsDataURL(file);
  } else {
    preview.style.display = 'none';
    hint.style.display = 'flex';
  }
});



// ============================================== close post modal ========================================= //
document.getElementById('close-modal').addEventListener('click', () => {
  const createsection = document.getElementById('section-create');
  
  createsection.style.display = 'none';
});


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// =====================================  post UI for home page ====================================== //

const createPostCard = (post) => {
  let rawPath = post.imageUrl || post.img; 
  let finalSrc = "";

  if (rawPath) {
    let cleanedPath = rawPath.replace('front_end/', '');
    
    if (!cleanedPath.startsWith('/')) {
        cleanedPath = '/' + cleanedPath;
    }
    finalSrc = cleanedPath;
  }

 

  return `
  <div class="post-card">
    <div class="post-header">
      <!-- استخدام المسار المطلق للصورة الشخصية أيضاً -->
      <img src="${post.User?.profileImg ? '/' + post.User.profileImg.replace('front_end/', '') : '/default.png'}" class="post-avatar" data-username="${post.User.username}">
      <span class="post-user">${post.User?.firstName +' '+ post.User.lastName }</span>
      <button class="more-options">•••</button>
    </div>
    
    <div class="post-media">
    ${finalSrc ? `<img src="${finalSrc}" class="post-main-image" onerror="this.src='/default.png'">` : ''}
    </div>

    <div class="post-caption-container">
      <p class="post-caption collapsed">${post.caption || ''}</p>
    </div>
    
    <div class="post-actions">
      <!-- 1. حاوية الإعجابات (الزر + العداد) -->
      <div class="action-wrapper like-wrapper" style="display: flex; align-items: center; gap: 2px;">
        <button class="action-btn like-btn" 
                data-post-id="${post.post_Id}" 
                data-owner-username="${post.User?.username}">
          <i class="${post.isLiked ? 'fa-solid' : 'fa-regular'} fa-heart" 
            ${post.isLiked ? 'style="color: #f33e58;"' : ''}></i>
        </button>
        
        <!-- العداد أصبح مستقلاً تماماً خارج الزر -->
        <span class="like-count" 
              data-post-id="${post.post_Id}" 
              style="cursor: pointer; font-weight: bold;" 
              onclick="handleLikeCountClick(this)"
              data-likes='${JSON.stringify(post.postLikes).replace(/'/g, "&apos;")}'>
          ${post.likeCount || 0}
        </span>
      </div>

      <!-- 2. حاوية التعليقات (الزر + العداد) -->
      <div class="action-wrapper comment-wrapper" style="display: flex; align-items: center; gap: 6px;">
        <button class="action-btn comment-btn" 
                data-post-id="${post.post_Id}">
          <i class="fa-regular fa-comment"></i>
        </button>
        
        <!-- العداد أصبح مستقلاً تماماً خارج الزر -->
        <span class="comment-count" 
              data-post-id="${post.post_Id}" 
              style="cursor: pointer; font-weight: bold;" 
              onclick="handleCommentCountClick('${post.post_Id}')">
          ${post.comments_count || 0}
        </span>
      </div>
    </div>
  </div>`;
};




//==================================================================================================== //
// ============================================== Caption UI ========================================= //

document.addEventListener('click', (e) => {
  const caption = e.target.closest('.post-caption');
  
  if (caption) {
    const isExpanded = caption.classList.contains('expanded');
    
    document.querySelectorAll('.post-caption.expanded').forEach(el => {
      if (el !== caption) {
        el.classList.replace('expanded', 'collapsed');
      }
    });

    if (!isExpanded) {
      caption.classList.replace('collapsed', 'expanded');
    } else {
      caption.classList.replace('expanded', 'collapsed');
    }
  } 
  else {
    document.querySelectorAll('.post-caption.expanded').forEach(el => {
      el.classList.replace('expanded', 'collapsed');
    });
  }
});





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================  Fill Profile Basic Data  ================================== //

const fillProfileData = async () => {

  const userData = await verifySession();

  if (!userData) return;

  const fields = {
    'p-username': userData.username,
    'p-full-name': `${userData.firstName} ${userData.lastName}`,
    'p-followers-count': `${userData.followersCount} `,
    'p-following-count': `${userData.followingCount} `,
  };

  Object.entries(fields).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value || '';
  });

  const imgEl = document.getElementById('p-avatar');
  if (imgEl) {
    imgEl.src = userData.profileImg ? `/${userData.profileImg}` : 'default.png';
    imgEl.onerror = () => { imgEl.src = 'default.png'; };
  }
  renderProfileGrid(userData, 'p-grid' , 'p-posts-count'); 
  loadBioSettings();
};



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================  Fill others Users Profiles  =============================== //

async function loadUserProfile(username) {

  const my_username = User_Data.username;
  if (my_username === username){
    document.querySelector('.profile-section').click();
    return;
  }

  try {
    const response = await fetch(`/api/profile/${username}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include' 
    });
    const user = await response.json();

    const currentLang = getCurrentLanguage();
    if (response.status === 403) {
      
      showSubmit(alertTranslations[currentLang].blockAlert_Profile, 'error');
      return; // نخرج من الدالة ولن نصل للـ catch
    }

    // 2. التحقق من أي أخطاء أخرى (مثل 404 أو 500)
    if (!response.ok) {
      showSubmit(alertTranslations[currentLang].Usernotfound, 'error');
    }

    const imgsorce = user.avatar ? '/' + user.avatar : '/default.png';
    
    document.getElementById('t-p-avatar').src = imgsorce || 'default.png';
    document.getElementById('t-p-username').textContent = user.username;
    document.getElementById('t-p-full-name').textContent = user.firstName + " " +user.lastName;
    document.getElementById('t-p-bio-text').textContent = user.bio || 'No bio available...';

    document.getElementById('t-p-followers-count').textContent = user.followersCount || 0;
    document.getElementById('t-p-following-count').textContent = user.followingCount || 0;

    document.getElementById('t-btn-add-friend').dataset.username = user.username;


    const followBtn = document.getElementById('t-btn-add-friend');
    const icon = followBtn.querySelector('i');
    const textSpan = followBtn.querySelector('.btn-text');
    
    if (user.isFollowing) {
      icon.className = 'fa-solid fa-user-check';
      textSpan.textContent = 'Following';
      followBtn.style.backgroundColor = '#10b981';
    } else {
      icon.className = 'fa-solid fa-user-plus';
      textSpan.textContent = 'Follow';
      followBtn.style.backgroundColor = '';
    }
    followBtn.disabled = false;
    followBtn.style.opacity = '1';

    if (user.bio) {
      fillBioDetailsInProfile(user.bio);
    }

    const messageBtn= document.getElementById('t-btn-message-user');
    messageBtn.onclick = () => openConversationInModal(user.username, user.avatar);
    
    //----------------------------- Posts Generator ------------------------------ //
    //-----------------------------=================------------------------------ //
    //-----------------------------=================------------------------------ //
    renderProfileGrid(user, 't-p-grid' ,'t-p-posts-count'); 


  } catch (error) {
    console.error('Error filling profile:', error);
  }
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================  fill Bio Details In Profile  ============================== //


function fillBioDetailsInProfile(bioData) {
  const container = document.getElementById('t-p-bio-text');
  if (!container) return;

  if (bioData && (bioData.title || bioData.interests || bioData.hobbies || bioData.location || bioData.website)) {
    let bioHtml = '<div class="mini-bio-container">';

    if (bioData.title) {
      bioHtml += `<div class="mini-bio-row"><i class="fa-solid fa-briefcase"></i><span>${escapeHTML(bioData.title)}</span></div>`;
    }
    if (bioData.interests) {
      bioHtml += `<div class="mini-bio-row"><i class="fa-solid fa-heart"></i><span>${escapeHTML(bioData.interests)}</span></div>`;
    }
    if (bioData.hobbies) {
      bioHtml += `<div class="mini-bio-row"><i class="fa-solid fa-gamepad"></i><span>${escapeHTML(bioData.hobbies)}</span></div>`;
    }
    if (bioData.location) {
      bioHtml += `<div class="mini-bio-row"><i class="fa-solid fa-location-dot"></i><span>${escapeHTML(bioData.location)}</span></div>`;
    }
    if (bioData.website) {
      bioHtml += `<div class="mini-bio-row"><i class="fa-solid fa-link"></i><a href="${escapeHTML(bioData.website)}" target="_blank">${escapeHTML(bioData.website)}</a></div>`;
    }

    bioHtml += '</div>';
    container.innerHTML = bioHtml;
  } else {
    container.innerHTML = 'No bio info available';
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ======================================  Generate Posts in any profile  ============================ //


function renderProfileGrid(user, gridId = 't-p-grid' ,Post_Count) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  
  grid.innerHTML = '';

  const posts = user?.posts || [];
  const loggedInUsername = JSON.parse(localStorage.getItem('user'))?.username; 

  if (posts.length > 0) {
    document.getElementById(Post_Count).textContent = posts.length;
    posts.forEach(post => {
      const imgSrc = post.imageUrl.startsWith('front_end/') 
        ? post.imageUrl.replace('front_end/', '/') 
        : '/' + post.imageUrl;

      const likesCount = post.likes?.length || post.Likes_count || 0;
      const commentsCount = post.comments?.length || post.comments_count || 0;


      const isLiked = post.likes?.some(like => like.liker?.username === loggedInUsername);

      
      const heartIconClass = isLiked ? 'fa-solid fa-heart liked' : 'fa-regular fa-heart';

      const userDataForPost = {
        ...user,
        currentPost: post,
        isLiked: isLiked 
      };
      
      const userDataJSON = JSON.stringify(userDataForPost).replace(/'/g, "&apos;").replace(/"/g, '&quot;');

      const postElement = `
        <div class="modern-grid-item" data-user='${userDataJSON}'>
          <div class="image-container">
            <img src="${imgSrc}" alt="Post" onerror="this.src='/default-image.png'">
          </div>
          
          <div class="grid-item-overlay">
            <div class="meta-metrics">
              <button class="modern-view-btn">
                <i class="fa-regular fa-eye"></i>
                <span>view post</span>
              </button>
              <span class="metric-badge likes">
                <i class="${heartIconClass}"></i> 
                <span class="count">${likesCount}</span>
              </span>
              <span class="metric-badge comments">
                <i class="fa-solid fa-comment"></i> 
                <span class="count">${commentsCount}</span>
              </span>
            </div>
          </div>
        </div>
      `;
      grid.insertAdjacentHTML('beforeend', postElement);
    });
    
    document.querySelectorAll('.modern-grid-item').forEach(item => {
      const viewBtn = item.querySelector('.modern-view-btn');
      
      if (viewBtn) {
        viewBtn.addEventListener('click', (e) => {
          e.stopPropagation(); 
          
          const userData = JSON.parse(item.getAttribute('data-user'));
          viewPostWithUser(userData);
        });
      }
    });
    
  } else {
    grid.innerHTML = '<div class="no-posts"><i class="fa-regular fa-images"></i><p>No posts yet.</p></div>';
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ===========================  Prepare Socket.IO for notifications  ================================= //

let SOkett = io();

function getUsernameFromLocalStorage() {
  try {
    const userString = localStorage.getItem('user');
    if (!userString || userString === "undefined") {
      return null;
    }
    
    const userData = JSON.parse(userString);
    
    if (userData && userData.username) {
      return userData.username;
    } else {
      return null;
    }
  } catch (error) {
    console.error('❌ Error parsing user data:', error);
    return null;
  }
}

//==================================================================================================== //
// =========================================  when Connect  ========================================== //

SOkett.on('connect', () => {
 
  
  const username = getUsernameFromLocalStorage();

  if (username) {
    SOkett.emit('join', username);
  } else {
    console.log('❌ [Socket] No username found!');
  }
});

SOkett.onAny((event, data) => {
  console.log('📡 ANY EVENT RECEIVED:')
})





//==================================================================================================== //
// ======================================  WHEN receive notifications  =============================== //

SOkett.on('receive_notification', (notification) => {
  fetchNotifications();
  addNotificationToTop(notification);
  
  increaseBadgeCount();
});

//==================================================================================================== //
//====================================  Update the counter when unread   ============================= //

SOkett.on('unread_count_update', (data) => {
  updateBadgeCount(data.unreadCount);
});






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//===================================   notifications Functions    =================================== //

//==================================================================================================== //
//==========================  Functions to add new notifications at top   ============================ //

function addNotificationToTop(notification) {
  const notificationsArea = document.getElementById('notifications-area');
  if (!notificationsArea) return;
  
  const emptyDiv = notificationsArea.querySelector('.empty-notifications');
  if (emptyDiv) emptyDiv.remove();
  
  const newNotificationHTML = createNotificationHTML(notification);
  
  notificationsArea.insertAdjacentHTML('afterbegin', newNotificationHTML);
  
  const newElement = notificationsArea.querySelector('.notification-item');
  if (newElement) {
    newElement.addEventListener('click', () => {
      MarkAsReaD_Notify(notification.notification_Id);
    });
  }
}

//==================================================================================================== //
//===================================  Functions for Update counter   ================================ //
function increaseBadgeCount() {
  const notificationBadge = document.getElementById('notification-badge');
  if (!notificationBadge) return;
  
  let currentCount = parseInt(notificationBadge.textContent) || 0;
  currentCount++;
  notificationBadge.textContent = currentCount > 0 ? currentCount : '';
  notificationBadge.style.display = currentCount > 0 ? 'flex' : 'none';
}

//==================================================================================================== //
//=======================================   Update counter also    =================================== //
function updateBadgeCount(count) {
  const notificationBadge = document.getElementById('notification-badge');
  if (notificationBadge) {
    notificationBadge.textContent = count > 0 ? count : '';
    notificationBadge.style.display = count > 0 ? 'flex' : 'none';
  }
}




//==================================================================================================== //
//===================================   notifications Functions UI =================================== //
function updateNotificationUI(notifications, unreadCount) {
  const notificationsArea = document.getElementById('notifications-area');
  if (!notificationsArea) return;

  updateBadgeCount(unreadCount);

  if (!notifications || notifications.length === 0) {
    notificationsArea.innerHTML = `
      <div class="empty-notifications">
        <i class="fa-regular fa-bell-slash"></i>
        <p>لا توجد إشعارات جديدة</p>
      </div>
    `;
    return;
  }

  notificationsArea.innerHTML = notifications.map(notification => {
    return createNotificationHTML(notification);
  }).join('');
  
  const notifyBtn = document.querySelector('.btn-notifications');
  if (notifyBtn) {
    notifyBtn.addEventListener('click', () => {
      document.querySelectorAll('.notification-item.unread').forEach(item => {
        item.classList.remove('unread');
        if (item.dataset.notificationId) MarkAsReaD_Notify(item.dataset.notificationId);
      });
    });
  }
}



//==================================================================================================== //
//================================  Functions to create HTML of notify  ============================== //

function createNotificationHTML(notification) {
  let icon = 'fa-regular fa-bell';
  switch (notification.actionType) {
    case 'like': icon = 'fa-solid fa-heart'; break;
    case 'comment': icon = 'fa-regular fa-comment'; break;
    case 'follower': icon = 'fa-solid fa-user-plus'; break;
    case 'follower_accepted': icon = 'fa-solid fa-user-check'; break;
    case 'message': icon = 'fa-regular fa-envelope'; break;
    case 'tag': icon = 'fa-regular fa-tag'; break;
  }

  const sender_Username = notification.sender_Username || 'User';
  const sender = notification.senderName || 'User';

  return `
    <div class="notification-item ${notification.isRead ? '' : 'unread'}"
         data-notification-id="${notification.notification_Id}">

      <div class="notification-avatar">
        <img src="${notification.senderAvatar || '/default-avatar.png'}" alt="avatar">
        <div class="notifyName">
          <span class="notify-display-name">${sender}</span>
          <span class="notify-username">@${sender_Username}</span>
        </div>
      </div>

      <div class="notification-content">
        <p class="notification-text">
          ${getNotificationText(notification)}
        </p>

        <span class="notification-time" data-created-at="${notification.createdAt}">
          <span>${formatTimeAgo(notification.createdAt)}</span>
        </span>
      </div>

      <div class="notification-icon">
        <i class="${icon}"></i>
      </div>

    </div>
  `;
}




//==================================================================================================== //
//========================================   language Functions    =================================== //

function updateUILanguage(lang, targetContainer = document) {
  if (!translations[lang]) return;

  targetContainer.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  targetContainer.querySelectorAll('[data-i18n-plh]').forEach(el => {
    const key = el.getAttribute('data-i18n-plh');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });
}



//==================================================================================================== //
//===================================  GEt notifications Functions    ================================ //

function getNotificationText(notification) {
  switch (notification.actionType) {
    case 'like':
      return `<span data-i18n="liked_post">liked your post</span>`;
    case 'comment':
      return `<span data-i18n="commented_post">commented on your post</span>`;
    case 'follower':
      return `<span data-i18n="started_following">started following you</span>`;
    case 'follower_accepted':
      return `<span data-i18n="accepted_follow">accepted your follow request</span>`;
    case 'message':
      return `<span data-i18n="sent_message">sent you a message</span>`;
    case 'tag':
      return `<span data-i18n="tagged_you">tagged you in a post</span>`;
    default:
      return `<span data-i18n="new_notification_from">New notification from</span>`;
  }
}


//==================================================================================================== //
//==========================================   timing Functions    =================================== //

function formatTimeAgo(dateString) {
  const lang = getCurrentLanguage();
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return `${seconds} ${translations[lang].seconds_ago}`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} ${minutes === 1 ? translations[lang].minute_ago : translations[lang].minutes_ago}`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? translations[lang].hour_ago : translations[lang].hours_ago}`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} ${days === 1 ? translations[lang].day_ago : translations[lang].days_ago}`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks} ${weeks === 1 ? translations[lang].week_ago : translations[lang].weeks_ago}`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} ${months === 1 ? translations[lang].month_ago : translations[lang].months_ago}`;
  const years = Math.floor(days / 365);
  return `${years} ${years === 1 ? translations[lang].year_ago : translations[lang].years_ago}`;
}




//==================================================================================================== //
//===================================  Read Update notifications Functions    ======================== //

async function MarkAsReaD_Notify(notificationId) {
  try {
    const response = await fetch(`/api/notifications/read/${notificationId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include'  
    });
    
    if (response.ok) {
      const notificationElement = document.querySelector(`.notification-item[data-notification-id="${notificationId}"]`);
      if (notificationElement) {
        notificationElement.classList.remove('unread');
      }
      
      const currentBadge = document.getElementById('notification-badge');
      if (currentBadge) {
        let count = parseInt(currentBadge.textContent) || 0;
        count = Math.max(0, count - 1);
        updateBadgeCount(count);
      }
    }
  } catch (error) {
    console.error('Error marking as read:', error);
  }
}



//==================================================================================================== //
//=================  Fetch from Server to Get notifications Functions without Socket   =============== //
async function fetchNotifications() {
  try {
    const response = await fetch('/api/notifications', {
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include'  
    });
    const data = await response.json();
    
    if (data.success) {
      updateNotificationUI(data.notifications, data.unreadCount);
    }
  } catch (error) {
    console.error('❌ Error fetching notifications:', error);
  }
}




//==================================================================================================== //
//=========================================   manual btn refresh   =================================== //


document.getElementById('btn-refresh-notify')?.addEventListener('click', () => {
  fetchNotifications();
});





//==================================================================================================== //
//===================================  Open notifications section  =================================== //

let initialFetchDone = false;

const observer = new MutationObserver(() => {
  const section = document.getElementById('section-notifications');
  if (section && section.style.display !== 'none') {
    if (!initialFetchDone) {
      fetchNotifications();
      initialFetchDone = true;
    }
  } else if (section && section.style.display === 'none') {
    initialFetchDone = false;
  }
});

const sectionElement = document.getElementById('section-notifications');
if (sectionElement) {
  observer.observe(sectionElement, { attributes: true });
}
function updateTimes() {
  document.querySelectorAll('.notification-time').forEach(el => {
    const createdAt = el.getAttribute('data-created-at');
    if (createdAt) el.textContent = formatTimeAgo(createdAt);
  });
}

setInterval(updateTimes, 60000);







// =================================================================================================== //
// =================================================================================================== //
// =================================================================================================== //
// =================================================================================================== //

async function handleHomeSearch(query) {
  const resultsContainer = document.getElementById('home-search-results');
  
  if (!query || !query.trim()) {
    resultsContainer.classList.add('hidden');
    return;
  }

  try {
    const response = await fetch(`/api/users_search?query=${encodeURIComponent(query.trim())}`);
    const res = await response.json();

    if (res.success && res.data && res.data.length > 0) {
      resultsContainer.innerHTML = res.data.map(u => {
        const avatarSrc = u.avatar ? '/' + u.avatar : (u.profileImg ? '/' + u.profileImg : '/default-avatar.png');
        
        return `
          <div class="H_search_item" data-username="${u.username}">
            <div class="Hconv-avatar">
              <img src="${avatarSrc}" alt="avatar">
              <span class="username">@${u.username}</span>
            </div>
            <div class="search-info">
              <button id="t-btn-message-user" class="expand-btn btn-message" onclick="openConversationInModal('${u.username}','${u.avatar}')">
                <i class="fa-solid fa-paper-plane"></i>
                <span class="btn-text" data-i18n="message">Message</span>
              </button>
            </div>
          </div>
        `;
      }).join('');
      


      resultsContainer.classList.remove('hidden');
    } else {
      resultsContainer.classList.add('hidden');
    }
  } catch (err) {
    console.error("❌ Home Search Error:", err);
    resultsContainer.classList.add('hidden');
  }
}

// الربط مع حقل الإدخال
document.getElementById('home-user-search')?.addEventListener('input', (e) => {
  handleHomeSearch(e.target.value);
});



//==================================================================================================== //
//==================================================================================================== //
// ============================================= Alerts ============================================== //
function showSubmit(message, type = 'success') {
  const alertEl = document.createElement('div');
  
  alertEl.className = `custom-alert-container ${type}`;
  
  const iconClass = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';
  
  alertEl.innerHTML = `
    <div class="custom-alert-icon">
      <i class="${iconClass}"></i>
    </div>
    <span class="custom-alert-message">${message}</span>
  `;
  
  document.body.appendChild(alertEl);
  
  setTimeout(() => {
    alertEl.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    alertEl.classList.remove('show');
    
    alertEl.addEventListener('transitionend', () => {
      alertEl.remove();
    });
  }, 3000);
}