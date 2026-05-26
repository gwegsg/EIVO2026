const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return String(foredwarded).split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function applySecurity(app) {
  app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : false);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com'],
          imgSrc: ["'self'", 'data:'],
          connectSrc: ["'self'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginResourcePolicy: { policy: 'same-site' },
    })
  );

  app.use('/api/cabinet/login', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: Number(process.env.LOGIN_RATE_MAX || 20),
    standardHeaders: true,
    legacyHeaders: false,
    message: { ok: false, error: 'Слишком много запросов. Подождите и попробуйте снова.' },
  }));

  app.use('/api/cabinet', rateLimit({
    windowMs: 60 * 1000,
    max: Number(process.env.CABINET_RATE_MAX || 120),
    standardHeaders: true,
    legacyHeaders: false,
  }));
}

function validateSecurityConfig() {
  const secret = process.env.SESSION_SECRET || '';
  if (secret.length < 32) {
    console.error(
      'Ошибка: задайте SESSION_SECRET в .env (минимум 32 символа).\n' +
        'Сгенерировать: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"'
    );
    return false;
  }
  return true;
}

module.exports = {
  applySecurity,
  validateSecurityConfig,
  getClientIp,
};
