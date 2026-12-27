DR.HAUS — Yakuniy PWA + Telegram + Firestore paketi

Tarkibi:
- index.html         : Direktor paneli (KPI, tasdiqlash/rad etish, QR kod, Telegram xabar)
- operator.html      : Operator paneli (buyurtmalarni taqsimlash, moliya/tasdiq yopiq)
- hamshira.html      : Hamshira kabineti (rol himoyasi, telegramChatId saqlash, bajarildi)
- buyurtma.html      : Bemor buyurtma oynasi (xizmatlar, narx, Telegram Mini App)
- sw.js              : Service Worker (drhaus-pwa-v5)
- manifest.json      : PWA manifest
- icon.svg           : Ilova ikonkasi
- firestore.rules    : 4 ta rol uchun yopiq Firestore xavfsizlik qoidalari
- telegram_webhook.gs: Google Apps Script webhook (direktor, hamshira, bemor)

Ishga tushirish:
1. index.html, operator.html, hamshira.html, buyurtma.html ichidagi APPS_SCRIPT_WEB_APP_URL ni o'zingizning Apps Script /exec havolasiga almashtiring.
2. GitHub Pages repozitoriyga barcha PWA fayllarni yuklang va brauzerda Ctrl + Shift + R bosing.
3. Firebase Console -> Firestore -> Rules ga firestore.rules ni joylab Publish qiling.
4. users/61Uc99Xt4jYgPch73rBKmjoLWmU2 da role="direktor", active=true, approvalStatus="approved" ekanini tekshiring.
5. telegram_webhook.gs ni Google Apps Script'ga joylab, BOT_TOKEN va DIRECTOR_CHAT_ID ni kiriting va Deploy (Web app) qiling.
