import nodemailer from "nodemailer";

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { name, email, message } = JSON.parse(event.body || "{}");
    if (!name || !email || !message) {
      return { statusCode: 400, body: JSON.stringify({ error: "Missing fields" }) };
    }

    // Basic spam guard: reject if contains many links or is too long
    const linkCount = (message.match(/https?:\/\//g) || []).length;
    if (linkCount > 5 || message.length > 5000) {
      return { statusCode: 400, body: JSON.stringify({ error: "Spam suspected" }) };
    }

    // SMTP transport (use your provider settings)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true", // true for 465
      auth: {
        user: process.env.MAIL_AUTH_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"${name}" <${process.env.FROM_EMAIL}>`, // envelope sender from your domain
      replyTo: email,                                 // so you can reply to the user
      to: process.env.TO_EMAIL,                       // your inbox
      subject: `Portfolio Contact: ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });

    return { statusCode: 200, body: JSON.stringify({ ok: true, id: info.messageId }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: "Server error" }) };
  }
}