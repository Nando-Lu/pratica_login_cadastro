// Tratando da abertura e fechamento do menu para mobile
const btnNavOpen = document.querySelector('.nav-button-open');
const btnNavClose = document.querySelector('.nav-button-close')
const optionsNav = document.querySelector('.default-navigation');
const divOverlay = document.querySelector('.menu-overlay');

function swapOverlay(e) {
    divOverlay.classList.toggle('on');
}

function showMenu (e) {
    if (btnNavOpen.getAttribute('aria-expanded') === 'false') {
        optionsNav.classList.add('menu-open');
        btnNavOpen.setAttribute('aria-expanded', 'true');
        swapOverlay(e);
    }
}

function closeMenu(e) {
    if (btnNavOpen.getAttribute('aria-expanded') === 'true') {
        optionsNav.classList.remove('menu-open');
        btnNavOpen.setAttribute('aria-expanded', 'false');
        swapOverlay(e);
    }
}

function responsiveCloseMenu(e) {
    const isTouchScreen = window.matchMedia("(pointer: coarse)").matches;
    if (!isTouchScreen) return;
    if (btnNavOpen.getAttribute('aria-expanded') !== 'true') return;
    if (btnNavOpen.contains(e.target)) return; 

    if (!optionsNav.contains(e.target)) {
        closeMenu(e)
    }
}

btnNavOpen.addEventListener("click", showMenu);
btnNavClose.addEventListener("click", closeMenu);
document.addEventListener("click", responsiveCloseMenu);

// Tratando da verificação de email e senha
const formRegister = document.querySelector('.form-register')
const nameRegister = document.querySelector('#name-register')
const emailRegister = document.querySelector('#email-register');
const emailRegisterVerify = document.querySelector('#email-register-verify');
const passwordRegister = document.querySelector('#password-register');
const passwordRegisterVerify = document.querySelector('#password-register-verify');
const emailVerifyMessage = document.querySelector('.email-verify-message');
const passwordVerifyMessage = document.querySelector('.password-verify-message');
const rawPasswordRules = document.querySelector('.password-rules')
const listPasswordRules = Array.from(rawPasswordRules.querySelectorAll('li'));


function verifyEmail (e) {
   const emailsMatch = emailRegister.value === emailRegisterVerify.value 
   if (emailsMatch) {
    emailRegisterVerify.classList.remove('no-equal');
    emailVerifyMessage.textContent = '';
   } else {
       emailRegisterVerify.classList.add('no-equal');
       emailVerifyMessage.textContent = 'Emails não coincidem';
   }

}

function verifyPasswordChecklist (e) {
    const password = passwordRegister.value;
    listPasswordRules[0].classList.toggle('is-check', password.length >= 8);
    listPasswordRules[1].classList.toggle('is-check', /[#!@$]/.test(password));
    listPasswordRules[2].classList.toggle('is-check', /[A-Z]/.test(password))
}

function verifyPassword(e) {
    const passwordsMatch = passwordRegister.value === passwordRegisterVerify.value

    if (passwordsMatch) {
        passwordRegisterVerify.classList.remove('no-equal');
        passwordVerifyMessage.textContent = '';
    } else {
        passwordRegisterVerify.classList.add('no-equal');
        passwordVerifyMessage.textContent = 'As senhas não coincidem'
    }
}

passwordRegister.addEventListener("input", verifyPasswordChecklist)
emailRegisterVerify.addEventListener("input", verifyEmail)
passwordRegisterVerify.addEventListener("input", verifyPassword)
formRegister.addEventListener("submit", (e) => {
    const formatoComum = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validName = nameRegister.value.trim() !== ''
    const validEmails = (emailRegister.value.trim() === emailRegisterVerify.value.trim()) && (emailRegister.value !== '') && (formatoComum.test(emailRegister.value.trim()))
    const validPassords = listPasswordRules.reduce((acc, element) => acc && element.classList.contains('is-check'), true)

    if (!(validName && validEmails && validPassords)) {
        e.preventDefault()
        alert("Ops! Verifique as informações em seu formulário")
    }

})
