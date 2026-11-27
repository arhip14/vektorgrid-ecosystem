import * as nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "127.0.0.1",
  port: Number(process.env.SMTP_PORT || 1025),
  secure: false,
});

export async function sendMailSafe(options: { to: string; subject: string; html: string }) {
  try {
    await transporter.sendMail({
      from: '"VektorGrid Systems" <no-reply@vektorgrid.local>',
      to: options.to,
      subject: options.subject,
      html: options.html,
    });
  } catch (err) {
    console.warn("[MailService] Email skipped:", err instanceof Error ? err.message : err);
  }
}
