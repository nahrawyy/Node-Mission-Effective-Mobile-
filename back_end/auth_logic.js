//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//========================================   Sign in Form    ========================================= //

const signupForm = document.querySelector('#signup_form');

if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData();
    
    formData.append('firstName', document.getElementById('firstName').value);
    formData.append('lastName', document.getElementById('lastName').value);
    formData.append('email', document.getElementById('email').value);
    formData.append('password', document.getElementById('password').value);
    formData.append('birthDate', document.getElementById('birthDate').value);
    formData.append('role', document.getElementById('role').value);

    if (croppedFile) {
      formData.append('profileImg', croppedFile);
    } else {
      const fileInput = document.getElementById('imageInput');
      if (fileInput.files[0]) {
        formData.append('profileImg', fileInput.files[0]);
      }
    }

    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        body: formData 
      });

      const result = await response.json();
      if (result.success) {
        if (result.user && result.token) {
          localStorage.clear(); 
          localStorage.setItem('token', result.token);
          localStorage.setItem('user', JSON.stringify(result.user));
          window.location.href = '/public/homepage/homepage.html';
        } else {
          console.log('❌ Error: ' + result.message);
          window.location.href = 'log.html'; 
        }
      } 
    } catch (error) {
      console.error('Fetch Error:', error);
    }
  });
}




//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==========================================   Login Form    ========================================= //

const loginForm = document.querySelector('#login_form');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('login_email').value;
    const password = document.getElementById('login_password').value;

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        window.location.href = '/home'; 
      } else {
        showSubmit(result.message + 'Error:' );
      }
    } catch (error) {
      console.error('Fetch error:', error);
    }
  });
}



//==================================================================================================== //
//==================================================================================================== //
//==================================================================================================== //
//==================================  Modrn Alert Function   ========================================= //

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