// Handle Login and Registration

document.addEventListener('DOMContentLoaded', () => {
  // If user is already logged in, redirect to dashboard
  if (getToken()) {
    window.location.href = '/';
    return;
  }

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const btn = document.getElementById('submit-btn');
      
      setButtonLoading(btn, true, 'Sign In');
      
      const { ok, data } = await apiCall('/auth/login', 'POST', { email, password });
      
      if (ok && data.success) {
        setToken(data.token);
        showAlert('Login successful! Redirecting...', 'success');
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        setButtonLoading(btn, false, 'Sign In');
        showAlert(data.error || 'Login failed');
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const username = document.getElementById('username').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const role = document.getElementById('role') ? document.getElementById('role').value : 'user';
      const btn = document.getElementById('submit-btn');
      
      setButtonLoading(btn, true, 'Create Account');
      
      const { ok, data } = await apiCall('/auth/register', 'POST', { 
        username, email, password, role 
      });
      
      if (ok && data.success) {
        setToken(data.token);
        showAlert('Registration successful! Redirecting...', 'success');
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        setButtonLoading(btn, false, 'Create Account');
        showAlert(data.error || 'Registration failed');
      }
    });
  }
});
