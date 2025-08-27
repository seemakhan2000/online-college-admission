document.getElementById('statusForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const cnic = document.getElementById('cnic').value.trim();
  const resultDiv = document.getElementById('result');

  resultDiv.innerHTML = '';

  try {
    const res = await fetch(`${BASE_URL}/api/applications/status/${cnic}`);


    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Unable to fetch status');
    }

    const data = await res.json();

    resultDiv.innerHTML = `
      <div class="alert alert-success">
        <h5><i class="bi bi-check-circle-fill"></i> Application Found</h5>
        <p><strong>Name:</strong> ${data.fullName}</p>
        <p><strong>Program:</strong> ${data.program}</p>
        <p><strong>Status:</strong> <span class="text-primary">${data.status}</span></p>
      </div>
    `;
  } catch (err) {
    resultDiv.innerHTML = `
      <div class="alert alert-danger">
        <i class="bi bi-x-circle-fill"></i> ${err.message}
      </div>
    `;
  }
});
