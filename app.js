const form = document.querySelector('#login-form');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const message = document.querySelector('#form-message');
const togglePassword = document.querySelector('#toggle-password');

togglePassword.addEventListener('click', () => {
  const shouldShow = passwordInput.type === 'password';
  passwordInput.type = shouldShow ? 'text' : 'password';
  togglePassword.textContent = shouldShow ? 'Hide' : 'Show';
  togglePassword.setAttribute('aria-label', shouldShow ? 'Hide password' : 'Show password');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.textContent = '';
  emailInput.removeAttribute('aria-invalid');
  passwordInput.removeAttribute('aria-invalid');

  if (!emailInput.validity.valid) {
    emailInput.setAttribute('aria-invalid', 'true');
    message.textContent = 'Please enter a valid email address.';
    emailInput.focus();
    return;
  }

  if (passwordInput.value.length < 6) {
    passwordInput.setAttribute('aria-invalid', 'true');
    message.textContent = 'Password must be at least 6 characters.';
    passwordInput.focus();
    return;
  }

  message.style.color = '#27845e';
  message.textContent = 'Form looks good. Connect your authentication API to sign in.';
});
