// Dashboard Logic

document.addEventListener('DOMContentLoaded', async () => {
  const token = getToken();
  
  // Protect route client-side
  if (!token) {
    window.location.href = '/login.html';
    return;
  }

  // Fetch user profile
  const { ok, data } = await apiCall('/auth/me');
  
  if (!ok || !data.success) {
    // Token might be invalid or expired
    removeToken();
    window.location.href = '/login.html';
    return;
  }

  const user = data.data;

  // Populate UI
  document.getElementById('user-name').textContent = user.username;
  document.getElementById('user-avatar').textContent = user.username.charAt(0).toUpperCase();
  document.getElementById('role-display').textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
  document.getElementById('email-display').textContent = user.email;

  // Show page after data is loaded to prevent flickering
  document.getElementById('dashboard-body').style.display = 'block';

  // Role Based Access Control UI
  if (user.role === 'admin') {
    document.getElementById('admin-panel').classList.remove('hidden');
    
    // Fetch protected admin data
    const adminResponse = await apiCall('/protected/admin');
    if (adminResponse.ok && adminResponse.data.success) {
      document.getElementById('admin-secret').textContent = adminResponse.data.data;
    } else {
      document.getElementById('admin-secret').textContent = 'Failed to load admin secrets.';
    }
  }

  // Logout functionality
  document.getElementById('logout-btn').addEventListener('click', () => {
    removeToken();
    window.location.href = '/login.html';
  });
});
