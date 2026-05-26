require('dotenv').config();
const path = require('path');
const express = require('express');
const { pool, initDb } = require('./db');
const cabinetRouter = require('./cabinet');
const { seedStaffUsers } = require('./staff');
const { notifyNewSubmission } = require('./notify');
const { applySecurity, validateSecurityConfig } = require('./security');
const { cleanupExpiredSessions } = require('./auth');

const app = express();
const PORT = process.env.PORT || 3000;
const rootDir = path.join(__dirname, '..');

applySecurity(app);

app.use(express.json({ limit: '64kb' }));
app.use('/api/cabinet', cabinetRouter);

const cabinetDir = path.join(rootDir, 'cabinet');
const presentationDir = path.join(rootDir, 'presentation');
app.get(['/cabinet', '/cabinet/'], (_req, res) => {
  res.sendFile(path.join(cabinetDir, 'index.html'));
});
app.use('/cabinet', express.static(cabinetDir, { redirect: false }));
app.get(['/presentation', '/presentation/'], (_req, res) => {
  res.sendFile(path.join(presentationDir, 'index.html'));
});
app.use('/presentation', express.static(presentationDir, { redirect: false }));

app.use(express.static(rootDir));

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.post('/api/contact', async (req, res) => {
  try {
    const body = req.body || {};
    const name = (body.name || '').trim();
    const company = (body.company || '').trim() || null;
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const service = (body.service || '').trim() || null;
    const message = (body.message || '').trim() || null;
    const privacyAccepted = body.privacy === true || body.privacy === 'on' || body.privacy === '1';

    if (name.length < 2) {
      return res.status(400).json({ ok: false, error: 'Укажите имя (минимум 2 символа)' });
    }
    if (!isNonEmptyString(phone)) {
      return res.status(400).json({ ok: false, error: 'Укажите телефон' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ ok: false, error: 'Укажите корректный email' });
    }
    if (!privacyAccepted) {
      return res.status(400).json({ ok: false, error: 'Нужно согласие с политикой конфиденциальности' });
    }

    const result = await pool.query(
      `INSERT INTO contact_submissions
        (name, company, phone, email, service, message, privacy_accepted, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending')
       RETURNING id, name, company, phone, email, service, message, created_at`,
      [name, company, phone, email, service, message, privacyAccepted]
    );

    const row = result.rows[0];
    notifyNewSubmission(row).catch(() => {});

    res.status(201).json({
      ok: true,
      id: row.id,
      createdAt: row.created_at,
    });
  } catch (err) {
    console.error('POST /api/contact:', err);
    res.status(500).json({ ok: false, error: 'Не удалось сохранить заявку. Попробуйте позже.' });
  }
});

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch {
    res.status(503).json({ ok: false, database: 'disconnected' });
  }
});

async function start() {
  if (!process.env.DATABASE_URL) {
    console.error('Ошибка: создайте файл .env с DATABASE_URL (см. .env.example)');
    process.exit(1);
  }
  if (!validateSecurityConfig()) {
    process.exit(1);
  }

  await initDb();
  await cleanupExpiredSessions();
  await seedStaffUsers();
  app.listen(PORT, () => {
    console.log(`EIVO:     http://localhost:${PORT}`);
    console.log(`Кабинет:  http://localhost:${PORT}/cabinet/`);
    console.log(`API:      POST http://localhost:${PORT}/api/contact`);
  });
}

start().catch((err) => {
  console.error('Не удалось запустить сервер:', err.message);
  process.exit(1);
});
