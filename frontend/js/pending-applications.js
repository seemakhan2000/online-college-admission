  document.addEventListener('DOMContentLoaded', () => {
      loadApplications();
    });

    async function loadApplications() {
      try {
        const res = await fetch(`${BASE_URL}/api/applications/filter/Pending`);

        const applications = await res.json();
        renderTable(applications);
      } catch (err) {
        console.error('Error loading applications:', err);
      }
    }

    function renderTable(applications) {
      const tbody = document.getElementById('applicationTableBody');
      tbody.innerHTML = '';

      applications.forEach(app => {
        const tr = document.createElement('tr');
     tr.innerHTML = `
  <td>
    <img src="${BASE_URL}/uploads/${app.image}" alt="User Image" class="application-img" />
  </td>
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
    <span class="badge ${app.status === 'Confirmed' ? 'bg-success' : 'bg-warning text-dark'}">
      ${app.status || 'Pending'}
    </span>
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
  }

    async function updateStatus(id, status) {
      try {
        const res = await fetch(`${BASE_URL}/api/applications/${id}/status`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status })
        });
        const data = await res.json();
       showToast(data.message || "Status updated", "success");

        loadApplications();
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
       showToast(data.message || "Application deleted", "success");

        loadApplications();
      } catch (err) {
        console.error('Error deleting application:', err);
      }
    }
    function adminLogout() {
  window.location.href = "/frontend/pages/index.html";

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