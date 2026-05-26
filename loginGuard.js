const LOCK_AFTER = Number(process.env.LOGIN_MAX_ATTEMPTS || 5);
const WINDOW_MS = Number(process.env.LOGIN_WINDOW_MS || 15 * 60 * 1000);
const LOCK_MS = Number(process.env.LOGIN_LOCK_MS || 30 * 60 * 1000);

const attempts = new Map();

function keyFor(ip, login) {
  return `${ip || 'unknown'}:${String(login || '').trim().toLowerCase()}`;
}

function isLocked(ip, login) {
  const entry = attempts.get(keyFor(ip, login));
  if (!entry) return false;
  if (entry.lockedUntil && Date.now() < entry.lockedUntil) return true;
  if (entry.lockedUntil && Date.now() >= entry.lockedUntil) {
    attempts.delete(keyFor(ip, login));
    return false;
  }
  return false;
}

function getLockMessage(ip, login) {
  const entry = attempts.get(keyFor(ip, login));
  if (!entry?.lockedUntil) return null;
  const minutes = Math.ceil((entry.lockedUntil - Date.now()) / 60000);
  return `Слишком много попыток входа. Повторите через ${minutes} мин.`;
}

function recordFailure(ip, login) {
  const key = keyFor(ip, login);
  const now = Date.now();
  let entry = attempts.get(key);

  if (!entry || now - entry.firstAt > WINDOW_MS) {
    entry = { count: 0, firstAt: now, lockedUntil: null };
  }

  entry.count += 1;
  if (entry.count >= LOCK_AFTER) {
    entry.lockedUntil = now + LOCK_MS;
  }
  attempts.set(key, entry);
}

function recordSuccess(ip, login) {
  attempts.delete(keyFor(ip, login));
}

module.exports = {
  isLocked,
  getLockMessage,
  recordFailure,
  recordSuccess,
};
