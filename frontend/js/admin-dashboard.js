document.addEventListener("DOMContentLoaded", () => {
  loadDashboardStats();
});

async function loadDashboardStats() {
  try {
   const res = await fetch(`${BASE_URL}/api/applications`);
    const data = await res.json();

    
    const total = data.length;
    const pending = data.filter(app => app.status === "Pending").length;
    const confirmed = data.filter(app => app.status === "Confirmed").length;
    const rejected = data.filter(app => app.status === "Rejected").length;

   
    document.getElementById("totalCount").textContent = total;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("confirmedCount").textContent = confirmed;
    document.getElementById("rejectedCount").textContent = rejected;

    
    renderStatusChart(pending, confirmed, rejected);
  } catch (err) {
    console.error("Error loading dashboard stats:", err);
  }
}

function renderStatusChart(pending, confirmed, rejected) {
  const ctx = document.getElementById("statusChart").getContext("2d");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Pending", "Confirmed", "Rejected"],
      datasets: [{
        label: "Application Status",
        data: [pending, confirmed, rejected],
        backgroundColor: ["#ffc107", "#28a745", "#dc3545"],
        borderColor: ["#fff", "#fff", "#fff"],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom"
        },
        title: {
          display: true,
          text: "Application Status Distribution"
        }
      }
    }
  });
}
function adminLogout() {
  window.location.href = "/frontend/pages/index.html";

}
