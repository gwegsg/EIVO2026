const crypto = require('crypto');
const { pool } = require('./db');

const SESSION_COOKIE = 'eivo_session';
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(';').forEach((part) => {
    const [key, ...rest] = part.trim().split('=');
    if (key) out[key] = decodeURIComponent(rest.join('='));
  });
  return out;
}

function hashToken(token) {
  return crypto
    .createHmac('sha256', process.env.SESSION_SECRET)
    .update(token)
    .digest('hex');
}

function getTokenFromRequest(req) {
  const cookies = parseCookies(req.headers.cookie);
  return cookies[SESSION_COOKIE] || null;
}

async function createSession(staffUser, meta = {}) {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_MS);

  await pool.query(
    `INSERT INTO staff_sessions (staff_id, token_hash, expires_at, ip_address, user_agent)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      staffUser.id,
      tokenHash,
      expiresAt,
      meta.ip || null,
      meta.userAgent ? String(meta.userAgent).slice(0, 500) : null,
    ]
  );

  return { token, expiresAt };
}

async function getSession(token) {
  if (!token) return null;

  const tokenHash = hashToken(token);
  const result = await pool.query(
    `SELECT s.staff_id, s.expires_at, u.login, u.display_name, u.role, u.is_active
     FROM staff_sessions s
     JOIN staff_users u ON u.id = s.staff_id
     WHERE s.token_hash = $1`,
    [tokenHash]
  );

  if (!result.rows.length) return null;

  const row = result.rows[0];
  if (!row.is_active) {
    await destroySession(token);
    return null;
  }

  if (new Date(row.expires_at).getTime() < Date.now()) {
    await pool.query('DELETE FROM staff_sessions WHERE token_hash = $1', [tokenHash]);
    return null;
  }

  return {
    staffId: row.staff_id,
    login: row.login,
    displayName: row.display_name,
    role: row.role,
  };
}

async function destroySession(token) {
  if (!token) return;
  const tokenHash = hashToken(token);
  await pool.query('DELETE FROM staff_sessions WHERE token_hash = $1', [tokenHash]);
}

async function destroyAllSessionsForStaff(staffId) {
  await pool.query('DELETE FROM staff_sessions WHERE staff_id = $1', [staffId]);
}

async function cleanupExpiredSessions() {
  await pool.query('DELETE FROM staff_sessions WHERE expires_at < NOW()');
}

function isCookieSecure() {
  return process.env.COOKIE_SECURE === 'true' || process.env.NODE_ENV === 'production';
}

function setSessionCookie(res, token) {
  const maxAge = Math.floor(SESSION_MS / 1000);
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    'HttpOnly',
    'Path=/',
    `Max-Age=${maxAge}`,
    'SameSite=Strict',
  ];
  if (isCookieSecure()) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res) {
  const parts = [
    `${SESSION_COOKIE}=`,
    'HttpOnly',
    'Path=/',
    'Max-Age=0',
    'SameSite=Strict',
  ];
  if (isCookieSecure()) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function requireStaff(req, res, next) {
  const token = getTokenFromRequest(req);
  getSession(token)
    .then((session) => {
      if (!session) {
        return res.status(401).json({ ok: false, error: 'Требуется вход в личный кабинет' });
      }
      req.sessionToken = token;
      req.staff = session;
      next();
    })
    .catch((err) => {
      console.error('requireStaff:', err);
      res.status(500).json({ ok: false, error: 'Ошибка проверки сессии' });
    });
}

function requireAdmin(req, res, next) {
  if (req.staff?.role !== 'admin') {
    return res.status(403).json({ ok: false, error: 'Доступ только для администратора' });
  }
  next();
}

module.exports = {
  SESSION_COOKIE,
  getTokenFromRequest,
  createSession,
  getSession,
  destroySession,
  destroyAllSessionsForStaff,
  cleanupExpiredSessions,
  requireStaff,
  requireAdmin,
  setSessionCookie,
  clearSessionCookie,
};
