//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Block As normal USer   ========================================= //

async function confirmBlockUser() {
  const target_blocked_username = document.getElementById('block-user-username')?.textContent;
  const reason = document.getElementById('block-reason')?.value;

  const response = await fetch('/api/block', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ target_blocked_username, reason })
  });
  
  const data = await response.json();
  if (data.success) {
    showSubmit(alertTranslations[currentLang].user_blocked_success, 'success');
    closeModal();
    window.location.reload();
  }else{
    showSubmit(data.message || alertTranslations[currentLang].block_failed, 'error');
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================  Block as Admin   ========================================= //

async function confirmAdminRestrict() {
  const btn = document.getElementById('confirm-block-btn');
  const reason = document.getElementById('block-reason').value.trim();
  
  const targetUsername = document.getElementById('block-user-username')?.textContent?.trim();

  if (!reason) {
    showSubmit(alertTranslations[currentLang].admin_reason_required, 'error');
    return;
  }

  if (!targetUsername || targetUsername === 'username' || targetUsername === 'unknown') {
    showSubmit(alertTranslations[currentLang].target_not_found, 'error');
    return;
  }

  const payload = {
    
    username: targetUsername, 
    reason: reason,
    expiresAt: document.getElementById('restrict-expiry').value || null,
    can_create_posts: !document.getElementById('restrict-posts').checked, 
    can_comment: !document.getElementById('restrict-comments').checked,
    can_send_messages: !document.getElementById('restrict-messages').checked,
    can_like: !document.getElementById('restrict-likes').checked,
    shadow_banned: document.getElementById('restrict-shadow').checked
  };

  btn.disabled = true;
  const originalBtnHTML = btn.innerHTML; 
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enforcing...';


  try {
    const response = await fetch('/api/admin/restrict_user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    const data = await response.json();
    
    if (data.success) {
      showSubmit(alertTranslations[currentLang].admin_restrict_success, 'success');
      closeModal(); 

      window.location.reload();
    } else {
      showSubmit(data.msg || alertTranslations[currentLang].block_failed, 'error');
    }
  } catch (e) {
    console.error(e);
    showSubmit(alertTranslations[currentLang].server_error, 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalBtnHTML;
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  quick Security Check   ========================================= //

async function fillBlockUserData() {
  const username = document.getElementById('t-p-username')?.textContent;
  const fullName = document.getElementById('t-p-full-name')?.textContent;
  const avatar = document.getElementById('t-p-avatar')?.src;

  const cleanUsername = username ? username.replace('@', '').trim() : 'unknown';

  document.getElementById('block-user-username').textContent = cleanUsername;
  document.getElementById('block-user-name').textContent = fullName || 'User';

  if (avatar) document.getElementById('block-user-avatar').src = avatar;

  try {
    const response = await fetch(`/api/admin/get_user_restriction/${cleanUsername}`);
    const result = await response.json();

    if (result.success) {
      const data = result.data;

      const postsInput = document.getElementById('restrict-posts');
      const commentsInput = document.getElementById('restrict-comments');
      const messagesInput = document.getElementById('restrict-messages');
      const likesInput = document.getElementById('restrict-likes');
      const shadowInput = document.getElementById('restrict-shadow');

      postsInput.checked = !data.can_create_posts;
      commentsInput.checked = !data.can_comment;
      messagesInput.checked = !data.can_send_messages;
      likesInput.checked = !data.can_like;
      shadowInput.checked = !!data.shadow_banned;

      syncRestrictionStyle(postsInput);
      syncRestrictionStyle(commentsInput);
      syncRestrictionStyle(messagesInput);
      syncRestrictionStyle(likesInput);
      syncRestrictionStyle(shadowInput);

      // سبب الحظر والتاريخ
      document.getElementById('block-reason').value = data.reason || '';
      
      if (data.expires_at) {
        const formattedDate = new Date(data.expires_at).toISOString().split('T')[0];
        document.getElementById('restrict-expiry').value = formattedDate;
      } else {
        document.getElementById('restrict-expiry').value = '';
      }

    } else {
      console.error('❌ فشل جلب القيود:', result.msg);
      
    }
  } catch (error) {
    console.error('❌ حدث خطأ أثناء الاتصال بالسيرفر لجلب القيود:', error);
    showSubmit(alertTranslations[currentLang].server_error, 'error');
  }
}





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  help styling function  ========================================= //

function syncRestrictionStyle(inputElement) {
  if (!inputElement) return;
  const restrictionItem = inputElement.closest('.restriction-item');
  if (restrictionItem) {
    if (inputElement.checked) {
      restrictionItem.classList.add('active-restrict');
    } else {
      restrictionItem.classList.remove('active-restrict');
    }
  }
}

//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Close modal function   ========================================= //

function closeModal(){
  const modal = document.getElementById('universal-modal');
  modal.style.display = 'none';
}