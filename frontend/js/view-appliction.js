async function loadApplications() {
  try {
   const res = await fetch(`${BASE_URL}/api/applications`);
    const applications = await res.json();

    const tbody = document.getElementById('applicationTableBody');
    tbody.innerHTML = '';

    
    const unconfirmedApps = applications.filter(app => app.status !== 'Confirmed');

    unconfirmedApps.forEach(app => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><img src="${BASE_URL}/uploads/${app.image}" alt="User Image" class="rounded-circle" style="width: 50px; height: 50px; object-fit: cover;" /></td>

        <td>${app.firstName} ${app.lastName}</td>
        <td>${app.email}</td>
        <td>${app.phone}</td>
        <td>${app.cnic}</td>
        <td>${new Date(app.dob).toLocaleDateString()}</td>
        <td>${app.address}</td>
        <td>${app.program}</td>
        <td>${app.matricMarks || 'Null'}</td>
  <td>${app.interMarks || 'Null'}</td>
     

        <td>
          <span class="badge ${app.status === 'Confirmed' ? 'bg-success' : 'bg-warning text-dark'}">${app.status || 'Pending'}</span>
        </td>
        <td>
  <div class="d-flex flex-column align-items-center gap-2 my-1">
    <button class="btn btn-sm btn-success" onclick="updateStatus('${app._id}', 'Confirmed')">
      <i class="bi bi-check-circle-fill"></i>
    </button>
    <button class="btn btn-sm btn-danger" onclick="deleteApplication('${app._id}')">
      <i class="bi bi-trash3-fill"></i>
    </button>
  </div>
</td>

      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error('Failed to load applications:', err);
  }
}

async function updateStatus(id, status) {
  try {
    const res = await fetch(`${BASE_URL}/api/applications/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });

    const data = await res.json();
    if (res.ok) {
    showToast(data.message || 'Status updated successfully!', 'success');
      loadApplications();
    } else {
      showToast(data.message || 'Failed to update status', 'error');
    }
  } catch (err) {
    console.error('Error updating status:', err);
  }
}

async function deleteApplication(id) {
  if (!confirm('Are you sure you want to delete this application?')) return;
  try {
   const res = await fetch(`${BASE_URL}/api/applications/${id}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    if (res.ok) {
      showToast(data.message || 'Application deleted', 'success');
      loadApplications();
    } else {
     showToast(data.message || 'Failed to delete application', 'error');
    }
  } catch (err) {
    console.error('Error deleting application:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadApplications();
});


async function updateStatus(id, status) {
  try {
  const res = await fetch(`${BASE_URL}/api/applications/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });

    const data = await res.json();
    if (res.ok) {
     showToast(data.message || 'Status updated successfully!', 'success');
      loadApplications();
    } else {
       showToast(data.message || 'Failed to update status', 'error');
    }
  } catch (err) {
    console.error('Error updating status:', err);
  }
}


async function deleteApplication(id) {
  if (!confirm('Are you sure you want to delete this application?')) return;
  try {
    const res = await fetch(`${BASE_URL}/api/applications/${id}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    if (res.ok) {
    showToast(data.message || 'Application deleted', 'success');
      loadApplications();
    } else {
    showToast(data.message || 'Failed to delete application', 'error');
    }
  } catch (err) {
    console.error('Error deleting application:', err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadApplications();
});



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
