const BOT_TOKEN = "BOTFATHER_TOKEN_SHU_YERGA";
const DIRECTOR_CHAT_ID = "DIREKTOR_CHAT_ID_SHU_YERGA";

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
    sendTg(
      DIRECTOR_CHAT_ID,
      `🩺 *DR.HAUS yangi buyurtma*\n` +
      `Bemor: ${data.patientName || "-"}\n` +
      `Tel: ${data.phone || "-"}\n` +
      `Manzil: ${data.address || "-"}\n` +
      `Xizmat: ${data.issue || "-"}\n` +
      `Summa: ${amountText}\n` +
      `To'lov: ${data.paymentMethod || "Naqd"}`
    );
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
      `📌 *Sizga yangi buyurtma biriktirildi*\n` +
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
  }

  if (eventType === "completed") {
    sendTg(
      data.patientChatId,
      `🎉 *Xizmat yakunlandi*\n` +
      `DR.HAUS xizmatidan foydalanganingiz uchun rahmat!`
    );
    sendTg(
      DIRECTOR_CHAT_ID,
      `✔️ *Buyurtma bajarildi*\n` +
      `Bemor: ${data.patientName || "-"}\n` +
      `Hamshira: ${data.assignedNurseName || "-"}\n` +
      `Summa: ${amountText}`
    );
  }

  return ContentService.createTextOutput("OK");
}
