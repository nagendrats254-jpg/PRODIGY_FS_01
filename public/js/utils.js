// Utility functions

const API_URL = '/api';

// Token Management
const getToken = () => localStorage.getItem('token');
const setToken = (token) => localStorage.setItem('token', token);
const removeToken = () => localStorage.removeItem('token');

// API call wrapper
async function apiCall(endpoint, method = 'GET', body = null) {
  const headers = {
    'Content-Type': 'application/json',
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const data = await response.json();
    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    console.error('API Error:', error);
    return { ok: false, status: 500, data: { success: false, error: 'Network error occurred' } };
  }
}

// UI Helpers
function showAlert(message, type = 'error') {
  const container = document.getElementById('alert-container');
  if (!container) return;

  container.innerHTML = `
    <div class="alert alert-${type}">
      ${type === 'error' ? '⚠️' : '✅'} ${message}
    </div>
  `;

  // Auto clear after 5 seconds
  setTimeout(() => {
    container.innerHTML = '';
  }, 5000);
}

function setButtonLoading(btn, isLoading, originalText) {
  if (isLoading) {
    btn.disabled = true;
    btn.innerHTML = `<span class="loader"></span> Loading...`;
  } else {
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
}
