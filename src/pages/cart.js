export function CartPage() {
  return `
    <section class="card">
      <h2>ตะกร้าสินค้า</h2>
      <p class="muted">ตะกร้าสินค้ายังว่างอยู่</p>
      <button class="btn-primary" onclick="navigate('/products')">ไปหน้าสินค้า</button>
    </section>
  `;
}