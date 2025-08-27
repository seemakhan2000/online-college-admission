
document.addEventListener('DOMContentLoaded', () => {
  
  const applyForm = document.getElementById('applyForm');

  if (!applyForm) {
    console.warn(" applyForm not found");
    return;
  }
  applyForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const isLoggedIn = localStorage.getItem("isLoggedIn");
 if (!isLoggedIn) {
  window.location.href = 'auth/login.html?redirect=/frontend/pages/apply.html';
  return;
}


  const formData = new FormData(applyForm);

  try {
    const res = await fetch(`${BASE_URL}/api/applications/submit`, {
      method: 'POST',
      body: formData
    });


    let data;
    try {
      data = await res.json();
    } catch (err) {
      console.error("JSON parse error:", err);
      showToast("Invalid server response", "error");
      return;
    }

    if (res.ok && data.applicationId) {
      showToast("Application submitted successfully!", "success");
      setTimeout(() => {
        window.location.href = `/frontend/pages/thankyou.html?id=${data.applicationId}`;
      }, 4000);
    } else {
      showToast(data.message || "Submission failed", "error");
    }
  } catch (err) {
    console.error("Form submission error:", err);
    showToast(err.message || "Submission failed", "error");
  }
});

});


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

const token = localStorage.getItem('authToken');
  if (!token) {
   window.location.href = 'auth/login.html?redirect=/frontend/pages/apply.html';

  }

  