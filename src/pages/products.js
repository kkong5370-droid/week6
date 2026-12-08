export function ProductsPage() {
  return `
    <section class="card">
      <h2>หน้าสินค้า</h2>
      <p class="muted">ยังไม่มีรายการสินค้าในขณะนี้ สามารถเพิ่มสินค้าได้ภายหลัง</p>
      <div class="empty-box">
        <p>กำลังเตรียมรายการสินค้าสำหรับเปิดขายออนไลน์</p>
        <button class="btn-secondary" onclick="navigate('/admin')">ไปจัดการที่หน้าแอดมิน</button>
      </div>
    </section>
  `;
}