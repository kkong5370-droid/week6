import './style.css';
import { HomePage } from './pages/home.js';
import { ProductsPage } from './pages/products.js';
import { CartPage } from './pages/cart.js';
import { AdminPage } from './pages/admin.js';

const routes = {
  '/': HomePage,
  '/products': ProductsPage,
  '/cart': CartPage,
  '/admin': AdminPage,
};

function NotFoundPage() {
  return `
    <section class="card not-found">
      <h1>404</h1>
      <h2>ไม่พบหน้า</h2>
      <p class="muted">ไม่พบหน้าที่คุณต้องการ กรุณาตรวจสอบลิงก์หรือกลับไปหน้าหลัก</p>
      <button class="btn-primary" onclick="navigate('/')">กลับหน้าหลัก</button>
    </section>
  `;
}

function render() {
  const path = window.location.pathname || '/';
  const PageComponent = routes[path] || NotFoundPage;

  document.querySelector('#app').innerHTML = `
    <header class="navbar">
      <a href="/" class="brand" data-link>KhaoKlang Shop</a>
      <nav class="menu">
        <a href="/" class="${path === '/' ? 'active' : ''}" data-link>หน้าหลัก</a>
        <a href="/products" class="${path === '/products' ? 'active' : ''}" data-link>สินค้า</a>
        <a href="/cart" class="${path === '/cart' ? 'active' : ''}" data-link>ตะกร้า</a>
        <a href="/admin" class="${path === '/admin' ? 'active' : ''}" data-link>แอดมิน</a>
      </nav>
    </header>
    <main class="container">
      ${PageComponent()}
    </main>
  `;
}

window.navigate = (path) => {
  window.history.pushState({}, '', path);
  render();
};

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-link]');
  if (link) {
    e.preventDefault();
    window.navigate(link.getAttribute('href'));
  }
});

window.addEventListener('popstate', render);

render();