export function HomePage() {
  return `
    <section class="hero">
      <span class="tag">ร้านค้าออนไลน์</span>
      <h1>KhaoKlang Shop</h1>
      <p>ร้านขายของออนไลน์ เปิดรับคำสั่งซื้อและอัปเดตสินค้าเร็วๆ นี้</p>
      <button class="btn-primary" onclick="navigate('/products')">ไปหน้าสินค้า</button>
    </section>
  `;
}