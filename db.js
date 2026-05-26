const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      company VARCHAR(255),
      phone VARCHAR(50) NOT NULL,
      email VARCHAR(255) NOT NULL,
      service VARCHAR(100),
      message TEXT,
      privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
      status VARCHAR(20) NOT NULL DEFAULT 'pending',
      staff_comment TEXT,
      updated_by_staff_id INT,
      updated_by_name VARCHAR(255),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'pending'`);
  await pool.query(`ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS staff_comment TEXT`);
  await pool.query(`ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`);
  await pool.query(`ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS updated_by_staff_id INT`);
  await pool.query(`ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS updated_by_name VARCHAR(255)`);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS staff_users (
      id SERIAL PRIMARY KEY,
      login VARCHAR(64) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      display_name VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'staff',
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS staff_last_seen (
      staff_id INT PRIMARY KEY REFERENCES staff_users(id) ON DELETE CASCADE,
      last_submission_id INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
      ON contact_submissions (created_at DESC)
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_contact_submissions_status
      ON contact_submissions (status)
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS staff_sessions (
      id SERIAL PRIMARY KEY,
      staff_id INT NOT NULL REFERENCES staff_users(id) ON DELETE CASCADE,
      token_hash VARCHAR(64) NOT NULL UNIQUE,
      expires_at TIMESTAMPTZ NOT NULL,
      ip_address VARCHAR(45),
      user_agent VARCHAR(500),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_staff_sessions_expires
      ON staff_sessions (expires_at)
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_staff_sessions_staff
      ON staff_sessions (staff_id)
  `);
}

module.exports = { pool, initDb };
