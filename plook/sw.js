// ปลูกเงินย้ายไปลิงก์หลักแล้ว: ตัวนี้ถอนตัวเองออก
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate(c.url)))));
