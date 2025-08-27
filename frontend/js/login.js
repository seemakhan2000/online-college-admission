const protectedPages = ['apply.html', 'status.html', 'admin.html'];

function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
}

function startTokenExpiryTimer(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiryTime = payload.exp * 1000;
    const timeLeft = expiryTime - Date.now();

    if (timeLeft > 0) {
      setTimeout(() => {
        localStorage.clear();
        alert('Session expired. Please login again.');
        window.location.href = '/frontend/index.html';
      }, timeLeft);
    }
  } catch {}
}


function getLoginRedirect(page = '') {
  const loginPage = '/frontend/pages/auth/login.html'; 
  if (!page) return loginPage;
  if (page.startsWith('auth/')) {
    page = page.replace(/^auth\//, '');
  }

  return `${loginPage}?redirect=/frontend/pages/${page}`;
}



function showToast(message, type = 'success') {
  const container = document.getElementById('customToastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `custom-toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}"></i>
    </div>
    <div>${message}</div>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

document.addEventListener('DOMContentLoaded', async () => {
  const currentPage = window.location.pathname.split('/').pop();

 
  if (protectedPages.includes(currentPage)) {
    const token = localStorage.getItem('authToken');

    if (!token || isTokenExpired(token)) {
      localStorage.clear();
      window.location.href = getLoginRedirect(currentPage);
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/auth/verify`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error();
      startTokenExpiryTimer(token);
    } catch {
      localStorage.clear();
      window.location.href = getLoginRedirect(currentPage);
      return;
    }
  }
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const email = this.email.value.trim();
      const password = this.password.value.trim();

      try {
        const res = await fetch(`${BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const result = await res.json();

        if (res.ok) {
          localStorage.setItem('authToken', result.token);
          localStorage.setItem('isLoggedIn', 'true');
          startTokenExpiryTimer(result.token);

          showToast(result.message || 'Login successful!', 'success');

          const params = new URLSearchParams(window.location.search);
         
          const redirectPage = params.get('redirect') || '/frontend/pages/apply.html';


let finalRedirect = redirectPage;
if (redirectPage.includes('/frontend/pages/auth/')) {
  finalRedirect = redirectPage.replace('/frontend/pages/auth/', '/frontend/pages/');
}

setTimeout(() => {
  window.location.href = finalRedirect;
}, 1000);

        } else {
          showToast(result.message || 'Invalid email or password.', 'error');
        }
      } catch {
        showToast('Something went wrong.', 'error');
      }
    });
  }

 const applyBtn = document.getElementById('applyBtn');
if (applyBtn) {
  applyBtn.addEventListener('click', async () => {
    const token = localStorage.getItem('authToken');

    if (!token || isTokenExpired(token)) {
      localStorage.clear();
      window.location.href = '/frontend/index.html';
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/auth/verify`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) throw new Error();
      window.location.href = '/frontend/pages/apply.html';
    } catch {
      localStorage.clear();
      window.location.href = getLoginRedirect('apply.html');
    }
  });
}
})