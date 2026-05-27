const lightBtn = document.querySelector('.js-light-mode');
const darkBtn = document.querySelector('.js-dark-mode');
const langEnBtn = document.querySelector('.js-lang-en');
const langRuBtn = document.querySelector('.js-lang-ru'); 

const translations = {
  en: {
    appTitle: "Node Mission App",
    loginTitle: "Login",
    emailPlh: "Email Address",
    passPlh: "Password",
    signInBtn: "Sign In",
    noAccount: "Don't have an account?",
    regNow: "Register Now",
    createAcc: "Create Account",
    fullName: "Full Name",
    confirmReg: "Confirm Registration",
    haveAcc: "Already have an account?",
    loginHere: "Login here",
    userOpt: "User",
    adminOpt: "Admin",
    lightBtn: "Light",
    darkBtn: "Dark"
  },
  ru: {
    appTitle: "Приложение Node Mission",
    loginTitle: "Вход",
    emailPlh: "Электронная почта",
    passPlh: "Пароль",
    signInBtn: "Войти",
    noAccount: "Нет аккаунта?",
    regNow: "Зарегистрироваться",
    createAcc: "Создать аккаунт",
    fullName: "Полное имя",
    confirmReg: "Подтвердить регистрацию",
    haveAcc: "Уже есть аккаунт?",
    loginHere: "Войти здесь",
    userOpt: "Пользователь",
    adminOpt: "Админ",
    lightBtn: "Светлый",
    darkBtn: "Темный"
  }
};


function updateActiveButton(buttons, activeButton) {
  buttons.forEach(btn => btn.classList.remove('active'));
  activeButton.classList.add('active');
}


function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = 'ltr'; 

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-plh]').forEach(el => {
    const key = el.getAttribute('data-i18n-plh');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  localStorage.setItem('preferred-lang', lang);
  
  const activeBtn = lang === 'en' ? langEnBtn : langRuBtn;
  updateActiveButton([langEnBtn, langRuBtn], activeBtn);
}


function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('preferred-theme', theme);
  
  const activeBtn = theme === 'light' ? lightBtn : darkBtn;
  updateActiveButton([lightBtn, darkBtn], activeBtn);
}

lightBtn.addEventListener('click', () => setTheme('light'));
darkBtn.addEventListener('click', () => setTheme('dark'));
langEnBtn.addEventListener('click', () => setLanguage('en'));
langRuBtn.addEventListener('click', () => setLanguage('ru'));

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('preferred-lang') || 'en';
  const savedTheme = localStorage.getItem('preferred-theme') || 'light';
  
  setLanguage(savedLang);
  setTheme(savedTheme);
});


const loginSection = document.querySelector('.login-section');
const signupSection = document.querySelector('.signup-section');
const toSignupBtn = document.querySelector('.js-to-signup');
const toLoginBtn = document.querySelector('.js-to-login');

toSignupBtn.addEventListener('click', () => {
  loginSection.classList.add('js-hidden');
  signupSection.classList.remove('js-hidden');
});

toLoginBtn.addEventListener('click', () => {
  signupSection.classList.add('js-hidden');
  loginSection.classList.remove('js-hidden');
});


////////////////////////////////////////////////////////////////////////////////////////////////
const profileInput = document.querySelector('.js-profile-input');
const profileImg = document.querySelector('.default_img_create_account');
let croppedFile = null;

profileInput.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(event) {
      
      const cropModal = document.createElement('div');
      cropModal.innerHTML = `
        <div style="position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); z-index:2000; background:white; padding:20px; border-radius:10px; width:90%; max-width:500px; box-shadow:0 0 20px rgba(0,0,0,0.5)">
          <div class="cropper-container-wrapper">
            <img id="imageToCrop" src="${event.target.result}" style="max-width:100%;">
          </div>
          <button id="confirmCrop" class="btn-crop-confirm">Crop & Save</button>
        </div>
        <div id="cropOverlay" style="position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.7); z-index:1999"></div>
      `;
      document.body.appendChild(cropModal);

      const imageToCrop = document.getElementById('imageToCrop');
      
      cropper = new Cropper(imageToCrop, {
        aspectRatio: 1, 
        viewMode: 1,
        background: false,
      });

      document.getElementById('confirmCrop').addEventListener('click', () => {
        const canvas = cropper.getCroppedCanvas({
          width: 200,
          height: 200
        });

        profileImg.src = canvas.toDataURL();

        canvas.toBlob((blob) => {
          croppedFile = new File([blob], "profile_img.png", { type: "image/png" });
        }, 'image/png');

        cropModal.remove();
        cropper.destroy();
      });

      document.getElementById('cropOverlay').addEventListener('click', () => {
        cropModal.remove();
        cropper.destroy();
      });
    };
    reader.readAsDataURL(file);
  }
});