import SupabaseUserRepository from '../infra/SupabaseUserRepository.js';
import UserValidator from '../services/UserValidator.js';
import UserCreator from '../services/UserCreator.js';
import EmailNotificationSender from '../notification/EmailNotificationSender.js';

const repository = new SupabaseUserRepository();
const validator = new UserValidator({ repository });
const sender = new EmailNotificationSender();
const creator = new UserCreator({ repository, validator, notificationSender: sender });

export default function initUserForm() {
  const container = document.createElement('div');

  container.innerHTML = `
    <h1>Register</h1>
    <form id="registration-form">
      <label>Email
        <input name="email" type="email" required placeholder="Enter your email" />
      </label>
      <label>DPI
        <input name="dpi" type="text" pattern="\\d{13}" maxlength="13" title="DPI must be exactly 13 digits" required placeholder="Enter your DPI" />
      </label>
      <label>Name
        <input name="name" type="text" required placeholder="Enter your name" />
      </label>
      <label>Age
        <input name="age" type="number" min="1" max="99" required placeholder="Enter your age" />
      </label>
      <button type="submit">Register</button>
    </form>
    <div id="status"></div>
  `;

  const form = container.querySelector('#registration-form');
  const status = container.querySelector('#status');

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    status.style.color = '#333';
    status.textContent = 'Processing...';

    const formData = new FormData(form);
    const payload = {
      email: formData.get('email'),
      dpi: formData.get('dpi'),
      name: formData.get('name'),
      age: formData.get('age') ? Number(formData.get('age')) : undefined
    };

    try {
      const userDto = await creator.run(payload);
      status.style.color = 'green';
      status.textContent = `Registered: ${userDto.email}. Confirmation email sent.`;
      form.reset();
    } catch (err) {
      status.style.color = 'red';
      status.textContent = `Error: ${err.message}`;
      console.error(err);
    }
  });

  return container; 
}
