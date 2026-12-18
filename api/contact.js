// api/contact.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  // Env bor-yo‘qligini tekshirish
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    return res.status(500).json({ ok: false, error: "Missing Telegram env vars" });
  }

  let controller;
  let t;
  try {
    let body = req.body || {};
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ ok: false, error: "Invalid JSON body" });
      }
    }
    const { name, email, phone, message } = body;

    // Minimal validatsiya
    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({ ok: false, error: "Name and Email required" });
    }

    const text =
      `🧪 Yangi so'rov (EMC Lab)\n` +
      `👤 Ism: ${name}\n` +
      `✉️ Email: ${email}\n` +
      `📱 Tel: ${phone || "-"}\n` +
   //   `🧰 Sinov: ${test || "-"}\n` +
      `💬 Xabar: ${message || "-"}`;

    // 10s timeout (ixtiyoriy)
    controller = new AbortController();
    t = setTimeout(() => controller.abort(), 10000);

    const tgResp = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text,
          disable_web_page_preview: true,
        }),
      }
    );

    if (!tgResp.ok) {
      const errText = await tgResp.text();
      return res.status(502).json({ ok: false, error: "Telegram send failed", detail: errText });
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e?.message || "Server error" });
  } finally {
    if (t) clearTimeout(t);
  }
}
