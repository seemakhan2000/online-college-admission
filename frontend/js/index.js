
const applyBtn = document.getElementById('applyBtn');
if (applyBtn) {
  applyBtn.addEventListener('click', () => {
    const token = localStorage.getItem('authToken');
    if (!token || isTokenExpired(token)) {
      localStorage.clear();
      window.location.href = getLoginRedirect('apply.html');
    } 
    else {
      window.location.href = 'apply.html';
    }
  });
}
