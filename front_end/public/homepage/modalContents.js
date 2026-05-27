const Security_Check_Modal = {
  title: '🔒 Identity Verification', 
  html: `
    <form class="password-check-container" id="modal-password-form" onsubmit="event.preventDefault();">
      <p class="security-desc" data-i18n="modal_security_desc">
        To protect your data, please enter your current password first to access settings.
      </p>
      <div class="modal-form-group">
        <input type="password" id="modal-check-password" placeholder="Enter your password here" class="modal-input-pass" data-i18n-plh="modal_password_placeholder">
      </div>
      <div class="modal-btn-wrapper">
        <button type="submit" id="confirm-password-btn" class="modern-submit-btn">
          <i class="fa-solid fa-shield-halved"></i> <span data-i18n="modal_confirm_btn">Confirm Identity</span>
        </button>
      </div>
    </form>
  `
};

const Change_Password_Modal = {
  title: '🔐 Change Password',
  html: `
    <div class="password-change-modal-container">
      
      <form id="password-step-1" class="password-modal-step-form" onsubmit="event.preventDefault();">
        <p class="security-step-desc" data-i18n="modal_change_desc_step1">
          To protect your account, please enter your current password first to verify your identity.
        </p>
        <div class="form-group">
          <label class="modal-field-label" data-i18n="modal_label_old_pass">Current Password</label>
          <input type="password" id="modal-old-password" placeholder="******" class="modal-input-field" data-i18n-plh="modal_old_pass_placeholder">
        </div>
        <div class="modal-btn-action-wrapper">
          <button type="submit" id="verify-old-password-btn" class="modern-submit-btn">
            <i class="fa-solid fa-shield-halved"></i> <span data-i18n="modal_btn_verify">Verify Identity</span>
          </button>
        </div>
      </form>

      <form id="password-step-2" class="password-modal-step-form" style="display: none;" onsubmit="event.preventDefault();">
        <p class="security-step-desc" data-i18n="modal_change_desc_step2">
          Verification successful! Now enter your new password and confirm it.
        </p>
        <div class="form-group">
          <label class="modal-field-label" data-i18n="modal_label_new_pass">New Password</label>
          <input type="password" id="modal-new-password" placeholder="••••••••" class="modal-input-field" data-i18n-plh="modal_new_pass_placeholder">
        </div>
        <div class="form-group">
          <label class="modal-field-label" data-i18n="modal_label_confirm_pass">Confirm New Password</label>
          <input type="password" id="modal-confirm-password" placeholder="••••••••" class="modal-input-field" data-i18n-plh="modal_confirm_pass_placeholder">
        </div>
        <div class="modal-btn-action-wrapper">
          <button type="submit" id="submit-new-password-btn" class="modern-submit-btn">
            <i class="fa-solid fa-check-double"></i> <span data-i18n="modal_btn_update">Update Password</span>
          </button>
        </div>
      </form>

    </div>
  `
};

const Post_content = {
  'view-post': {
    title: 'Post Details',
    html: `
      <div class="post-view-modal">
        <div class="media-column">
          <img class="post-image" id="modal-post-image" src="" alt="Post">
        </div>
        <div class="content-column">
          <div class="owner-info">
            <img class="owner-avatar" id="modal-post-owner-avatar" src="" alt="Owner">
            <div class="owner-details">
              <div class="owner-name" id="modal-post-owner-name"></div>
              <div class="owner-username" id="modal-post-owner-username"></div>
            </div>
          </div>
          <div class="caption" id="modal-post-caption"></div>
          <div class="stats-row">
            <span class="stat-item likes"><i class="fa-solid fa-heart"></i> <span id="modal-post-likes">0</span></span>
            <span class="stat-item comments"><i class="fa-solid fa-comment"></i> <span id="modal-post-comments">0</span></span>
          </div>
          <div class="comments-section">
            <div class="section-title" data-i18n="modal_comments_header">COMMENTS</div>
            <div id="modal-comments-list"></div>
          </div>
          <div class="add-comment">
            <textarea class="comment-input" id="modal-comment-text" placeholder="Write a comment..." rows="2" data-i18n-plh="modal_comment_placeholder"></textarea>
            <button class="submit-btn" id="modal-submit-comment">
              <i class="fa-regular fa-paper-plane"></i>
              <span data-i18n="modal_comment_btn">Comment</span>
            </button>
          </div>
        </div>
      </div>
    `
  }
};

const Post_Likers = {
  'view-likers': {
    title: 'Likes',
    html: `
      <div class="likers-modal-container">
        <div id="modal-likers-list" class="likers-list"></div>
      </div>
    `
  }
};

const Block_Content = {
  'btn-block-user': {
    title: 'Account Action Control',
    html: `
      <div class="modern-settings block-modal">
        <div class="user-info">
          <div class="avatar-wrapper">
            <img id="block-user-avatar" src="/default-avatar.png" alt="Avatar">
          </div>
          <div class="user-meta">
            <strong id="block-user-name" data-i18n="loading_text">Loading...</strong>
            <p>@<span id="block-user-username" data-user-id="">username</span></p>
          </div>
        </div>

        <div id="admin-action-selector" class="admin-selector-box" style="display: none;">
          <label class="selector-option">
            <input type="radio" name="admin-action-type" value="block" checked>
            <span><i class="fa-solid fa-user-slash"></i> <span data-i18n="normal_block">Normal Block</span></span>
          </label>
          <label class="selector-option">
            <input type="radio" name="admin-action-type" value="restrict" >
            <span><i class="fa-solid fa-gavel"></i> <span data-i18n="admin_enforcement">Admin Enforcement</span></span>
          </label>
        </div>
        
        <div id="admin-restriction-controls" class="admin-zone-box" style="display: none;">
          <div class="admin-header">
            <i class="fa-solid fa-user-gear"></i>
            <h3 data-i18n="admin_tools_title">Admin Enforcement Tools</h3>
          </div>
          <p class="admin-sub" data-i18n="admin_tools_sub">Select the restrictions you want to apply to this account:</p>
          
          <div class="restrictions-list">
            <div class="restriction-item active-restrict">
              <span class="restrict-label"><i class="fa-solid fa-pen-to-square"></i> <span data-i18n="restrict_posts">Restrict Creating Posts</span></span>
              <label class="toggle-switch">
                <input type="checkbox" id="restrict-posts" checked>
                <span class="switch-slider"></span>
              </label>
            </div>
            <div class="restriction-item active-restrict">
              <span class="restrict-label"><i class="fa-solid fa-comment-dots"></i> <span data-i18n="restrict_comments">Restrict Comments</span></span>
              <label class="toggle-switch">
                <input type="checkbox" id="restrict-comments" checked>
                <span class="switch-slider"></span>
              </label>
            </div>
            <div class="restriction-item active-restrict">
              <span class="restrict-label"><i class="fa-solid fa-envelope"></i> <span data-i18n="restrict_messages">Restrict Messages</span></span>
              <label class="toggle-switch">
                <input type="checkbox" id="restrict-messages" checked>
                <span class="switch-slider"></span>
              </label>
            </div>
            <div class="restriction-item active-restrict">
              <span class="restrict-label"><i class="fa-solid fa-heart"></i> <span data-i18n="restrict_likes">Restrict Likes</span></span>
              <label class="toggle-switch">
                <input type="checkbox" id="restrict-likes" checked>
                <span class="switch-slider"></span>
              </label>
            </div>
            <div class="restriction-item">
              <span class="restrict-label"><i class="fa-solid fa-ghost"></i> <span data-i18n="shadow_ban">Shadow Ban</span></span>
              <label class="toggle-switch">
                <input type="checkbox" id="restrict-shadow">
                <span class="switch-slider"></span>
              </label>
            </div>
          </div>

          <div class="input-group duration-group">
            <label for="restrict-expiry">
              <span data-i18n="restrict_expiry_label">Restriction Expiry</span> 
              <span class="optional" data-i18n="leave_empty_permanent">(Leave empty for Permanent)</span>
            </label>
            <input type="datetime-local" id="restrict-expiry">
          </div>
        </div>

        <div class="warning-box" id="standard-block-warning">
          <div class="warning-header">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <h3 data-i18n="block_warning_title">Are you sure you want to block this user?</h3>
          </div>
          <p class="warning-sub" data-i18n="block_warning_sub">Blocked users cannot:</p>
          <ul class="warning-list">
            <li><i class="fa-solid fa-ban"></i> <span data-i18n="warning_send_messages">Send you messages</span></li>
            <li><i class="fa-solid fa-heart-crack"></i> <span data-i18n="warning_like_comment">Like or comment on your posts</span></li>
            <li><i class="fa-solid fa-user-xmark"></i> <span data-i18n="warning_follow_you">Follow you</span></li>
          </ul>
        </div>

        <div class="input-group">
          <label for="block-reason">
            <span data-i18n="enforcement_reason_label">Enforcement Reason</span> 
            <span class="required" id="reason-required-star" style="display:none;">*</span>
          </label>
          <textarea id="block-reason" rows="3" placeholder="Why are you taking this action?" data-i18n-plh="block_reason_placeholder"></textarea>
        </div>

        <button class="save-btn dynamic-block-btn" id="confirm-block-btn">
          <i class="fa-solid fa-user-shield"></i> 
          <span id="block-btn-text" data-i18n="block_user_btn">Block User</span>
        </button>
      </div>
    `
  }
};

const Profile_Modal = {
  'btn-notifications': {
    title: 'Notification Preferences',
    html: `
      <div class="modern-settings">
        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-envelope" style="color: #10b981;"></i>
              <h4 data-i18n="notif_dm_title">Direct Messages</h4>
            </div>
            <p data-i18n="notif_dm_desc">Receive push notifications for new private messages.</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked id="notify-messages">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-heart" style="color: #f43f5e;"></i>
              <h4 data-i18n="notif_likes_title">Likes & Reactions</h4>
            </div>
            <p data-i18n="notif_likes_desc">Notify me when someone likes or reacts to my posts.</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked id="notify-likes">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-user-plus" style="color: #3b82f6;"></i>
              <h4 data-i18n="notif_followers_title">New Followers</h4>
            </div>
            <p data-i18n="notif_followers_desc">Get notified when someone starts following your account.</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="notify-followers">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-comment" style="color: #10b981;"></i>
              <h4 data-i18n="notif_comments_title">Comments</h4>
            </div>
            <p data-i18n="notif_comments_desc">Notify me when someone comments on my posts.</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked id="notify-comments">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-eye" style="color: #6366f1;"></i>
              <h4 data-i18n="notif_visits_title">Profile Visits</h4>
            </div>
            <p data-i18n="notif_visits_desc">Get notified when someone views your profile page.</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="notify-visits">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-user-slash" style="color: #ef4444;"></i>
              <h4 data-i18n="notif_alerts_title">Blocking Alerts</h4>
            </div>
            <p data-i18n="notif_alerts_desc">Receive a discreet update if someone restricts your account.</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="notify-blocks">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-moon" style="color: #8b5cf6;"></i>
              <h4 data-i18n="notif_quiet_title">Quiet Mode</h4>
            </div>
            <p data-i18n="notif_quiet_desc">Pause all notifications during specific hours.</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="quiet-mode">
            <span class="slider round"></span>
          </label>
        </div>

        <button class="save-btn" id="save-settings-btn" data-i18n="btn_save_changes">Save All Changes</button>
      </div>`
  },
  'btn-security': {
    title: 'Privacy & Security',
    html: `
      <div class="modern-settings">
        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-user-shield" style="color: #6366f1;"></i>
              <h4 data-i18n="sec_private_title">Private Account</h4>
            </div>
            <p data-i18n="sec_private_desc">When your account is private, only people you approve can see your photos and videos.</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="private-acc">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-key" style="color: #f59e0b;"></i>
              <h4 data-i18n="sec_2fa_title">Two-Factor Authentication</h4>
            </div>
            <p data-i18n="sec_2fa_desc">We'll ask for a login code if we notice an attempted login from an unrecognized device.</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked id="2fa-toggle">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-bell-circle-exclamation" style="color: #10b981;"></i>
              <h4 data-i18n="sec_alerts_title">Login Alerts</h4>
            </div>
            <p data-i18n="sec_alerts_desc">Get an instant notification if someone logs into your account from a new location.</p>
          </div>
          <label class="switch">
            <input type="checkbox" checked id="login-alerts">
            <span class="slider round"></span>
          </label>
        </div>

        <div class="setting-row">
          <div class="setting-info">
            <div class="title-with-icon">
              <i class="fa-solid fa-laptop-medical" style="color: #3b82f6;"></i>
              <h4 data-i18n="sec_devices_title">Where You're Logged In</h4>
            </div>
            <p id="active-device-text">Currently active: 1 Device (Windows PC - Tanta, Egypt)</p>
          </div>
          <i class="fa-solid fa-chevron-right" style="color: var(--text-secondary); cursor: pointer;"></i>
        </div>

        <button class="save-btn" id="change-pass-btn" style="background: var(--control-group-bg); color: var(--text-main); margin-bottom: 8px; border: 1px solid var(--border-color);">
          <i class="fa-solid fa-lock"></i> <span data-i18n="btn_change_password">Change Password</span>
        </button>

        <button class="save-btn" id="save-security-btn" data-i18n="btn_update_security">Update Security Settings</button>
      </div>`
  },
  'btn-bio': {
    title: 'Edit Professional Info',
    html: `
      <div class="modern-settings">
        <div class="input-group">
          <label class="input-label">
            <i class="fa-solid fa-briefcase"></i> <span data-i18n="bio_title_label">Professional Title</span>
          </label>
          <input type="text" class="modern-input" id="p-title" placeholder="e.g. Full Stack Developer" data-i18n-plh="bio_title_plh">
        </div>

        <div class="input-group">
          <label class="input-label">
            <i class="fa-solid fa-star"></i> <span data-i18n="bio_interests_label">Interests</span>
          </label>
          <input type="text" class="modern-input" id="p-interests" placeholder="e.g. AI, UI/UX Design, Space" data-i18n-plh="bio_interests_plh">
          <small class="input-hint" data-i18n="bio_interests_hint">Separate interests with commas</small>
        </div>

        <div class="input-group">
          <label class="input-label">
            <i class="fa-solid fa-palette"></i> <span data-i18n="bio_hobbies_label">Hobbies</span>
          </label>
          <input type="text" class="modern-input" id="p-hobbies" placeholder="e.g. Photography, Swimming, Chess" data-i18n-plh="bio_hobbies_plh">
        </div>

        <div class="input-group">
          <label class="input-label">
            <i class="fa-solid fa-location-dot"></i> <span data-i18n="bio_location_label">Location</span>
          </label>
          <input type="text" class="modern-input" id="p-location" placeholder="e.g. Cairo, Egypt" data-i18n-plh="bio_location_plh">
        </div>

        <div class="input-group">
          <label class="input-label">
            <i class="fa-solid fa-link"></i> <span data-i18n="bio_website_label">Website or Portfolio</span>
          </label>
          <input type="url" class="modern-input" id="p-website" placeholder="https://yourwork.com" data-i18n-plh="bio_website_plh">
        </div>

        <button class="save-btn" id="save-bio-btn" data-i18n="btn_update_bio">Update Profile Info</button>
      </div>`
  }
};




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  Modal first Setup  ====================================== //

function setupModals() {
  const modal = document.getElementById('universal-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.getElementById('notifBtn-close');

  if (!modal) return;

  function openModal(title, html, callbacks = {}) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.style.display = 'flex';

    updateUILanguage(getCurrentLanguage());
    Object.keys(callbacks).forEach(selector => {
      const element = document.getElementById(selector);
      if (element && callbacks[selector]) {
        element.addEventListener('click', callbacks[selector]);
      }
    });
  }

  document.querySelectorAll('.expand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      let btnType = Array.from(btn.classList).find(cls => Profile_Modal[cls]);
      
      if (btnType) {
        openModal(Profile_Modal[btnType].title, Profile_Modal[btnType].html);
      
        if (btnType === 'btn-bio') {
          loadBioSettings();
          setTimeout(() => {
            document.getElementById('save-bio-btn')?.addEventListener('click', saveBioSettings);
          }, 150);
        } else if (btnType === 'btn-notifications') {
          loadNotificationSettings();
          setTimeout(() => {
            document.getElementById('save-settings-btn')?.addEventListener('click', saveNotificationSettings);
          }, 150);
        } else if (btnType === 'btn-security') {
          loadSecuritySettings();
          setTimeout(() => {
            document.getElementById('save-security-btn')?.addEventListener('click', saveSecuritySettings);
          }, 150);
        }
      
        return;
      }
      
      btnType = Array.from(btn.classList).find(cls => Block_Content[cls]);

      if (btnType) {
        openModal(Block_Content[btnType].title, Block_Content[btnType].html, {
          'confirm-block-btn': () => handleBlockOrRestrictSubmit() 
        });
        
       
        setTimeout(async () => {
          fillBlockUserData();
          
          const myData = await verifySession();
          
          if (myData && myData.role === 'admin') {
            document.getElementById('admin-action-selector').style.display = 'flex';
            
            const adminControls = document.getElementById('admin-restriction-controls');
            const standardWarning = document.getElementById('standard-block-warning');
            const reasonStar = document.getElementById('reason-required-star');
            const btnText = document.getElementById('block-btn-text');
            const btnIcon = document.querySelector('#confirm-block-btn i');
            const confirmBtn = document.getElementById('confirm-block-btn');

            btnText.textContent = 'Block User (As you are normal User)';

            const updateAdminUI = (mode) => {
              if (mode === 'restrict') {
                adminControls.style.display = 'block';
                standardWarning.style.display = 'none';
                reasonStar.style.display = 'inline';
                btnText.textContent = 'Apply Admin Restrictions';
                if (btnIcon) btnIcon.className = 'fa-solid fa-gavel';
                confirmBtn.className = 'save-btn dynamic-block-btn';
              } else {
                adminControls.style.display = 'none';
                standardWarning.style.display = 'block';
                reasonStar.style.display = 'none';
                btnText.textContent = 'Block User (As you are normal User)';
                if (btnIcon) btnIcon.className = 'fa-solid fa-user-shield';
                confirmBtn.className = 'save-btn dynamic-block-btn';
              }
              updateUILanguage(currentLang);
            };

            document.getElementsByName('admin-action-type').forEach(radio => {
              radio.addEventListener('change', (e) => updateAdminUI(e.target.value));
            });

            adminControls.addEventListener('change', (e) => {
              if (e.target.type === 'checkbox') {
                const itemRow = e.target.closest('.restriction-item');
                if (itemRow) {
                  e.target.checked ? itemRow.classList.add('active-restrict') : itemRow.classList.remove('active-restrict');
                }
              }
            });
          }
        }, 100);
      }
    });
  });

  closeBtn.onclick = () => modal.style.display = 'none';
  window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
}

//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  Block handler for Admin  ================================ //


async function handleBlockOrRestrictSubmit() {
  const adminSelector = document.getElementById('admin-action-selector');
  const adminActionRadio = document.querySelector('input[name="admin-action-type"]:checked');
  
  const isAdminRestrictMode = adminSelector && adminSelector.style.display !== 'none' && adminActionRadio?.value === 'restrict';

  if (isAdminRestrictMode) {
    await confirmAdminRestrict();
  } else {
    await confirmBlockUser(); 
  }
}

document.addEventListener('DOMContentLoaded', setupModals);




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  view Post function  ===================================== //

function viewPostWithUser(userData) {
  const modal = document.getElementById('universal-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const post = userData.currentPost;
  const user = {
    username: userData.username,
    firstName: userData.firstName,
    lastName: userData.lastName,
    profileImg: userData.avatar || userData.profileImg
  };
  
  if (!modal) return;
  
  modalTitle.textContent = Post_content['view-post'].title;
  modalBody.innerHTML = Post_content['view-post'].html;
  modal.style.display = 'flex';
  
  updateUILanguage(getCurrentLanguage());
  
  const ownerAvatar = document.getElementById('modal-post-owner-avatar');
  const ownerName = document.getElementById('modal-post-owner-name');
  const ownerUsername = document.getElementById('modal-post-owner-username');
  
  if (ownerAvatar) {
    ownerAvatar.src = user.profileImg ?.startsWith('front_end/') 
    ? post.imageUrl.replace('front_end/', '/') 
    : '/'  + user.profileImg;

    
  }
  if (ownerName) ownerName.textContent = user.firstName && user.lastName 
    ? `${user.firstName} ${user.lastName}` 
    : user.username || 'User';
  if (ownerUsername) ownerUsername.textContent = `@${user.username || 'username'}`;
  
  const imgSrc = post.imageUrl?.startsWith('front_end/') 
    ? post.imageUrl.replace('front_end/', '/') 
    : '/' + post.imageUrl;
  
  document.getElementById('modal-post-image').src = imgSrc;
  document.getElementById('modal-post-caption').textContent = post.caption || '';
  document.getElementById('modal-post-likes').textContent = post.likes?.length || post.Likes_count || 0;
  document.getElementById('modal-post-comments').textContent = post.comments?.length || post.comments_count || 0;
  
  const container = document.getElementById('modal-comments-list');
  const comments = post.comments || [];
  
  if (container) {
    if (!comments.length) {
      container.innerHTML = '<div class="no-comments">No comments yet. Be the first!</div>';
      updateUILanguage(getCurrentLanguage());
    } else {
      container.innerHTML = comments.map(comment => `
        <div class="comment-item">
          <div class="comment-avatar">
            <img src="${comment.liker?.profileImg ? '/' + comment.liker.profileImg : '/default-avatar.png'}" alt="avatar">
          </div>
          <div class="comment-content">
            <strong>${comment.liker?.username || comment.liker_Username || 'Unknown'}</strong>
            <p>${escapeHTML(comment.text)}</p>
            <small>${formatTimeAgo(comment.createdAt)}</small>
          </div>
        </div>
      `).join('');
    }
  }
  
  const submitBtn = document.getElementById('modal-submit-comment');
  if (submitBtn) {
    submitBtn.onclick = () => addCommentToPost(post.post_Id);
  }
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
/// ====================================  likes & comments moadal  =================================== //

function handleLikeCountClick(element) {
  const postId = element.getAttribute('data-post-id');
  const likesData = JSON.parse(element.getAttribute('data-likes') || '[]');
  

  const modal = document.getElementById('universal-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  if (!modal) return;

  modalTitle.textContent = Post_Likers['view-likers'].title;
  modalBody.innerHTML = Post_Likers['view-likers'].html;
  modal.style.display = 'flex';

  updateUILanguage(getCurrentLanguage());

  const container = document.getElementById('modal-likers-list');
  
  if (container) {
    if (!likesData.length) {
      container.innerHTML = '<div class="no-likers">No likes yet.</div>';
    } else {
      container.innerHTML = likesData.map(like => {
        const profile = like.LikerProfile || {};
        
        const followInfo = profile.FollowStatus && profile.FollowStatus[0];
        const isBlockedByMe = profile.BlockedByMe && profile.BlockedByMe.length > 0;
        const hasBlockedMe = profile.BlockedMe && profile.BlockedMe.length > 0;

        let btnText = "Follow";
        let btnClass = "follow-btn";
        let isDisabled = "";

        if (isBlockedByMe || hasBlockedMe) {
          btnText = "Blocked";
          btnClass = "blocked-btn";
          isDisabled = "disabled"; 
        } else if (followInfo) {
          if (followInfo.status === 'accepted') {
            btnText = "Followed";
            btnClass = "followed-btn-green"; 
          } else if (followInfo.status === 'pending') {
            btnText = "Requested";
            btnClass = "requested-btn";
          }
        }

        const avatarSrc = profile.profileImg 
          ? (profile.profileImg.startsWith('front_end/') ? profile.profileImg.replace('front_end/', '/') : '/' + profile.profileImg)
          : '/default.png';

        const fullName = profile.firstName && profile.lastName 
          ? `${profile.firstName} ${profile.lastName}` 
          : profile.username || 'User';

        return `
          <div class="liker-item">
            <div class="liker-info">
              <img src="${avatarSrc}" alt="avatar" class="liker-avatar">
              <div class="liker-text-details">
                <strong class="liker-name">${fullName}</strong>
                <span class="liker-username">@${profile.username || 'username'}</span>
              </div>
            </div>
            <!-- 🎯 الزر المطور تفاعلياً بحسب الحالة -->
            <button class="action-profile-btn ${btnClass}" 
                    data-username="${profile.username}" 
                    data-user-id="${profile.user_Id}"
                    ${isDisabled}>
              ${btnText}
            </button>
          </div>
        `;
      }).join('');
      updateUILanguage(getCurrentLanguage());
    }
  }
}



function handleCommentCountClick(postId) {
  console.log("💬 this part is not working now");
}