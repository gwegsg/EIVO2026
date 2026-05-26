const bcrypt = require('bcryptjs');
const { pool } = require('./db');

const SALT_ROUNDS = 12;
const MIN_PASSWORD_LENGTH = 8;
const ROLES = ['admin', 'staff'];

function mapStaff(row) {
  return {
    id: row.id,
    login: row.login,
    displayName: row.display_name,
    role: row.role,
    isActive: row.is_active,
    createdAt: row.created_at,
  };
}

async function findByLogin(login) {
  const result = await pool.query(
    `SELECT id, login, password_hash, display_name, role, is_active, created_at
     FROM staff_users WHERE login = $1 AND is_active = TRUE`,
    [login.trim().toLowerCase()]
  );
  return result.rows[0] || null;
}

async function verifyLogin(login, password) {
  const user = await findByLogin(login);
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;
  return user;
}

async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

async function createStaffUser({ login, password, displayName, role = 'staff' }) {
  const normalizedLogin = login.trim().toLowerCase();
  if (!normalizedLogin || normalizedLogin.length < 2) {
    throw new Error('Логин слишком короткий');
  }
  if (!password || password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Пароль минимум ${MIN_PASSWORD_LENGTH} символов`);
  }
  if (!ROLES.includes(role)) {
    throw new Error('Недопустимая роль');
  }

  const passwordHash = await hashPassword(password);
  const result = await pool.query(
    `INSERT INTO staff_users (login, password_hash, display_name, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, login, display_name, role, is_active, created_at`,
    [normalizedLogin, passwordHash, displayName.trim(), role]
  );

  const staff = result.rows[0];
  const maxId = await pool.query('SELECT COALESCE(MAX(id), 0) AS max_id FROM contact_submissions');
  await pool.query(
    `INSERT INTO staff_last_seen (staff_id, last_submission_id)
     VALUES ($1, $2)
     ON CONFLICT (staff_id) DO NOTHING`,
    [staff.id, maxId.rows[0].max_id]
  );

  return mapStaff(staff);
}

async function listStaffUsers() {
  const result = await pool.query(
    `SELECT id, login, display_name, role, is_active, created_at
     FROM staff_users ORDER BY created_at ASC`
  );
  return result.rows.map(mapStaff);
}

async function getLastSeenId(staffId) {
  const result = await pool.query(
    'SELECT last_submission_id FROM staff_last_seen WHERE staff_id = $1',
    [staffId]
  );
  if (!result.rows.length) return 0;
  return result.rows[0].last_submission_id;
}

async function markSubmissionsSeen(staffId, upToId) {
  const maxResult = await pool.query('SELECT COALESCE(MAX(id), 0) AS max_id FROM contact_submissions');
  const maxId = Math.max(Number(upToId) || 0, maxResult.rows[0].max_id);

  await pool.query(
    `INSERT INTO staff_last_seen (staff_id, last_submission_id, updated_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (staff_id)
     DO UPDATE SET last_submission_id = GREATEST(staff_last_seen.last_submission_id, EXCLUDED.last_submission_id),
                   updated_at = NOW()`,
    [staffId, maxId]
  );

  return maxId;
}

async function countNewSubmissions(staffId) {
  const lastId = await getLastSeenId(staffId);
  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS count FROM contact_submissions WHERE id > $1`,
    [lastId]
  );
  const latestResult = await pool.query(
    `SELECT id, name, phone, created_at
     FROM contact_submissions WHERE id > $1
     ORDER BY id DESC LIMIT 5`,
    [lastId]
  );

  return {
    newCount: countResult.rows[0].count,
    latest: latestResult.rows.map((row) => ({
      id: row.id,
      name: row.name,
      phone: row.phone,
      createdAt: row.created_at,
    })),
  };
}

function parseExtraUsers(envValue) {
  if (!envValue || !envValue.trim()) return [];
  return envValue.split(',').map((chunk) => {
    const parts = chunk.trim().split(':');
    if (parts.length < 3) return null;
    const [login, password, displayName, role = 'staff'] = parts;
    return { login, password, displayName, role };
  }).filter(Boolean);
}

async function ensureAdminFromEnv() {
  if (!process.env.STAFF_LOGIN || !process.env.STAFF_PASSWORD) return;
  const existing = await findByLogin(process.env.STAFF_LOGIN);
  if (existing) return;
  try {
    await createStaffUser({
      login: process.env.STAFF_LOGIN,
      password: process.env.STAFF_PASSWORD,
      displayName: process.env.STAFF_DISPLAY_NAME || 'Администратор EIVO',
      role: 'admin',
    });
    console.log(`Кабинет: создан администратор (${process.env.STAFF_LOGIN})`);
  } catch (err) {
    console.error('Кабинет: не удалось создать администратора:', err.message);
  }
}

async function seedStaffUsers() {
  await ensureAdminFromEnv();

  const count = await pool.query('SELECT COUNT(*)::int AS count FROM staff_users');
  if (count.rows[0].count > 0) return;

  const users = [];

  if (process.env.STAFF_LOGIN && process.env.STAFF_PASSWORD) {
    users.push({
      login: process.env.STAFF_LOGIN,
      password: process.env.STAFF_PASSWORD,
      displayName: process.env.STAFF_DISPLAY_NAME || 'Администратор EIVO',
      role: 'admin',
    });
  }

  parseExtraUsers(process.env.STAFF_EXTRA_USERS).forEach((u) => users.push(u));

  if (!users.length) {
    console.warn('Кабинет: нет сотрудников. Укажите STAFF_LOGIN и STAFF_PASSWORD в .env');
    return;
  }

  for (const user of users) {
    try {
      await createStaffUser(user);
      console.log(`Кабинет: создан сотрудник «${user.displayName}» (${user.login})`);
    } catch (err) {
      if (err.code === '23505') continue;
      console.error(`Кабинет: не удалось создать ${user.login}:`, err.message);
    }
  }
}

module.exports = {
  mapStaff,
  findByLogin,
  verifyLogin,
  createStaffUser,
  listStaffUsers,
  getLastSeenId,
  markSubmissionsSeen,
  countNewSubmissions,
  seedStaffUsers,
  ensureAdminFromEnv,
};
