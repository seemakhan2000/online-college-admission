async function loadComponent(id, path) {
  try {
    const res = await fetch(path);
    const html = await res.text();
    document.getElementById(id).innerHTML = html;
  } catch (error) {
    console.error(`Failed to load ${path}:`, error);
  }
}

const currentPath = window.location.pathname;

if (currentPath.includes('admin')) {
  loadComponent('navbar', '/frontend/components/admin-nav.html');
  loadComponent('footer', '/frontend/components/admin-footer.html');
} else {
  loadComponent('navbar', '/frontend/components/navbar.html');
  loadComponent('footer', '/frontend/components/footer.html');
}
