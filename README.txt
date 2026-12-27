DR.HAUS v6 — Yakuniy PWA + Telegram + Hamyon/30% kafolat paketi

Yangiliklar (v6):
- Buyurtma "new" holatida barcha tasdiqlangan hamshiralarga chiqadi.
- Qaysi hamshira birinchi "Qabul qilish" tugmasini bossa, Firestore runTransaction
  orqali buyurtma unga yoziladi va qolgan hamshiralardan avtomatik yo'qoladi.
- Qabul qilish sharti: bank karta ulangan bo'lishi (cardLinked: true) va
  hamyon balansida kamida 30% ulush bo'lishi kerak.
- Qabul qilinganda 30% ushlab turiladi (holdStatus: "held").
- "Bajarildi" bosilganda 30% avtomatik ilova balansiga (app_finance/clinic_balance)
  o'tadi (holdStatus: "settled") va Direktor panelida real vaqtda ko'rinadi.
- Direktor panelida har bir hamshiraning kartasi va balansini qo'lda to'ldirish (Balans +) mavjud.
