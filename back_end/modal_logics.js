const currentLang = getCurrentLanguage();

//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  help func for security  ======================================== //
function escapeHTML(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  load notifications for modal    ================================ //

async function loadNotificationSettings() {
  try {
    const response = await fetch('/api/get-notification-settings', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });
    const data = await response.json();
    
    if (data.success) {
      const settings = data.settings;
      
      const notifyMessages = document.getElementById('notify-messages');
      const notifyLikes = document.getElementById('notify-likes');
      const notifyFollowers = document.getElementById('notify-followers');
      const notifyVisits = document.getElementById('notify-visits');
      const notifyBlocks = document.getElementById('notify-blocks');
      const quietMode = document.getElementById('quiet-mode');
      const notifyComments = document.getElementById('notify-comments');
      
      
      if (notifyMessages) notifyMessages.checked = settings.notify_messages;
      if (notifyLikes) notifyLikes.checked = settings.notify_likes;
      if (notifyFollowers) notifyFollowers.checked = settings.notify_followers;
      if (notifyVisits) notifyVisits.checked = settings.notify_visits;
      if (notifyBlocks) notifyBlocks.checked = settings.notify_blocked;
      if (quietMode) quietMode.checked = settings.quiet_mode;
      if (notifyComments) notifyComments.checked = settings.notify_comments;
    }
    
    const quietModeCheckbox = document.getElementById('quiet-mode');
    if (quietModeCheckbox && !quietModeCheckbox.hasListener) {
      quietModeCheckbox.addEventListener('change', (e) => {
        const isQuiet = e.target.checked;
        const checkboxes = ['notify-messages', 'notify-likes', 'notify-followers', 
                            'notify-comments', 'notify-tags', 'notify-visits', 'notify-blocks'];
        
        checkboxes.forEach(id => {
          const cb = document.getElementById(id);
          if (cb) {
            cb.disabled = isQuiet;
            if (isQuiet) cb.checked = false;
          }
        });
      });
      quietModeCheckbox.hasListener = true;
    }
    updateUILanguage(getCurrentLanguage());
  } catch (error) {
    console.error('Error loading notification settings:', error);
  }
}





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//===========================  load security settings for modal  ===================================== //

async function loadSecuritySettings() {
  try {
    const response = await fetch('/api/get-security-settings', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });
    const data = await response.json();
    
    if (data.success) {
      const settings = data.settings;
      
      const privateAcc = document.getElementById('private-acc');
      const twoFactor = document.getElementById('2fa-toggle');
      const loginAlerts = document.getElementById('login-alerts');
      
      if (privateAcc) privateAcc.checked = settings.private_account;
      if (twoFactor) twoFactor.checked = settings.two_factor_auth;
      if (loginAlerts) loginAlerts.checked = settings.login_alerts;

      updateUILanguage(getCurrentLanguage());
    }
  } catch (error) {
    console.error('Error loading security settings:', error);
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  load bio for Modal   =========================================== //

async function loadBioSettings() {
  try {
    const response = await fetch('/api/get-bio-settings', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });
    const data = await response.json();
    
    if (data.success) {
      const bio = data.bio;
      
      const title = document.getElementById('p-title');
      const interests = document.getElementById('p-interests');
      const hobbies = document.getElementById('p-hobbies');
      const location = document.getElementById('p-location');
      const website = document.getElementById('p-website');
      
      if (title) title.value = bio.title || '';
      if (interests) interests.value = bio.interests || '';
      if (hobbies) hobbies.value = bio.hobbies || '';
      if (location) location.value = bio.location || '';
      if (website) website.value = bio.website || '';




      const bio_profile = data.bio;
      const bioTextElement = document.getElementById('p-bio-text');

      
      
      if (bio_profile && (bio_profile.title || bio_profile.interests || bio_profile.hobbies || bio_profile.location || bio_profile.website)) {

        let bio_profile_html = '<div class="mini-bio-container">';

        if (bio_profile.title) {
          bio_profile_html += `<div class="mini-bio-row"><i class="fa-solid fa-briefcase"></i><span>${escapeHTML(bio_profile.title)}</span></div>`;
        }
        if (bio_profile.interests) {
          bio_profile_html += `<div class="mini-bio-row"><i class="fa-solid fa-heart"></i><span>${escapeHTML(bio_profile.interests)}</span></div>`;
        }
        if (bio_profile.hobbies) {
          bio_profile_html += `<div class="mini-bio-row"><i class="fa-solid fa-gamepad"></i><span>${escapeHTML(bio_profile.hobbies)}</span></div>`;
        }
        if (bio_profile.location) {
          bio_profile_html += `<div class="mini-bio-row"><i class="fa-solid fa-location-dot"></i><span>${escapeHTML(bio_profile.location)}</span></div>`;
        }
        if (bio_profile.website) {
          bio_profile_html += `
            <div class="mini-bio-row">
              <i class="fa-solid fa-link"></i>
              <a href="${escapeHTML(bio_profile.website)}" target="_blank">${escapeHTML(bio_profile.website)}</a>
            </div>`;
        }

        bio_profile_html += '</div>';
        bioTextElement.innerHTML = bio_profile_html;

      } else {
        bioTextElement.innerHTML = '<div data-i18n="no_bio_msg">Your Bio will appear here...</div>';
            }
      updateUILanguage(getCurrentLanguage());
    }
  } catch (error) {
    console.error('Error loading bio settings:', error);
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=======================================  save new Bio Settings   =================================== //

const saveBioSettings = async () => {
  const saveBtn = document.getElementById('save-bio-btn');
  const payload = {
    title: document.getElementById('p-title').value,
    interests: document.getElementById('p-interests').value,
    hobbies: document.getElementById('p-hobbies').value,
    location: document.getElementById('p-location').value,
    website: document.getElementById('p-website').value
  };

  try {

    const response = await fetch('/api/update-bio', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json'
      },
      credentials: 'include', 
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (response.ok && data.success) {
      showSubmit(alertTranslations[currentLang].bio_update_success);
      const modal = document.getElementById('universal-modal');
      if (modal) modal.style.display = 'none';
    } else {
      showSubmit(data.message || alertTranslations[currentLang].bio_update_error, 'error');

    }
  } catch (err) {
    console.error('Error saving bio:', err);
  } 
};






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  save notifications new settings  =============================== //

const saveNotificationSettings = async () => {
  const saveBtn = document.getElementById('save-settings-btn');
  const payload = {
    notify_messages: document.getElementById('notify-messages')?.checked || false,
    notify_likes: document.getElementById('notify-likes')?.checked || false,
    notify_followers: document.getElementById('notify-followers')?.checked || false,
    notify_comments: document.getElementById('notify-comments')?.checked || false,
    notify_visits: document.getElementById('notify-visits')?.checked || false,
    notify_blocked: document.getElementById('notify-blocks')?.checked || false,
    quiet_mode: document.getElementById('quiet-mode')?.checked || false
  };

  try {
    const response = await fetch('/api/update-notifications', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (data.success) showSubmit(alertTranslations[currentLang].notification_save_success);


    const modal = document.getElementById('universal-modal');
    if (modal) modal.style.display = 'none';
  } catch (err) {
    showSubmit(alertTranslations[currentLang].generic_error, 'error');
  } 
};




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=======================================  save security new settings  =============================== //

const saveSecuritySettings = async () => {
  const saveBtn = document.getElementById('save-security-btn');
  const payload = {
    private_account: document.getElementById('private-acc')?.checked || false,
    two_factor_auth: document.getElementById('2fa-toggle')?.checked || false,
    login_alerts: document.getElementById('login-alerts')?.checked || false
  };

  try {
    const response = await fetch('/api/update-security', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (data.success) showSubmit(alertTranslations[currentLang].security_update_success);


    const modal = document.getElementById('universal-modal');
    if (modal) modal.style.display = 'none';
  } catch (err) {
    showSubmit(alertTranslations[currentLang].generic_error, 'error');
  } 
};





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  load general Settings for settings page  ======================= //

async function loadSettingsFromServer() {
  const modal = document.getElementById('universal-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  if (!modal) return;

  modalTitle.textContent = Security_Check_Modal.title;
  modalBody.innerHTML = Security_Check_Modal.html;
  updateUILanguage(getCurrentLanguage());
  modal.style.display = 'flex';

  const passwordForm = document.getElementById('modal-password-form');
  const confirmBtn = document.getElementById('confirm-password-btn');

  if (passwordForm) {
    passwordForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const passwordInput = document.getElementById('modal-check-password');
      const password = passwordInput?.value;

      if (!password) {
        showSubmit(alertTranslations[currentLang].enter_current_pass, 'error');
        return;
      }

      confirmBtn.disabled = true;
      showSubmit(alertTranslations[currentLang].verifying || 'جاري التحقق من كلمة المرور...', 'info');

      try {
        const response = await fetch('/api/verify_GetMyData', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password })
        });

        const result = await response.json();

        


        if (!response.ok || !result.success) {
          showSubmit(result.message || alertTranslations[currentLang].incorrect_current_pass, 'error');
          confirmBtn.disabled = false;
          return;
        }

        showSubmit(alertTranslations[currentLang].verify_success, 'success');
        modal.style.display = 'none'; 
        const settingCorrectPasswordPage = document.getElementById('settings-wrapper');
        const settingErrorPasswordPage =document.getElementById('errorSettings');

        settingErrorPasswordPage.style.display = 'none';
        settingCorrectPasswordPage.style.display = 'flex';
        updateUILanguage(getCurrentLanguage());

        const user = result.user;

        const fullNameElement = document.getElementById('text-fullname');
        const usernameElement = document.getElementById('text-username');
        const emailElement = document.getElementById('text-email');
        const avatarElement = document.getElementById('settings-avatar');

        if (fullNameElement) fullNameElement.textContent = `${user.firstName || ''} ${user.lastName || ''}`.trim();
        if (usernameElement) usernameElement.textContent = `@${user.username}`;
        if (emailElement) emailElement.textContent = user.email;
        
        if (avatarElement && user.profileImg) {
          avatarElement.src = user.profileImg.startsWith('http') ? user.profileImg : `/${user.profileImg}`;
        }

        document.getElementById('settings-firstName').value = user.firstName || '';
        document.getElementById('settings-lastName').value = user.lastName || '';
        
        if (user.birthDate) {
          document.getElementById('settings-birthDate').value = user.birthDate.split('T')[0];
        }


        localStorage.setItem('user', JSON.stringify(user));

      } catch (error) {
        console.error('Error verifying user:', error);
        showSubmit(alertTranslations[currentLang].server_error, 'error');
        confirmBtn.disabled = false;
      }
    });
  }
}






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=============================================  change Password Part  =============================== //

function openChangePasswordModal() {
  const modal = document.getElementById('universal-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  if (!modal) return;

  modalTitle.textContent = Change_Password_Modal.title;
  modalBody.innerHTML = Change_Password_Modal.html;
  modal.style.display = 'flex';
  updateUILanguage(getCurrentLanguage());

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = storedUser.user_Id;

  const step1Form = document.getElementById('password-step-1');
  const verifyBtn = document.getElementById('verify-old-password-btn');

  step1Form?.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const oldPassword = document.getElementById('modal-old-password').value;

    if (!oldPassword) {
      showSubmit(alertTranslations[currentLang].enter_current_pass, 'error');
      return;
    }

    if (verifyBtn) {
      verifyBtn.disabled = true;
      showSubmit(alertTranslations[currentLang].verifying || 'جاري التحقق من كلمة المرور...', 'info');
    }

    try {
      const response = await fetch('/api/verify_GetMyData', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password: oldPassword })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        showSubmit(result.message || alertTranslations[currentLang].incorrect_current_pass, 'error');
        if (verifyBtn) {
          verifyBtn.disabled = false;
        }
        return;
      }

      showSubmit(alertTranslations[currentLang].verify_success, 'success');
      
      step1Form.style.display = 'none';
      
      const step2Form = document.getElementById('password-step-2');
      if (step2Form) {
        step2Form.style.display = 'flex';
        bindSubmitNewPassword(userId, oldPassword, modal);
      }

    } catch (error) {
      console.error('Error verifying old password:', error);
      showSubmit(alertTranslations[currentLang].server_error, 'error');
      if (verifyBtn) {
        verifyBtn.disabled = false;
      }
    }
  });
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//============================================  change password Btns   =============================== //

document.addEventListener('click', (event) => {
  

  if (event.target.closest('#open-change-password-btn')) {
    event.preventDefault(); 
    openChangePasswordModal();
  }
  
  if (event.target.closest('#change-pass-btn')) {
    event.preventDefault();
    openChangePasswordModal();
  }
});




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==============================================  Update new Password  =============================== //

function bindSubmitNewPassword(userId, oldPassword, modal) {
  const step2Form = document.getElementById('password-step-2');
  const submitBtn = document.getElementById('submit-new-password-btn');

  updateUILanguage(getCurrentLanguage());
  
  step2Form?.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const newPassword = document.getElementById('modal-new-password').value;
    const confirmPassword = document.getElementById('modal-confirm-password').value;

    if (!newPassword || !confirmPassword) {
      showSubmit(alertTranslations[currentLang].fill_new_pass, 'error');
      return;
    }

    if (newPassword !== confirmPassword) {
      showSubmit(alertTranslations[currentLang].pass_mismatch, 'error');
      return;
    }

    if (newPassword.length < 6) {
      showSubmit(alertTranslations[currentLang].pass_too_short, 'error');
      return;
    }

    submitBtn.disabled = true;

    try {
      const response = await fetch('/api/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, oldPassword, newPassword })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        showSubmit(result.message || alertTranslations[currentLang].update_failed || 'Update failed!', 'error');
        submitBtn.disabled = false;
        return;
      }

      showSubmit(alertTranslations[currentLang].update_success, 'success');

      modal.style.display = 'none'; 

    } catch (error) {
      console.error('Error updating new password:', error);
      showSubmit(alertTranslations[currentLang].server_error, 'error');

      submitBtn.disabled = false;
    }
  });
}