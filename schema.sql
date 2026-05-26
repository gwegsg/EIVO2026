-- EIVO: база заявок из контактной формы
-- В pgAdmin: ПКМ Databases → Create → Database → имя: eivo
-- Затем подключитесь к eivo и выполните скрипт ниже:

CREATE TABLE IF NOT EXISTS contact_submissions (
  id               SERIAL PRIMARY KEY,
  name             VARCHAR(255) NOT NULL,
  company          VARCHAR(255),
  phone            VARCHAR(50)  NOT NULL,
  email            VARCHAR(255) NOT NULL,
  service          VARCHAR(100),
  message          TEXT,
  privacy_accepted BOOLEAN      NOT NULL DEFAULT FALSE,
  status           VARCHAR(20)  NOT NULL DEFAULT 'pending',
  staff_comment    TEXT,
  updated_by_staff_id INT,
  updated_by_name  VARCHAR(255),
  created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS staff_users (
  id            SERIAL PRIMARY KEY,
  login         VARCHAR(64) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  display_name  VARCHAR(255) NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'staff',
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS staff_last_seen (
  staff_id             INT PRIMARY KEY REFERENCES staff_users(id) ON DELETE CASCADE,
  last_submission_id   INT NOT NULL DEFAULT 0,
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Если таблица уже была создана раньше — добавьте новые поля:
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'pending';
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS staff_comment TEXT;
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS updated_by_staff_id INT;
ALTER TABLE contact_submissions ADD COLUMN IF NOT EXISTS updated_by_name VARCHAR(255);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
  ON contact_submissions (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status
  ON contact_submissions (status);

COMMENT ON TABLE contact_submissions IS 'Заявки с контактной формы сайта EIVO';
COMMENT ON COLUMN contact_submissions.status IS 'pending = в ожидании, completed = выполнено';
COMMENT ON COLUMN contact_submissions.staff_comment IS 'Комментарий сотрудника EIVO';
