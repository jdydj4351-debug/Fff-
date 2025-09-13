import fetch from "node-fetch";

export async function handler(event, context) {
  const token = "8331002113:AAG0pl6huJ19xfC-psudaTzs2W0n_9Ux6zw"; // توكن البوت
  const chatId = "7796720292"; // معرف الحساب اللي قلتلي عليه

  try {
    const body = JSON.parse(event.body);
    const message = `🔔 تسجيل جديد:\n1️⃣ ${body.field1}\n2️⃣ ${body.field2}`;

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });

    const data = await response.json(); // ناخد الرد كـ JSON

    return {
      statusCode: response.status,
      body: JSON.stringify(data), // نطبع الرد اللي راجع من تليجرام
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
}