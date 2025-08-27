

async function adminLogin() {
  const name = document.getElementById("adminName").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  if (!name || !password) {
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/api/auth/admin-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      showToast("Form submitted successfully!", "success");
      setTimeout(() => {
        window.location.href = "view-application.html";
      }, 1000);
    } else {
  
    }
  } catch (err) {
    
   showToast("Something went wrong.", "error");
  }
}

function adminLogout() {
  localStorage.removeItem("adminToken");  
  window.location.href = "index.html";
}
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `custom-toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      <i class="bi ${type === 'success' ? 'bi-check' : 'bi-x'}"></i>
    </div>
    <div>${message}</div>`;
  document.getElementById('customToastContainer').appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}
function adminLogout() {
  window.location.href = "/frontend/pages/index.html";

}
