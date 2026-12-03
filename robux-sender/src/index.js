// ตรวจรุ่น Node ก่อนโหลดโมดูลอื่น เพราะ node:sqlite มีใน Node 22.13 ขึ้นไปเท่านั้น
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 13)) {
  console.error(`ต้องใช้ Node.js 22.13 ขึ้นไป (ตอนนี้คือ ${process.versions.node})\nลองรัน: npx -y node@22 src/index.js`);
  process.exit(1);
}

const { loadConfig } = await import('./config.js');
const { openDb } = await import('./db.js');
const { OrderService } = await import('./orders.js');
const { RobloxClient } = await import('./roblox.js');
const { createApp } = await import('./server.js');

let config;
try {
  config = loadConfig();
} catch (err) {
  console.error(`ตั้งค่าไม่ถูกต้อง: ${err.message}\nดูตัวอย่างที่ .env.example`);
  process.exit(1);
}

const roblox = new RobloxClient(config);
const orders = new OrderService({ db: openDb(config.dbPath), roblox, config });

try {
  const me = await roblox.getSelf();
  console.log(`เข้าสู่ระบบ Roblox เป็น ${me.name} (${me.id})`);
} catch (err) {
  console.error(`คำเตือน: ตรวจสอบ cookie ไม่สำเร็จ — ${err.message}`);
}

createApp({ orders, roblox, config }).listen(config.port, config.host, () => {
  console.log(`เว็บแอดมิน: http://${config.host}:${config.port}`);
  orders.start();
});
