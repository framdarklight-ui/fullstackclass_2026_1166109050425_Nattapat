// ==========================================================
// script.js : โค้ดที่ใช้ร่วมกันทุกหน้า
// ==========================================================

// ----- 1) เมนูแบบพับได้สำหรับจอมือถือ -----
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', function () {
    // สลับ class "open" เพื่อแสดง/ซ่อนเมนู
    const isOpen = siteNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);

    // อัปเดตสถานะให้โปรแกรมอ่านหน้าจอรู้ว่าเมนูเปิดอยู่หรือไม่
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'ปิดเมนู' : 'เปิดเมนู');
  });
}

// ----- 2) คำนวณอายุอัตโนมัติจากวันเกิด -----
// วันเกิด 16 ก.พ. 2548 (พ.ศ.) = 16 Feb 2005 (ค.ศ.)
// หมายเหตุ: เดือนใน JavaScript เริ่มนับจาก 0 ดังนั้นกุมภาพันธ์ = 1
const ageElement = document.getElementById('age');

if (ageElement) {
  const birthDate = new Date(2005, 1, 16);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  // ถ้าปีนี้ยังไม่ถึงวันเกิด ให้ลบอายุออก 1 ปี
  const hasHadBirthday =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!hasHadBirthday) {
    age = age - 1;
  }

  ageElement.textContent = age;
}

// ----- 3) แสดงปีปัจจุบันที่ส่วนท้ายของเว็บ -----
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
