document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  const captchaTextEl = document.getElementById('captcha-text');
  const captchaInput = document.getElementById('captcha-input');
  const reloadCaptchaBtn = document.getElementById('reload-captcha');
  const captchaErrorModal = new bootstrap.Modal(document.getElementById('captchaErrorModal'));
  const successModal = new bootstrap.Modal(document.getElementById('loginSuccessModal'));
  const password = document.getElementById('password');
  let captchaCode = '';

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    captchaCode = '';
    for (let i = 0; i < 6; i++) {
      captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    captchaTextEl.textContent = captchaCode;
  };

  document.getElementById('togglePassword').addEventListener('click', function () {
    const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
    password.setAttribute('type', type);
    this.querySelector('i').classList.toggle('bi-eye-slash');
    this.querySelector('i').classList.toggle('bi-eye');
  });

  reloadCaptchaBtn.addEventListener('click', generateCaptcha);

  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    if (captchaInput.value.toUpperCase() !== captchaCode.toUpperCase()) {
      captchaErrorModal.show();
      generateCaptcha();
      captchaInput.value = '';
      captchaInput.focus();
      return;
    }

    successModal.show();
  });

  generateCaptcha();
});
