/* ==========================================================================
   Origen & Tueste — Lógica compartida y persistencia en localStorage
   ========================================================================== */

const STORAGE_KEYS = {
  PRODUCTS: 'ot_coffee_products_v1',
  ORDERS: 'ot_coffee_orders_v1',
  SESSION: 'ot_coffee_session_v1',
  FLASH: 'ot_coffee_flash_v1',
};

const DEFAULT_PRODUCTS = [
  {
    id: 'CAF-001',
    name: 'V60 Geisha Caranavi',
    category: 'Método Filtrado',
    origin: 'Caranavi, La Paz · Lavado (Notas a jazmín y bergamota)',
    price: 32.0,
    stock: 18,
  },
  {
    id: 'CAF-002',
    name: 'Espresso Doble Huila',
    category: 'Espresso',
    origin: 'Huila, Colombia · Tueste medio (Caramelo y cacao)',
    price: 18.0,
    stock: 42,
  },
  {
    id: 'CAF-003',
    name: 'Flat White Avena',
    category: 'Espresso',
    origin: 'Blend Origen · Textura sedosa con leche de avena',
    price: 25.0,
    stock: 26,
  },
  {
    id: 'CAF-004',
    name: 'Cold Brew Naranja',
    category: 'Bebida Fría',
    origin: 'Extracción en frío 18h con infusión cítrica natural',
    price: 24.0,
    stock: 14,
  },
  {
    id: 'CAF-005',
    name: 'Chemex Yungas Honey',
    category: 'Método Filtrado',
    origin: 'Coroico, Bolivia · Proceso Honey (Miel y durazno)',
    price: 36.0,
    stock: 9,
  },
  {
    id: 'PAS-001',
    name: 'Croissant de Almendras',
    category: 'Pastelería',
    origin: 'Hojaldre artesanal con crema frangipane tostada',
    price: 22.0,
    stock: 11,
  },
  {
    id: 'PAS-002',
    name: 'Roll de Cardamomo',
    category: 'Pastelería',
    origin: 'Masa brioche fermentada con especias escandinavas',
    price: 19.0,
    stock: 4,
  },
  {
    id: 'GRA-001',
    name: 'Grano Boliviano 250g',
    category: 'Grano en Bolsa',
    origin: 'Tueste reciente · Ideal para prensa francesa o V60',
    price: 78.0,
    stock: 15,
  },
];

const DEFAULT_ORDERS = [
  {
    orderId: 'PED-1041',
    date: '2026-11-29 08:45',
    customer: 'Mesa 03 · Valeria Rojas',
    productId: 'CAF-001',
    productName: 'V60 Geisha Caranavi',
    quantity: 2,
    unitPrice: 32.0,
    total: 64.0,
    paymentMethod: 'QR Bancario',
    status: 'Entregado',
    notes: 'Extracción en 2:45 min · Temperatura 92°C',
  },
  {
    orderId: 'PED-1042',
    date: '2026-11-29 09:15',
    customer: 'Barra · Diego Mendoza',
    productId: 'CAF-003',
    productName: 'Flat White Avena',
    quantity: 1,
    unitPrice: 25.0,
    total: 25.0,
    paymentMethod: 'Tarjeta',
    status: 'Entregado',
    notes: 'Sin azúcar',
  },
  {
    orderId: 'PED-1043',
    date: '2026-11-29 10:02',
    customer: 'Mesa 05 · Sofía Paredes',
    productId: 'PAS-001',
    productName: 'Croissant de Almendras',
    quantity: 3,
    unitPrice: 22.0,
    total: 66.0,
    paymentMethod: 'Efectivo',
    status: 'Entregado',
    notes: 'Calentar ligeramente antes de servir',
  },
  {
    orderId: 'PED-1044',
    date: '2026-11-29 11:20',
    customer: 'Para llevar · Mateo Siles',
    productId: 'GRA-001',
    productName: 'Grano Boliviano 250g',
    quantity: 2,
    unitPrice: 78.0,
    total: 156.0,
    paymentMethod: 'QR Bancario',
    status: 'Preparado',
    notes: 'Molienda media para V60',
  },
  {
    orderId: 'PED-1045',
    date: '2026-11-29 15:40',
    customer: 'Mesa 01 · Camila Arce',
    productId: 'CAF-004',
    productName: 'Cold Brew Naranja',
    quantity: 2,
    unitPrice: 24.0,
    total: 48.0,
    paymentMethod: 'Tarjeta',
    status: 'En barra',
    notes: 'Con hielo grande y piel de naranja',
  },
  {
    orderId: 'PED-1046',
    date: '2026-11-29 16:55',
    customer: 'Mesa 04 · Andrés Guzmán',
    productId: 'CAF-005',
    productName: 'Chemex Yungas Honey',
    quantity: 1,
    unitPrice: 36.0,
    total: 36.0,
    paymentMethod: 'QR Bancario',
    status: 'En barra',
    notes: 'Servir en jarra compartida para 2 tazas',
  },
];

/**
 * Inicializa datos semilla si localStorage está vacío.
 */
function ensureSeedData() {
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  }
}

function getProducts() {
  ensureSeedData();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
  } catch {
    return [...DEFAULT_PRODUCTS];
  }
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getOrders() {
  ensureSeedData();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
  } catch {
    return [...DEFAULT_ORDERS];
  }
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION));
  } catch {
    return null;
  }
}

function setSession(sessionData) {
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

function setFlashMessage(message) {
  sessionStorage.setItem(STORAGE_KEYS.FLASH, message);
}

function consumeFlashMessage() {
  const msg = sessionStorage.getItem(STORAGE_KEYS.FLASH);
  if (msg) {
    sessionStorage.removeItem(STORAGE_KEYS.FLASH);
  }
  return msg;
}

function formatCurrency(value) {
  const num = Number(value) || 0;
  return `Bs. ${num.toFixed(2)}`;
}

function formatNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getStockBadge(stock) {
  const qty = Number(stock) || 0;
  if (qty <= 0) return { label: 'Agotado', cls: 'badge-danger' };
  if (qty <= 6) return { label: 'Stock bajo', cls: 'badge-warning' };
  return { label: 'Disponible', cls: 'badge-success' };
}

function getOrderStatusBadge(status) {
  if (status === 'Entregado') return 'badge-success';
  if (status === 'Preparado') return 'badge-neutral';
  return 'badge-warning';
}

function getNextOrderStatus(status) {
  if (status === 'En barra') return 'Preparado';
  if (status === 'Preparado') return 'Entregado';
  return null;
}

function getCategoryIcon(category) {
  const icons = {
    Espresso:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    'Método Filtrado':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16l-6 8v7l-4 2v-9L4 4Z"/><path d="M7 15h10"/></svg>',
    'Bebida Fría':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1.5 14h-9L6 7Z"/><path d="M4 7h16"/><path d="m14 2-2 5"/></svg>',
    Pastelería:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.6 13.11 5.8 9.2a4 4 0 0 1 7.8-.2l.7 2.1"/><path d="M19.4 13.11 18.2 9.2a4 4 0 0 0-7.8-.2"/><path d="M3 16c0 2.2 4 4 9 4s9-1.8 9-4c0-1.6-2-3-4-3.5l-1 3.5H8l-1-3.5C5 13 3 14.4 3 16Z"/></svg>',
    'Grano en Bolsa':
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h12l1 14H5L6 6Z"/><path d="M8 6V4h8v2"/><ellipse cx="12" cy="13" rx="2.5" ry="3.5" transform="rotate(-25 12 13)"/></svg>',
  };
  return icons[category] || icons.Espresso;
}

function restockProduct(productId, delta = 5) {
  const products = getProducts();
  const target = products.find((p) => p.id === productId);
  if (!target) return null;
  target.stock = Number(target.stock || 0) + Number(delta);
  saveProducts(products);
  return target;
}

function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toast._timer);
  toast._timer = window.setTimeout(() => {
    toast.classList.remove('visible');
  }, 3400);
}

function resetDemoData() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  setFlashMessage('Datos de demostración restablecidos correctamente.');
  window.location.reload();
}

/**
 * Inicializa la barra lateral, sesión activa y mensajes flash en las páginas internas.
 */
function initAppShell(activeNavId) {
  ensureSeedData();

  const navLinks = document.querySelectorAll('[data-nav]');
  navLinks.forEach((link) => {
    if (link.dataset.nav === activeNavId) {
      link.classList.add('active');
    }
  });

  const session = getSession();
  const userNameEl = document.getElementById('session-user-name');
  const userRoleEl = document.getElementById('session-user-role');
  const userAvatarEl = document.getElementById('session-user-avatar');

  if (session && userNameEl && userRoleEl && userAvatarEl) {
    userNameEl.textContent = session.name || 'Barista Principal';
    userRoleEl.textContent = session.role || 'Turno Mañana';
    userAvatarEl.textContent = (session.name || 'OT')
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      window.location.href = 'index.html';
    });
  }

  const resetBtn = document.getElementById('reset-demo-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetDemoData);
  }

  const flash = consumeFlashMessage();
  if (flash) {
    showToast(flash);
  }
}
