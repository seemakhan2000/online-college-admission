document.getElementById('signupForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const data = {
    username: this.username.value,
    email: this.email.value,
    password: this.password.value
  };

  try {
    const res = await fetch(`${BASE_URL}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json(); 

    if (res.ok) {
      showToast(result.message || 'Signup successful!', 'success');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);
    } else {
      showToast(result.message || 'Signup failed. Please try again.', 'error');
    }
  } catch (err) {
    showToast('Something went wrong. Please try again later.', 'error');
  }
});


function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `custom-toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      <i class="bi ${type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill'}"></i>
    </div>
    <div>${message}</div>
  `;
  document.getElementById('customToastContainer').appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
