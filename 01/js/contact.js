// ==========================================================
// contact.js : ตรวจสอบข้อมูลในฟอร์มติดต่อก่อนส่ง
// ==========================================================

const contactForm = document.getElementById('contactForm');

// รูปแบบอีเมลพื้นฐาน: ข้อความ@ข้อความ.ข้อความ และห้ามมีช่องว่าง
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener('submit', function (event) {
  // หยุดการส่งฟอร์มตามปกติ (ไม่ให้หน้ารีเฟรช) เพื่อให้ JavaScript ตรวจก่อน
  event.preventDefault();

  // ----- 1) ดึงช่องกรอกทั้งหมด -----
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');

  // ----- 2) ล้างสถานะ error เดิมออกก่อน -----
  const allInputs = [nameInput, emailInput, subjectInput, messageInput];
  allInputs.forEach(function (input) {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
  });

  // ----- 3) ตรวจช่องที่ยังไม่ได้กรอก -----
  // .trim() ตัดช่องว่างหัว-ท้าย กันกรณีพิมพ์แค่ spacebar
  const requiredFields = [
    { input: nameInput, label: 'ชื่อ' },
    { input: emailInput, label: 'อีเมล' },
    { input: subjectInput, label: 'หัวข้อ' },
    { input: messageInput, label: 'ข้อความ' }
  ];

  const missingFields = [];

  requiredFields.forEach(function (field) {
    if (field.input.value.trim() === '') {
      missingFields.push(field.label);
      markInvalid(field.input);
    }
  });

  // ถ้ามีช่องว่าง แจ้งเตือนว่าช่องไหนยังไม่ได้กรอก แล้วหยุดทำงาน
  if (missingFields.length > 0) {
    alert('กรุณากรอกข้อมูลให้ครบถ้วน\nช่องที่ยังไม่ได้กรอก: ' + missingFields.join(', '));
    focusFirstInvalid();
    return;
  }

  // ----- 4) ตรวจรูปแบบอีเมล -----
  if (!emailPattern.test(emailInput.value.trim())) {
    markInvalid(emailInput);
    alert('รูปแบบอีเมลไม่ถูกต้อง\nตัวอย่างที่ถูกต้อง: example@email.com');
    emailInput.focus();
    return;
  }

  // ----- 5) ข้อมูลถูกต้องครบถ้วน -----
  alert('ส่งข้อความเสร็จสิ้น ขอบคุณที่ติดต่อมาครับ');
  contactForm.reset(); // ล้างข้อมูลในฟอร์ม
});

// ฟังก์ชันใส่สถานะ error ให้ช่องกรอก (ขอบเป็นสีแดง)
function markInvalid(input) {
  input.classList.add('is-invalid');
  input.setAttribute('aria-invalid', 'true');
}

// ฟังก์ชันย้ายเคอร์เซอร์ไปที่ช่องแรกที่ผิด
function focusFirstInvalid() {
  const firstInvalid = contactForm.querySelector('.is-invalid');
  if (firstInvalid) {
    firstInvalid.focus();
  }
}

// เมื่อผู้ใช้เริ่มพิมพ์ในช่องที่เคยผิด ให้เอาขอบสีแดงออก
contactForm.addEventListener('input', function (event) {
  event.target.classList.remove('is-invalid');
  event.target.removeAttribute('aria-invalid');
});
