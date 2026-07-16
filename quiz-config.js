const QUIZ_CONFIG = {
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxd_UGE1ZY_1dcB3B7l0Vy8azxhuuFoc_kftJ7QZ1Nc4XIaXGKF9RPs8WxhZ0K5VyVN/exec' // ใส่ลิงก์เว็บแอปของคุณตรงนี้
};

// ฟังก์ชันจัดรูปแบบห้องเรียน
function globalFormatRoom(val) {
    let nums = val.trim().match(/\d+/g);
    if (nums && nums.length >= 2) return `ม.${nums[0]}/${nums[1]}`;
    return val.trim();
}

// ฟังก์ชันส่งคะแนนส่วนกลาง พร้อมระบบ Retry 3 ครั้งกันเน็ตหลุด
async function globalSendScore(payload) {
    for (let i = 0; i < 3; i++) {
        try {
            await fetch(QUIZ_CONFIG.SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: JSON.stringify(payload)
            });
            return true; // ส่งสำเร็จ
        } catch (e) {
            if (i === 2) return false; // ลองครบ 3 ครั้งแล้วยังล้มเหลว
            await new Promise(res => setTimeout(res, 1000)); // รอ 1 วินาทีก่อนลองใหม่
        }
    }
}
