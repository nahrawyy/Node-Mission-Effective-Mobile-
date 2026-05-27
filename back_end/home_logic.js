//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  quick Security Check   ========================================= //

const loadUserData = () => {
  const userString = localStorage.getItem('user');

  if (userString && userString !== "undefined") {
    try {
      const user = JSON.parse(userString);
      
      const nameElement = document.getElementById('user_name');
      const imgElement = document.getElementById('user_profile_img');

      if (nameElement) {
        nameElement.textContent = `${user.firstName} ${user.lastName}`;
      }
      
      if (imgElement && user.profileImg) {
        imgElement.src = `/${user.profileImg}`;
      }
      
    } catch (e) {
      console.error("Local storage sync error:", e);
    }
  }
};




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=====================================  security Checl   ============================================ //

const verifySession = async () => {
  try {
    const response = await fetch('/api/verify', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Session invalid on server');
    }

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('user', JSON.stringify(data.user));
      
      const nameElement = document.getElementById('user_name');
      if (nameElement) {
        nameElement.textContent = `${data.user.firstName} ${data.user.lastName}`;
      }

      if (data.user && data.user.role === 'admin') {
        const existingAdminBtn = document.querySelector('.btn-admin');
        
        if (!existingAdminBtn) {
          const navContainer = document.querySelector('.nav-menu');
          
          if (navContainer) {
            const adminBtn = document.createElement('button');
            adminBtn.className = 'nav-btn btn-admin';
            adminBtn.id = 'Admin-Btn';
            adminBtn.innerHTML = `
              <i class="fa-solid fa-user-shield"></i> 
              <span data-i18n="adminBtn">Admin Dashboard</span>
            `;
            
            navContainer.prepend(adminBtn);
            
          }
        }
      }
      

      return data.user;
    }
  } catch (error) {
    console.error('Security Check Failed:', error);
    
    localStorage.clear();
    window.location.href = '/log.html';
  }
};


//==================================================================================================== //
//==================================================================================================== //

document.addEventListener('DOMContentLoaded', () => {
  loadUserData();
  
  verifySession();
});






//==================================================================================================== //
//==================================================================================================== //
////// ====================================== URl Changer ========================================= /////


const updateURL = (sectionId, username = null) => {
  let path;
  
  if (sectionId === 'section-UsersPages' && username) {
    path = `/${username}`;
  } else {
    path = `/${sectionId.replace('section-', '')}`;
  }
  
  if (window.location.pathname !== path) {
    history.pushState({ sectionId, username }, "", path);
  }
};




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Navigation System   ============================================ //

const setupNavigation = () => {
  const sectionMap = {
    'btn-admin': 'section-Admin-Dashboard',
    'btn-home': 'section-home',
    'btn-messages': 'section-messages',
    'btn-notifications': 'section-notifications',
    'btn-settings': 'section-settings',
    'profile-section': 'section-profile',
    'post-avatar' : 'section-UsersPages',
    'H_search_item': 'section-UsersPages'
  };

  const switchSection = (targetId, updateHistory = true, username = null) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    document.querySelectorAll('.content-section').forEach(s => s.style.display = 'none');
    target.style.display = 'flex';

    if (updateHistory) updateURL(targetId, username);

    const btnClass = Object.keys(sectionMap).find(key => sectionMap[key] === targetId);
    
    const allButtons = document.querySelectorAll('.nav-btn, .profile-section, .post-avatar','.H_search_item');
    
    allButtons.forEach(btn => {
      btn.classList.remove('active');
      const activeBtn = document.querySelector(`.${btnClass}`);
      if (activeBtn) {
        activeBtn.classList.add('active');
      } else {
          
        setTimeout(() => {
          const btn = document.querySelector(`.${btnClass}`);
          if (btn) btn.classList.add('active');
        }, 500); 
      }
    });


    if (targetId === 'section-profile') {
      const userString = localStorage.getItem('user');
      if (userString && userString !== "undefined") {
        try {
          const userData = JSON.parse(userString);
          if (typeof fillProfileData === 'function') {
            fillProfileData(userData);
          }
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    }
    if (targetId === 'section-UsersPages' && username) {
      loadUserProfile(username);
      close_search_result();
    } else if (targetId === 'section-home' && typeof fetchPosts === 'function') {
      fetchPosts();
    }else if (targetId === 'section-settings' && typeof loadSettingsFromServer === 'function') {
      loadSettingsFromServer();
    }else if (targetId === 'section-Admin-Dashboard' && typeof loadAdminDashboardData === 'function') {
      loadAdminDashboardData();
    }
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-message')) {
      return;
    }
    const btn = e.target.closest('.nav-btn, .profile-section, .post-avatar, .H_search_item');
    if (!btn) return;
    
    
    const specificClass = Array.from(btn.classList).find(cls => sectionMap[cls]);
    
    if (specificClass) {
      let username = btn.dataset.username || null;
      switchSection(sectionMap[specificClass], true, username);
    }
  });

  window.onpopstate = (e) => {
    const sectionId = e.state?.sectionId || 'section-home';
    const username = e.state?.username || null;
    switchSection(sectionId, false, username);
  };

  const currentPath = window.location.pathname.substring(1);
  const isUsernamePath = currentPath && !document.getElementById(`section-${currentPath}`);
  
  if (isUsernamePath) {
    switchSection('section-UsersPages', false, currentPath);
  } else {
    const initialSection = document.getElementById(`section-${currentPath}`) ? `section-${currentPath}` : 'section-home';
    switchSection(initialSection, false);
  }
};

document.addEventListener('DOMContentLoaded', setupNavigation);


///
function close_search_result() {
  const searchPairs = [
    { inputId: 'home-user-search', resultId: 'home-search-results' },
    { inputId: 'admin-user-search', resultId: 'admin-search-results' },
    { inputId: 'msg-user-search', resultId: 'msg-search-results' }
  ];

  searchPairs.forEach(pair => {
    const input = document.getElementById(pair.inputId);
    const results = document.getElementById(pair.resultId);

  
    if (input) {
      input.value = '';
    }

    if (results) {
      results.innerHTML = '';
      results.classList.add('hidden');
    }
  });

  document.addEventListener('click', (e) => {
    const searchPairs = [
      { inputId: 'home-user-search', resultId: 'home-search-results' },
      { inputId: 'admin-user-search', resultId: 'admin-search-results' },
      { inputId: 'msg-user-search', resultId: 'msg-search-results' }
    ];
  
    const clickedOutside = searchPairs.every(pair => {
      const input = document.getElementById(pair.inputId);
      const results = document.getElementById(pair.resultId);
      
      return !(input && input.contains(e.target)) && !(results && results.contains(e.target));
    });
  
    if (clickedOutside) {
      close_search_result();
    }
  });
}


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Create Post Part   ============================================= //
const createPostBtn = document.querySelector('.create-trigger');

createPostBtn.addEventListener('click', () => {
  const modalContainer = document.getElementById('section-create');
  modalContainer.style.display = 'flex';
});
//==================================================================================================== //
//==================================================================================================== //


document.getElementById('submitPostBtn').addEventListener('click', async () => {
  const fileInput = document.getElementById('postImageInput');
  const caption = document.getElementById('postCaption').value;
  const hideLikes = document.getElementById('hideLikes').checked;
  const blockComments = document.getElementById('blockComments').checked;

  const userData = JSON.parse(localStorage.getItem('user'));

  if (!fileInput.files[0]) return showSubmit("الرجاء اختيار صورة!");

  const formData = new FormData();
  formData.append('uploadType', 'post');
  
  formData.append('caption', caption);
  formData.append('userId', userData.user_Id);
  formData.append('likes_state', hideLikes ? 'hide' : 'appear');
  formData.append('commants_state', blockComments ? 'block' : 'available');

  formData.append('image', fileInput.files[0]);

  formData.forEach((value, key) => {
  });

  try {
    const response = await fetch('/api/create_post', {
      method: 'POST',
      body: formData
    });


    const currentLang = getCurrentLanguage();
    if (response.ok) {
      showSubmit(alertTranslations[currentLang].Post_Created_Succ, 'error');
      location.reload();
    }
    else if (response.status === 406) {
      showSubmit(alertTranslations[currentLang].create_Post_Ban, 'error');
      
      console.warn("User is restricted:", data.msg);
    }
    
  } catch (error) {
    console.error("خطأ في الإرسال:", error);
  }
});



//==================================================================================================== //
//==================================================================================================== //
// ===========================================   Log out   =========================================== //

const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    try {
      const response = await fetch('/api/auth/logout', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });


      localStorage.removeItem('user'); 
      localStorage.removeItem('token'); 


      window.location.href = '/log.html'; 

    } catch (error) {
      console.error("Logout failed:", error);
      localStorage.clear();
      window.location.href = '/log.html';
    }
  });
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================== Feeds Part  ============================================= //
// ===================================== get posts for home ========================================== //


let currentPage = 1;
let isLoading = false;
let hasMore = true;

const fetchPosts = async (isNewLoad = false) => {
  const feedContainer = document.getElementById('news-feed');
  if (!feedContainer || isLoading || (!hasMore && !isNewLoad)) return;

  if (isNewLoad) {
    currentPage = 1;
    hasMore = true;
    feedContainer.innerHTML = '';
  }

  isLoading = true;

  try {
    const token = localStorage.getItem('userToken');
    const response = await fetch(`/api/all?page=${currentPage}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const result = await response.json();

    if (result.success) {
      if (currentPage === 1 && result.data.length === 0) {
        feedContainer.innerHTML = '<p class="no-posts">No posts yet.</p>';
        hasMore = false;
        return;
      }

      const postsHTML = result.data.map(post => createPostCard(post)).join('');
      feedContainer.insertAdjacentHTML('beforeend', postsHTML);

      hasMore = result.hasMore;
      currentPage++;
    }
  } catch (error) {
    console.error("❌ Error fetching posts:", error);
  } finally {
    isLoading = false;
  }
};

const homeBtn = document.getElementById('btn_home'); 

if (homeBtn) {
  homeBtn.addEventListener('click', () => {
    fetchPosts();
  });
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//================================   Toggle Lieks on home Page Posts ================================= //

const toggleLike = async (btn, heartIcon) => {
  const post_Id = btn.getAttribute('data-post-id');
  const postOwner_Username = btn.getAttribute('data-owner-username');

  try {
    const response = await fetch('/api/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ post_Id, postOwner_Username })
    });

    const currentLang = getCurrentLanguage();

    if (response.status === 406) {
      // استخدام دالة العرض مع رسالة التقييد الخاصة بالإعجاب
      showSubmit(alertTranslations[currentLang].like_Post_Ban, 'error');
      return; // إيقاف تنفيذ الدالة هنا
    }
    const data = await response.json();

    if (data.success) {
      
      if (data.liked) {
        heartIcon.classList.replace('fa-regular', 'fa-solid');
        heartIcon.style.color = '#f33e58';
        showSubmit(alertTranslations[currentLang].like_Okay, 'success');
      } else {
        heartIcon.classList.replace('fa-solid', 'fa-regular');
        heartIcon.style.color = ''; 
        showSubmit(alertTranslations[currentLang].like_drop, 'error');
      }

      const countSpan = btn.querySelector('.like-count');
      if (countSpan) {
        let currentCount = parseInt(countSpan.innerText) || 0;
        countSpan.innerText = data.liked ? currentCount + 1 : Math.max(0, currentCount - 1);
      }
    }

  } catch (err) {
    console.error('Network Error:', err);
    heartIcon.classList.toggle('fa-regular');
    heartIcon.classList.toggle('fa-solid');
  }
};

//==================================================================================================== //
//===================================== call the toggle Func  ======================================== //

document.getElementById('news-feed').addEventListener('click', (e) => {
  const likeBtn = e.target.closest('.like-btn');
  if (likeBtn) {
    const heartIcon = likeBtn.querySelector('i');
    
    heartIcon.classList.toggle('fa-regular');
    heartIcon.classList.toggle('fa-solid');
    heartIcon.style.color = heartIcon.classList.contains('fa-solid') ? '#f33e58' : '';

    toggleLike(likeBtn, heartIcon);
  }
});


//==================================================================================================== //
//======================================  Update Feeds  ============================================== //

window.addEventListener('scroll', () => {
  const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

  if (scrollTop + clientHeight >= scrollHeight - 100) {
    fetchPosts();
  }
});






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
// ----------------------------------------- send follow --------------------------------------------- //

async function toggleFollow(username, btnElement) {
  if (!username || !btnElement) return;

  const originalText = btnElement.textContent.trim();
  const originalClass = btnElement.className;
  
  const icon = btnElement.querySelector('i');
  const textSpan = btnElement.querySelector('.btn-text');

  if (icon && textSpan) {
    icon.className = 'fa-solid fa-spinner fa-spin';
    textSpan.textContent = '...';
  } else {
    btnElement.textContent = '...';
  }
  
  btnElement.disabled = true;
  
  try {
    const response = await fetch(`/api/send-follow/${username}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });
    
    const data = await response.json();
    
    if (data.success) {
      if (btnElement.id === 't-btn-add-friend') {
        await loadUserProfile(username);
      } else {
        if (data.action === 'followed' || data.status === 'accepted') {
          btnElement.textContent = 'Followed';
          btnElement.className = 'action-profile-btn followed-btn-green';
        } else if (data.action === 'requested' || data.status === 'pending') {
          btnElement.textContent = 'Requested';
          btnElement.className = 'action-profile-btn requested-btn';
        } else {
          btnElement.textContent = 'Follow';
          btnElement.className = 'action-profile-btn follow-btn';
        }
        btnElement.disabled = false;
      }

      showSubmit(data.action === 'followed' ? '✅ تمت المتابعة' : '✅ تم إلغاء المتابعة');

    } else {
      resetButton(btnElement, icon, textSpan, originalText, originalClass);
      showSubmit(`❌ ${data.msg}`);
    }
  } catch (error) {
    resetButton(btnElement, icon, textSpan, originalText, originalClass);
    showSubmit('❌ حدث خطأ في الاتصال');
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//================================   Ruturn Control btn to original if err   ========================= //

function resetButton(btn, icon, textSpan, originalText, originalClass) {
  btn.disabled = false;
  btn.className = originalClass;
  if (icon && textSpan) {
    icon.className = 'fa-solid fa-user-plus'; 
    textSpan.textContent = originalText;
  } else {
    btn.textContent = originalText;
  }
}

//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//================================   Toggle follow Call Func    ====================================== //
//=============================   in the USer Profile follow Btn   =================================== //

document.getElementById('t-btn-add-friend')?.addEventListener('click', async (e) => {
  const btn = e.currentTarget;
  const username = btn.dataset.username;
  toggleFollow(username, btn); 
});

//==================================================================================================== //
//=================================  in the Modal follow Btn  ======================================== //
document.getElementById('universal-modal')?.addEventListener('click', async (e) => {
  const btn = e.target.closest('.action-profile-btn');
  
  if (btn && !btn.disabled && !btn.classList.contains('blocked-btn')) {
    const username = btn.dataset.username;
    toggleFollow(username, btn);
  }
});


// ================================================================================================================ //
// ================================================================================================================ //