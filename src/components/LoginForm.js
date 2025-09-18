export default function LoginForm({ onLogin }) {
  const container = document.createElement("div");

  container.innerHTML = `
    <h1>Login</h1>
    <form id="login-form">
      <label>User ID
        <input name="userId" type="text" required placeholder="Enter your ID">
      </label>
      <label>Email
        <input name="email" type="email" required placeholder="Enter your email">
      </label>
      <button type="submit">Login</button>
      <div id="login-status"></div>
    </form>
  `;

  const form = container.querySelector("#login-form");
  const status = container.querySelector("#login-status");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userId = form.userId.value.trim();
    const email = form.email.value.trim();

    try {
      const user = await onLogin(userId, email);
      status.style.color = "green";
      status.textContent = `Welcome, ${user.name}!`;
    } catch (err) {
      status.style.color = "red";
      status.textContent = err.message;
    }
  });

  return container;
}
