const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

// Configure your UPI ID and price here
const UPI_ID = process.env.UPI_ID || "YOUR_UPI_ID@upi";

const client = new Client({
  authStrategy: new LocalAuth(),
});

client.on("qr", (qr) => {
  console.log("Scan this QR code with your WhatsApp Business app:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("WhatsApp Sales Bot is live and ready for Meta Ads leads!");
});

client.on("message", async (msg) => {
  if (msg.fromMe || msg.from.endsWith("@g.us")) return;

  const text = (msg.body || "").trim().toLowerCase();

  // Trigger auto-reply for new ad leads or price/token inquiries
  if (
    text.includes("ai") ||
    text.includes("token") ||
    text.includes("vpn") ||
    text.includes("199") ||
    text.includes("349") ||
    text.includes("price") ||
    text.includes("नमस्ते") ||
    text === "hi" ||
    text === "hello"
  ) {
    const reply = [
      "नमस्ते! 🙏 *AI Tokens + Proton VPN* बंडल में आपकी रुचि के लिए धन्यवाद।",
      "",
      "📦 *हमारे ऑफर्स:*",
      "• *1 Billion Tokens + Proton VPN:* ₹199",
      "• *3 Billion Tokens + Proton VPN:* ₹349 (Best Value)",
      "",
      "ऑर्डर पूरा करने के लिए कृपया ये 2 चीज़ें भेजें:",
      "1️⃣ आपका *Email ID*",
      "2️⃣ चुने हुए प्लान के *UPI पेमेंट* का स्क्रीनशॉट",
      "",
      `💳 *UPI ID:* \`${UPI_ID}\``,
      "",
      "पेमेंट मिलते ही 5–10 मिनट में आपका बंडल एक्टिवेट हो जाएगा! ✅",
    ].join("\n");

    await msg.reply(reply);
    console.log(`[Lead Reply Sent] To: ${msg.from}`);
  }
});

client.initialize();
