import initUserForm from './components/UserForm.js';
import LoginForm from './components/LoginForm.js';
import BookLibrary from './components/BookLibrary.js';
import AdminPanel from './components/AdminPanel.js';
import SupabaseUserRepository from './infra/SupabaseUserRepository.js';
import UserAuthenticator from './services/UserAuthenticator.js';

// get managed admin emails from env variable
let ADMIN_EMAILS = [];

try {
  const adminEmailsEnv = import.meta.env.VITE_ADMIN_EMAILS;
  
  if (adminEmailsEnv) {
    ADMIN_EMAILS = adminEmailsEnv
      .split(',')
      .map(email => email.trim().toLowerCase())
      .filter(email => {
        // basic email validation (just for the admin part)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      });
  }
  
  if (ADMIN_EMAILS.length === 0) {
    console.warn('No valid admin emails configured in VITE_ADMIN_EMAILS');
  } else {
    console.log('Admin emails configured:', ADMIN_EMAILS);
  }
} catch (error) {
  console.error('Error parsing admin emails:', error);
}

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  app.classList.add('flex-container');

  const userRepo = new SupabaseUserRepository();
  const auth = new UserAuthenticator(userRepo);

  const authContainer = document.createElement('div');
  authContainer.classList.add('auth-container');
  app.appendChild(authContainer);

  // Registration
  const registerCard = document.createElement('div');
  registerCard.classList.add('card');
  registerCard.appendChild(initUserForm());
  authContainer.appendChild(registerCard);

  // Login
  const loginCard = document.createElement('div');
  loginCard.classList.add('card');
  loginCard.appendChild(LoginForm({
    onLogin: async (userId, email) => {
      try {
        const user = await auth.login(userId, email);

        // save in localStorage so they persist on refresh
        localStorage.setItem('userId', userId);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', user.name);
        
        const userEmail = email.toLowerCase();
        const isAdmin = ADMIN_EMAILS.includes(userEmail);
        localStorage.setItem('isAdmin', isAdmin);
        
        authContainer.style.display = 'none';
        
        if (isAdmin) {
          showAdminPanel();
        } else {
          showLibrary(user.name);
        }
        
        return user;
      } catch (error) {
        console.error("Login error:", error);
        throw error;
      }
    }
  }));
  authContainer.appendChild(loginCard);

  function showLibrary(userName) {
    const libraryCard = document.createElement('div');
    libraryCard.classList.add('card', 'library-card');
    libraryCard.appendChild(BookLibrary({ 
      userName: userName,
      onBack: () => {
        libraryCard.remove();
        authContainer.style.display = 'flex';
        // clear stored data
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        localStorage.removeItem('isAdmin');
      }
    }));
    app.appendChild(libraryCard);
  }

  function showAdminPanel() {
    const adminCard = document.createElement('div');
    adminCard.classList.add('card', 'library-card');
    adminCard.appendChild(AdminPanel({ 
      onBack: () => {
        adminCard.remove();
        authContainer.style.display = 'flex';
        // Clear stored data
        localStorage.removeItem('userId');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        localStorage.removeItem('isAdmin');
      }
    }));
    app.appendChild(adminCard);
  }
  // auto-login if data in localStorage
  const savedUserId = localStorage.getItem('userId');
  const savedUserEmail = localStorage.getItem('userEmail');
  const savedUserName = localStorage.getItem('userName');
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  if (savedUserId && savedUserEmail) {
    authContainer.style.display = 'none';
    if (isAdmin) {
      showAdminPanel();
    } else {
      showLibrary(savedUserName || 'User');
    }
  }
});