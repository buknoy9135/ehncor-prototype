// Shared navigation and page-nav for prototype
const PAGES = [
  // Public
  { file: 'index.html', label: '🏠 Home' },
  { file: 'booking.html', label: '📋 Book Now' },
  { file: 'quote.html', label: '💬 Get Quote' },
  // Auth
  { file: 'login-client.html', label: '🔐 Client Login' },
  { file: 'login-staff.html', label: '🔐 Staff Login' },
  { file: 'login-admin.html', label: '🔐 Admin Login' },
  // Staff Portal
  { file: 'staff-dashboard.html', label: '⚙️ Staff Dashboard' },
  { file: 'staff-bookings.html', label: '📋 Booking Detail' },
  { file: 'staff-new-booking.html', label: '➕ New Booking' },
  { file: 'staff-quotes.html', label: '💬 Quote Inbox' },
  { file: 'calendar.html', label: '📅 Calendar' },
  { file: 'fleet.html', label: '🚛 Fleet' },
  { file: 'staff-clients.html', label: '👥 Clients' },
  { file: 'staff-documents.html', label: '📁 Documents' },
  { file: 'billing.html', label: '💰 Billing' },
  { file: 'analytics.html', label: '📊 Analytics' },
  { file: 'staff-permissions.html', label: '🛡️ Permissions' },
  // Client Portal
  { file: 'client-dashboard.html', label: '👤 Client Dashboard' },
  { file: 'client-bookings.html', label: '📋 My Bookings' },
  { file: 'client-quote.html', label: '💬 Request Quote' },
  { file: 'client-documents.html', label: '📁 My Documents' },
  { file: 'client-team.html', label: '👥 My Team' },
];

function renderPageNav(current) {
  const nav = document.getElementById('page-nav');
  if (!nav) return;
  nav.innerHTML = '<span>PAGES:</span>' +
    PAGES.map(p => `<a href="${p.file}" class="${p.file === current ? 'current' : ''}">${p.label}</a>`).join('');
}

function renderNav(activePage) {
  const nav = document.getElementById('main-nav');
  if (!nav) return;
  nav.innerHTML = `
    <div class="nav-logo">
      <div class="nav-logo-mark">EF</div>
      <div>
        <div class="nav-logo-text">EHNCOR</div>
        <div class="nav-logo-sub">Freight Services</div>
      </div>
    </div>
    <ul class="nav-links">
      <li><a href="index.html" class="${activePage==='home'?'active':''}">Home</a></li>
      <li><a href="index.html#services" class="${activePage==='services'?'active':''}">Services</a></li>
      <li><a href="booking.html" class="${activePage==='booking'?'active':''}">Book Now</a></li>
      <li><a href="quote.html" class="${activePage==='quote'?'active':''}">Get a Quote</a></li>
      <li><a href="index.html#about">About</a></li>
      <li><a href="index.html#contact">Contact</a></li>
      <li><a href="login-client.html" class="nav-cta">Client Login</a></li>
    </ul>
  `;
}

function renderPortalNav(activePage) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  const staffLinks = [
    { icon: '📊', label: 'Dashboard', page: 'staff-dashboard.html', key: 'dashboard' },
    { icon: '📋', label: 'Bookings', page: 'staff-bookings.html', key: 'bookings', count: 3 },
    { icon: '💬', label: 'Quote Requests', page: 'staff-quotes.html', key: 'quotes', count: 2 },
    { icon: '📅', label: 'Calendar', page: 'calendar.html', key: 'calendar' },
    { icon: '🚛', label: 'Fleet', page: 'fleet.html', key: 'fleet' },
    { icon: '👥', label: 'Clients', page: 'staff-clients.html', key: 'clients' },
    { icon: '💰', label: 'Billing', page: 'billing.html', key: 'billing' },
    { icon: '📁', label: 'Documents', page: 'staff-documents.html', key: 'documents' },
    { icon: '📈', label: 'Analytics', page: 'analytics.html', key: 'analytics' },
    { icon: '🛡️', label: 'Permissions', page: 'staff-permissions.html', key: 'permissions' },
  ];
  sidebar.innerHTML = staffLinks.map(l => `
    <div class="sidebar-section">
      <a href="${l.page}" class="sidebar-link ${activePage === l.key ? 'active' : ''}">
        <span class="icon">${l.icon}</span>
        ${l.label}
        ${l.count ? `<span class="badge-count">${l.count}</span>` : ''}
      </a>
    </div>
  `).join('');
}

function renderClientNav(activePage) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  sidebar.style.background = '#0D1730';
  const links = [
    { icon: '📊', label: 'Dashboard', page: 'client-dashboard.html', key: 'dashboard' },
    { icon: '📋', label: 'My Bookings', page: 'client-bookings.html', key: 'bookings' },
    { icon: '💬', label: 'Request Quote', page: 'client-quote.html', key: 'quote' },
    { icon: '💰', label: 'Billing', page: 'billing.html', key: 'billing', count: 1 },
    { icon: '📁', label: 'Documents', page: 'client-documents.html', key: 'documents' },
    { icon: '🔔', label: 'Notifications', page: 'client-dashboard.html', key: 'notifications', count: 3 },
    { icon: '👥', label: 'My Team', page: 'client-team.html', key: 'team' },
    { icon: '⚙️', label: 'Settings', page: '#', key: 'settings' },
    { icon: '↩️', label: 'Log Out', page: 'login-client.html', key: 'logout' },
  ];
  sidebar.innerHTML = links.map(l => `
    <div class="sidebar-section">
      <a href="${l.page}" class="sidebar-link ${activePage === l.key ? 'active' : ''}" style="${activePage===l.key?'background:var(--red)':''}">
        <span class="icon">${l.icon}</span>
        ${l.label}
        ${l.count ? `<span class="badge-count">${l.count}</span>` : ''}
      </a>
    </div>
  `).join('');
}
