// script.js
(function () {
  const form = document.getElementById('loginForm');
  const usernameEl = document.getElementById('username');
  const passwordEl = document.getElementById('password');
  const errorEl = document.getElementById('error');
  const welcomeEl = document.getElementById('welcome');

  function showError(msg) {
    errorEl.textContent = msg;
    welcomeEl.textContent = '';
  }

  function showSuccess(msg) {
    welcomeEl.textContent = msg;
    errorEl.textContent = '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = String(usernameEl.value || '').trim();
    const password = String(passwordEl.value || '').trim();

    // Basic client-side validation
    if (!username || !password) {
      showError('Please fill in both username and password.');
      usernameEl.focus();
      return;
    }

    // For demo: pretend login success and show message then navigate to knightbite
    showSuccess(`Successfully logged in — Welcome, ${username}!`);

    // Optionally store username to sessionStorage for the next page to greet
    try { sessionStorage.setItem('kb_username', username); } catch (err) {}

    // Redirect to your static site (assumes ./knightbite/index.html exists in same repo)
    // Show message briefly then navigate
    setTimeout(() => {
      // use location.assign so browser history is updated
      location.assign('knightbite/index.html');
    }, 1000); // 1 second to let the user see the message
  });
})();
