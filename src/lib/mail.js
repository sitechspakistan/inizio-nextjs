import nodemailer from "nodemailer";

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const isEmail = (s) => /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(s);

/** Sends one email with the site's SMTP account. */
export function sendMail(message) {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  return transporter.sendMail({ from: `"Inizio Solutions" <${process.env.EMAIL_USER}>`, ...message });
}
