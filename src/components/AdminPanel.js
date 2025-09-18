import SupabaseUserRepository from '../infra/SupabaseUserRepository.js';

export default function AdminPanel({ onBack }) {
  const container = document.createElement('div');
  const userRepo = new SupabaseUserRepository();

  container.innerHTML = `
    <div class="library-header">
      <h1>Admin Panel - User Management</h1>
      <button id="back-button" class="back-button">← Back</button>
    </div>
    <div class="admin-container">
      <h2>Registered Users</h2>
      <div id="users-list" class="users-grid"></div>
    </div>
  `;

  const backButton = container.querySelector('#back-button');
  const usersList = container.querySelector('#users-list');

  backButton.addEventListener('click', onBack);

  async function loadUsers() {
    try {
      usersList.innerHTML = '<p>Loading users...</p>';
      const users = await userRepo.getAllUsers();
      displayUsers(users);
    } catch (error) {
      usersList.innerHTML = `<p class="error">Error loading users: ${error.message}</p>`;
    }
  }

  function displayUsers(users) {
    if (users.length === 0) {
      usersList.innerHTML = '<p>No users registered</p>';
      return;
    }

    usersList.innerHTML = users.map(user => `
      <div class="user-card" data-user-id="${user.id}" data-current-status="${user.is_valid}">
        <div class="user-info">
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>DPI: ${user.dpi || 'N/A'}</p>
          <p>Age: ${user.age || 'N/A'}</p>
          <p>Registered: ${new Date(user.created_at).toLocaleDateString()}</p>
          <div class="user-status">
            <span class="status-badge ${user.is_valid ? 'active' : 'inactive'}">
              ${user.is_valid ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>
        <div class="user-actions">
          <button class="toggle-status-btn" data-user-id="${user.id}" data-current-status="${user.is_valid}">
            ${user.is_valid ? 'Deactivate' : 'Activate'}
          </button>
        </div>
      </div>
    `).join('');

    usersList.querySelectorAll('.toggle-status-btn').forEach(button => {
      button.addEventListener('click', async (e) => {
        const userId = e.target.dataset.userId;
        const currentStatus = e.target.dataset.currentStatus === 'true';
        const newStatus = !currentStatus;

        try {
          e.target.textContent = 'Updating...';
          e.target.disabled = true;

          await userRepo.updateUserValidity(userId, newStatus);
          
          e.target.dataset.currentStatus = newStatus;
          e.target.textContent = newStatus ? 'Deactivate' : 'Activate';
          e.target.disabled = false;
          
          const userCard = e.target.closest('.user-card');
          const statusBadge = userCard.querySelector('.status-badge');
          statusBadge.className = `status-badge ${newStatus ? 'active' : 'inactive'}`;
          statusBadge.textContent = newStatus ? 'Active' : 'Inactive';
          
          alert(`User ${newStatus ? 'activated' : 'deactivated'} successfully!`);
        } catch (error) {
          e.target.textContent = currentStatus ? 'Deactivate' : 'Activate';
          e.target.disabled = false;
          alert('Error updating user status: ' + error.message);
        }
      });
    });
  }

  setTimeout(loadUsers, 0);

  return container;
}