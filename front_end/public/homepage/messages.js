// ======================== متغيرات عامة ========================
function t(key) {
  return translations[getCurrentLanguage()][key];
}

//==================================================================================================== //
//============================================   variable Parts    =================================== //

let activePartnerUsername = null;
let currentOffset = 0;
const limit = 20;
let isLoadingMore = false;
let myUsername = null;
let socket = null;



// ============================== DOM ========================

const searchInp = document.getElementById('msg-user-search');
const searchResults = document.getElementById('msg-search-results');
const convList = document.getElementById('msg-conversations-list');
const emptyState = document.getElementById('msg-empty-state');
const activeChatBox = document.getElementById('msg-active-chat');
let messagesLog = document.getElementById('messages-log');
let messagesBody = document.getElementById('chat-messages-body');
const sendForm = document.getElementById('msg-send-form');
let inputField = document.getElementById('msg-input-field');
const loadMoreBtn = document.getElementById('msg-load-more-btn');
const headerName = document.getElementById('chat-header-name');

//==================================================================================================== //
//========================================   helpfull Functions    =================================== //
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//===================================   Function for Api fetch   --=================================== //

async function makeRequest(url, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  try {
    const res = await fetch(url, { ...options, headers, credentials: 'include' });
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return { success: false, error: "استجابة غير صالحة" };
    }
    const json = await res.json();
    if (!res.ok) {
      return { 
        success: false, 
        error: json.error || 'خطأ في الطلب',
        ...json
      };
    }
    return json;
  } catch (err) {
    return { success: false, error: err.message };
  }
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//====================   Function for conversation show when click on the user  ====================== //

function handleConvClick(element) {
  const username = element.getAttribute('data-username');
  const avatar = element.getAttribute('data-avatar') || null;
  
  if (username === activePartnerUsername) {
    return;
  }
  
  const lastMsgSpan = element.querySelector('.conv-last-msg');
  const isNewChat = lastMsgSpan && lastMsgSpan.textContent === 'بدء محادثة جديدة...';
  
  if (isNewChat && username === activePartnerUsername) {
    return;
  }
  
  openConversation(username, avatar);
}





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//===========================================   Conversation UI  ===================================== //

function renderConversations(conversations) {
  if (!conversations.length) {
    convList.innerHTML = `<p style="text-align:center; padding:20px; color:var(--msg-text-muted);" data-i18n="noConversations">${t('noConversations')}</p>`;
    return;
  }

  convList.innerHTML = conversations.map(c => `
    <div class="conv-item ${activePartnerUsername == c.partner.username ? 'active' : ''}" 
         data-username="${c.partner.username}" 
         data-avatar="${c.partner.avatar || ''}">
      <div class="conv-avatar">
        <img src="${c.partner.avatar ? '/' + c.partner.avatar : '/default-avatar.png'}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">
      </div>
      <div class="conv-details">
        <div class="conv-header">
          <span class="conv-name">${c.partner.firstName && c.partner.lastName ? `${c.partner.firstName} ${c.partner.lastName}` : c.partner.username}</span>
          <span class="conv-time">${c.lastMessage ? new Date(c.lastMessage.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : ''}</span>
        </div>
        <div class="conv-body">
          <span class="conv-last-msg">${c.lastMessage ? escapeHTML(c.lastMessage.messageText) : '<span data-i18n="newChat">' + t('newChat') + '</span>'}</span>
          ${c.unreadCount > 0 ? `<span class="conv-badge">${c.unreadCount}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.conv-item').forEach(item => {
    item.addEventListener('click', () => handleConvClick(item));
  });
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================   load conversation  ===================================== //

async function loadConversations() {
  const res = await makeRequest('/api/conversations');
  if (res.success) {
    if (res.currentUsername && !myUsername) {
      myUsername = res.currentUsername;
      
      if (socket && socket.connected) {
        socket.emit('join', myUsername);
      }
    }
    renderConversations(res.data);
  }
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=======================================   update conversation  ===================================== //

function updateConversationLastMessage(partnerUsername, lastMessage) {
  const convElement = document.querySelector(`.conv-item[data-username="${partnerUsername}"]`);
  
  if (convElement) {
    const lastMsgSpan = convElement.querySelector('.conv-last-msg');
    const timeSpan = convElement.querySelector('.conv-time');
    if (lastMsgSpan) lastMsgSpan.textContent = lastMessage.messageText;
    if (timeSpan) timeSpan.textContent = new Date(lastMessage.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    
    if (activePartnerUsername !== partnerUsername) {
      let badge = convElement.querySelector('.conv-badge');
      if (badge) {
        badge.textContent = parseInt(badge.textContent) + 1;
      } else {
        convElement.querySelector('.conv-body').insertAdjacentHTML('beforeend', '<span class="conv-badge">1</span>');
      }
    }
    convList.prepend(convElement);
  } else {
    loadConversations();
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//===============================================  Message HTML  ===================================== //

function createMessageHTML(m) {

  const messageText = m.messageText || m.text || '';
  
  const isMe = m.sender_username === myUsername;
  const side = isMe ? 'me' : 'other';
  
  return `<div class="msg-row ${side}"><div class="msg-bubble">${escapeHTML(messageText)}</div></div>`;
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================   show message in the Body   ==================================== //

function appendMessage(m) {
  const messageText = m.messageText || m.text || '';
  
  const isMe = m.sender_username === myUsername;
  const side = isMe ? 'me' : 'other';
  
  const messageHTML = `
    <div class="msg-row ${side}">
      <div class="msg-bubble">${escapeHTML(messageText)}</div>
    </div>
  `;
  messagesLog.insertAdjacentHTML('beforeend', messageHTML);
  scrollToBottom();
}





//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================   Read Messages   ======================================== //


async function markMessagesAsRead(partnerUsername) {
  const res = await makeRequest(`/api/read/${partnerUsername}`, { method: 'PUT' });
  
  
  if (res && res.Block) {
    showSubmit(t('blockAlert_ReadMsgs'));
    return; 
  }
}


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================   load Messages  ========================================= //


async function loadMessages(isLoadMore = false) {
  if (isLoadMore) {
    if (isLoadingMore) return;
    isLoadingMore = true;
  }
  
  const res = await makeRequest(`/api/chat/${activePartnerUsername}?limit=${limit}&offset=${currentOffset}`);
  
  if (res.success) {
    const msgs = res.data;
    
    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle('hidden', msgs.length < limit);
    }
    
    let html;
    
    if (msgs.length === 0 && !isLoadMore) {
      html = `<div style="text-align:center; padding:50px; color:#888;">
        <i class="fa-regular fa-comment-dots" id="empty-message-icon" style="font-size:50px; margin-bottom:10px;"></i>
        <p data-i18n="noMessages">${t('noMessages')}</p>
      </div>`;
      
      setTimeout(() => {
        const interval = setInterval(() => {
          const icon = document.getElementById('empty-message-icon');
          if (!icon) {
            clearInterval(interval); 
            return;
          }
          icon.style.transition = 'all 0.4s ease';
          icon.style.transform = icon.style.transform === 'scale(1.4)' ? 'scale(1)' : 'scale(1.4)';
        }, 1000);
      }, 50);
      
    } else {
      html = msgs.map(m => createMessageHTML(m)).join('');
    }
    
    if (isLoadMore) {
      const oldScrollHeight = messagesBody.scrollHeight;
      messagesLog.insertAdjacentHTML('afterbegin', html);
      const newScrollHeight = messagesBody.scrollHeight;
      messagesBody.scrollTop = newScrollHeight - oldScrollHeight;
      isLoadingMore = false;
    } else {
      messagesLog.innerHTML = html;
      scrollToBottom();
    }
    currentOffset += msgs.length;
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================   Send Messages  ========================================= //

async function sendMessage() {
  const text = inputField.value.trim();
  if (!text || !activePartnerUsername) return;

  if (activePartnerUsername === myUsername) {
    showSubmit(t('cannotSendToSelf'));
    return;
  }
  
  inputField.value = '';
  const currentLang = getCurrentLanguage();

  try {
    const response = await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        receiver_username: activePartnerUsername, 
        messageText: text 
      }),
      credentials: 'include'
    });

    const res = await response.json();

    if (response.status === 406) {
      showSubmit(alertTranslations[currentLang].message_Ban, 'error');
      inputField.value = text;
      return;
    }

    if (response.ok && res.success && res.data) {
      appendMessage(res.data);
      updateConversationLastMessage(activePartnerUsername, res.data);
    } 
    else if (res && res.Block) {
      inputField.value = text; 
      showSubmit(t('blockAlert_SendMsg')); 
    } 
    else {
      showSubmit(t('sendFailed'));
    }
  } catch (error) {
    console.error('Fetch error:', error);
    showSubmit(t('sendFailed'));
  }
}

async function markAsRead(partnerUsername) {
  const res = await makeRequest(`/api/read/${partnerUsername}`, { method: 'PUT' }); 
  if (res && res.Block) {
    showSubmit(t('blockAlert_ReadMsgs'));
    return; 
  }

  loadConversations();
}

function scrollToBottom() {
  messagesBody.scrollTop = messagesBody.scrollHeight;
}






//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================= Open new conversation  =================================== //

function openConversation(partnerUsername, partnerAvatar, isNewChat = false) {
  activePartnerUsername = partnerUsername;
  headerName.innerText = partnerUsername;
  const headerAvatar = document.getElementById('chat-header-avatar');
  if (headerAvatar) {
    headerAvatar.innerHTML = `<img src="${partnerAvatar ? '/' + partnerAvatar : '/default-avatar.png'}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
  }
  currentOffset = 0;
  messagesLog.innerHTML = '';
  emptyState.classList.add('hidden');
  activeChatBox.classList.remove('hidden');
  loadMessages(false);
  
  if (isNewChat) {
    makeRequest(`/api/read/${partnerUsername}`, { method: 'PUT' });
  } else {
    markAsRead(partnerUsername);
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  click on user in search ================================= //

function handleSearchClick(element) {
  const username = element.getAttribute('data-username');
  const avatar = element.getAttribute('data-avatar'); 
  const firstName = element.getAttribute('data-firstname') || '';
  const lastName = element.getAttribute('data-lastname') || '';
  

  addNewConversationItem(username, avatar, firstName, lastName);

    openConversation(username, avatar, true);
  searchResults.classList.add('hidden');
  searchInp.value = '';
}


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================= new conversation Item  =================================== //


function addNewConversationItem(username, avatar, firstName, lastName) {
  const existingItem = document.querySelector(`.conv-item[data-username="${username}"]`);
  if (existingItem) {
    document.querySelectorAll('.conv-item').forEach(item => {
      item.classList.remove('active');
    });
    existingItem.classList.add('active');
    return;
  }
  
  const displayName = (firstName && lastName) ? `${firstName} ${lastName}` : username;
  
  const newItemHTML = `
    <div class="conv-item active" data-username="${username}" data-avatar="${avatar || ''}">
      <div class="conv-avatar">
        <img src="${avatar ? '/' + avatar : '/default-avatar.png'}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;" onerror="this.src='/default-avatar.png'">
      </div>
      <div class="conv-details">
        <div class="conv-header">
          <span class="conv-name">${escapeHTML(displayName)}</span>
          <span class="conv-time"></span>
        </div>
        <div class="conv-body">
          <span class="conv-last-msg" data-i18n="newChat">${t('newChat')}</span>
        </div>
      </div>
    </div>
  `;
  
  convList.insertAdjacentHTML('afterbegin', newItemHTML);
  
  document.querySelectorAll('.conv-item').forEach(item => {
    if (item.getAttribute('data-username') !== username) {
      item.classList.remove('active');
    }
  });
  
  const newConv = document.querySelector(`.conv-item[data-username="${username}"]`);
  if (newConv) {
    newConv.addEventListener('click', () => handleConvClick(newConv));
  }
  
  const emptyMessage = convList.querySelector('p');
  if (emptyMessage && emptyMessage.innerText.includes('لا توجد محادثات')) {
    emptyMessage.remove();
  }
  
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  Seach User Function  ==================================== //

async function searchUsers() {
  const query = searchInp.value.trim();
  if (!query) return searchResults.classList.add('hidden');
  
  const res = await makeRequest(`/api/users_search?query=${encodeURIComponent(query)}`);
  if (res.success && res.data && res.data.length) {
    searchResults.innerHTML = res.data.map(u => `
      <div class="search-item" 
           data-username="${u.username}" 
           data-avatar="${u.avatar || ''}"
           data-firstname="${u.firstName || ''}"
           data-lastname="${u.lastName || ''}">
        <div class="conv-avatar" style="width:30px; height:30px; border-radius:50%; overflow:hidden; background:#ccc; display:flex; align-items:center; justify-content:center;">
          <img src="${u.avatar ? '/' + u.avatar : '/default-avatar.png'}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <span>${u.username}</span>
      </div>
    `).join('');
    
    document.querySelectorAll('.search-item').forEach(item => {
      item.addEventListener('click', () => handleSearchClick(item));
    });
    
    searchResults.classList.remove('hidden');
  } else {
    searchResults.classList.add('hidden');
  }
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  prepare Socket  ========================================= //


function setupSocket() {
  if (!socket) {
    socket = io();
  }
  
  socket.on('connect', () => {
    if (myUsername) {
      socket.emit('join', myUsername);
    }
  });
  
  socket.on('receive_message', (m) => {
    
    const sender = m.sender_username;
    const isFromActivePartner = (sender === activePartnerUsername);
        
    updateConversationLastMessage(sender, m);
    
    if (isFromActivePartner) {
      appendMessage(m);
      markMessagesAsRead(activePartnerUsername);
    }
  });
  
  socket.on('messages_read', (data) => {
    console.log("[Debug] messages_read event:");
  });
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  lazy download for messages  ============================= //

function handleScroll() {
  if (isLoadingMore) return;
  
  if (messagesBody.scrollTop < 50) {
    loadMessages(true);
  }
}


//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  events connecting  ====================================== //

function bindEvents() {
  searchInp.placeholder = t('searchPlaceholder');
  inputField.placeholder = t('typeMessage');

  searchInp.addEventListener('input', debounce(searchUsers, 300));
  sendForm.addEventListener('submit', (e) => { e.preventDefault(); sendMessage(); });
  messagesBody.addEventListener('scroll', handleScroll);
  document.addEventListener('click', (e) => {
    if (!searchInp.contains(e.target)) searchResults.classList.add('hidden');
  });
}



///////////////////////////////////
function openConversationInModal(partnerUsername, partnerAvatar) {
  const modal = document.getElementById('universal-modal');
  const modalBody = document.getElementById('modal-body');
  const modalTitle = document.getElementById('modal-title');
  modal.style.display= 'flex';
  
  // 1. تجهيز محتوى المودال داخل الـ modal-body
  modalTitle.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <img src="${partnerAvatar ? '/' + partnerAvatar : '/default-avatar.png'}" 
        style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover;">
      <span>${partnerUsername}</span>
    </div>
  `;
  modalBody.innerHTML = `
    <div id="modal-chat-container" class="chat-container">
        <div id="modal-messages-log" class="messages-log"></div>
        <form id="modal-send-form" class="send-form">
            <input type="text" id="modal-input-field" placeholder="${t('typeMessage')}">
            <button type="submit">إرسال</button>
        </form>
    </div>
  `;

  // 2. إعادة تعيين متغيرات الـ DOM لتشير إلى العناصر الجديدة داخل المودال
  // ملاحظة: تأكد أنك لا تعيد تعريف هذه المتغيرات كـ const في أماكن أخرى
  messagesLog = document.getElementById('modal-messages-log');
  messagesBody = modalBody; // أو العنصر الذي يحتوي على الـ scroll
  inputField = document.getElementById('modal-input-field');
  const sendForm = document.getElementById('modal-send-form');

  // 3. ربط أحداث الإرسال للمودال
  sendForm.onsubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  // 4. إظهار المودال (افترضت وجود كلاس 'active' أو ما شابه لإظهاره)
  modal.classList.add('active'); 

  // 5. استدعاء وظيفتك الأصلية لفتح المحادثة
  openConversation(partnerUsername, partnerAvatar, true);
}

//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//=========================================  general prepare  ======================================== //

function init() {
  bindEvents();
  loadConversations();
  setupSocket();
}

if (document.getElementById('section-messages')) init();