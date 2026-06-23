// 1. ฟังก์ชันกดปุ่ม "Continue watching" อัตโนมัติ ถ้ามันเด้งขึ้นมา
setInterval(function() {
    // หาปุ่มที่เขียนว่า 'Yes' หรือปุ่มยืนยันใน Popup ของ YouTube
    // คลาสของปุ่มอาจเปลี่ยนไปตามเวอร์ชั่น YouTube แต่วิธีนี้ดักได้ส่วนใหญ่
    const buttons = document.querySelectorAll('button');
    for (const btn of buttons) {
        if (btn.innerText.includes('Continue watching') || btn.innerText.includes('Video paused')) {
            btn.click();
            console.log('Auto-clicked "Continue watching"');
        }
    }
    
    // ดักจับ Popup แบบใหม่ (Dialog)
    const popup = document.querySelector('yt-confirm-dialog-renderer');
    if (popup && popup.style.display !== 'none') {
        const confirmBtn = popup.querySelector('#confirm-button');
        if (confirmBtn) confirmBtn.click();
    }
}, 5000); // เช็คทุกๆ 5 วินาที

// 2. หลอก YouTube ว่าเรา Active อยู่ (ส่งสัญญาณ Fake Keypress เบาๆ)
setInterval(function() {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift' }));
    document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Shift' }));
    console.log('Simulated activity to keep YouTube awake');
}, 290000); // ทำทุกๆ 4 นาที 50 วินาที (ก่อนครบ 5 นาทีที่ YouTube มักจะเช็ค)

// 3. ขอ Wake Lock (บอก Browser ห้ามหลับ)
let wakeLock = null;
async function requestWakeLock() {
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    console.log('Wake Lock is active');
  } catch (err) {
    console.log(`${err.name}, ${err.message}`);
  }
}
// เรียกใช้ทันทีเมื่อเปิดหน้าเว็บ
requestWakeLock();

// ถ้าหลุด (เช่น พับหน้าจอ) ให้ขอใหม่
document.addEventListener('visibilitychange', async () => {
  if (wakeLock !== null && document.visibilityState === 'visible') {
    requestWakeLock();
  }
});