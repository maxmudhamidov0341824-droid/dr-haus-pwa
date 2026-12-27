const BOT_TOKEN = "BOTFATHER_TOKEN_SHU_YERGA";
const DIRECTOR_CHAT_ID = "DIREKTOR_CHAT_ID_SHU_YERGA";
const NURSE_CHAT_IDS = []; // Masalan: ["123456789", "987654321"]

function sendTg(chatId, text) {
  if (!chatId) return;
  UrlFetchApp.fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({
      chat_id: String(chatId),
      text: text,
      parse_mode: "Markdown"
    })
  });
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  const eventType = data.event || "new_order";
  const amountText = `${Number(data.amount || 0).toLocaleString()} so'm`;

  if (eventType === "new_order") {
    const text =
      `🩺 *DR.HAUS yangi buyurtma*\n` +
      `Bemor: ${data.patientName || "-"}\n` +
      `Tel: ${data.phone || "-"}\n` +
      `Manzil: ${data.address || "-"}\n` +
      `Xizmat: ${data.issue || "-"}\n` +
      `Summa: ${amountText}\n` +
      `To'lov: ${data.paymentMethod || "Naqd"}`;
    sendTg(DIRECTOR_CHAT_ID, text);
    NURSE_CHAT_IDS.forEach((id) => sendTg(id, text + `\n\n👉 Hamshira kabinetiga kirib *Qabul qilish* tugmasini bosing.`));
    sendTg(
      data.patientChatId,
      `✅ *Buyurtmangiz qabul qilindi*\n` +
      `Xizmat: ${data.issue || "-"}\n` +
      `Manzil: ${data.address || "-"}\n` +
      `Taxminiy summa: ${amountText}\n` +
      `Tez orada hamshira biriktiriladi.`
    );
  }

  if (eventType === "assigned") {
    sendTg(
      data.nurseChatId,
      `📌 *Buyurtma sizga biriktirildi*\n` +
      `Bemor: ${data.patientName || "-"}\n` +
      `Tel: ${data.phone || "-"}\n` +
      `Manzil: ${data.address || "-"}\n` +
      `Allergiya: ${data.allergy || "yo'q"}\n` +
      `Xizmat: ${data.issue || "-"}\n` +
      `Ulushingiz (70%): ${Number(data.nurseShare || 0).toLocaleString()} so'm`
    );
    sendTg(
      data.patientChatId,
      `👩‍⚕️ *Hamshira biriktirildi*\n` +
      `Hamshira: ${data.assignedNurseName || "-"}\n` +
      `Manzil: ${data.address || "-"}\n` +
      `To'lov: ${data.paymentMethod || "Naqd"}`
    );
    sendTg(
      DIRECTOR_CHAT_ID,
      `✅ *Hamshira buyurtmani qabul qildi*\n` +
      `Bemor: ${data.patientName || "-"}\n` +
      `Hamshira: ${data.assignedNurseName || "-"}\n` +
      `Summa: ${amountText}`
    );
  }

  if (eventType === "completed") {
    sendTg(
      data.patientChatId,
      `🎉 *Xizmat yakunlandi*\n` +
      `DR.HAUS xizmatidan foydalanganingiz uchun rahmat!`
    );
    sendTg(
      DIRECTOR_CHAT_ID,
      `✔️ *Buyurtma bajarildi (30% balansga tushdi)*\n` +
      `Bemor: ${data.patientName || "-"}\n` +
      `Hamshira: ${data.assignedNurseName || "-"}\n` +
      `Summa: ${amountText}`
    );
  }

  return ContentService.createTextOutput("OK");
}
