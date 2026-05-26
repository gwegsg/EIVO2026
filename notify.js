const { pool } = require('./db');

let transporter = null;

function getTransporter() {
  if (transporter !== null) return transporter;
  if (!process.env.SMTP_HOST) {
    transporter = false;
    return false;
  }

  try {
    const nodemailer = require('nodemailer');
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || '' }
        : undefined,
    });
  } catch (err) {
    console.warn('Email: nodemailer не установлен или ошибка SMTP:', err.message);
    transporter = false;
  }
  return transporter;
}

function getNotifyEmails() {
  const raw = process.env.NOTIFY_EMAILS || '';
  return raw
    .split(',')
    .map((e) => e.trim())
    .filter((e) => e.includes('@'));
}

async function notifyNewSubmission(submission) {
  const emails = getNotifyEmails();
  const transport = getTransporter();
  if (!transport || !emails.length) return;

  const { id, name, phone, email, company, service, message, created_at } = submission;
  const subject = `EIVO: новая заявка #${id} — ${name}`;
  const text = [
    `Новая заявка на сайте EIVO (#${id})`,
    '',
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Email: ${email}`,
    company ? `Компания: ${company}` : null,
    service ? `Услуга: ${service}` : null,
    message ? `Сообщение:\n${message}` : null,
    '',
    `Время: ${new Date(created_at).toLocaleString('ru-RU')}`,
    '',
    'Откройте личный кабинет для обработки заявки.',
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@eivo.ru',
      to: emails.join(', '),
      subject,
      text,
    });
  } catch (err) {
    console.error('Email: не удалось отправить уведомление:', err.message);
  }
}

module.exports = { notifyNewSubmission, getNotifyEmails };
