const express = require('express');
const { pool } = require('./db');
const {
  createSession,
  destroySession,
  destroyAllSessionsForStaff,
  getTokenFromRequest,
  getSession,
  requireStaff,
  requireAdmin,
  setSessionCookie,
  clearSessionCookie,
} = require('./auth');
const { getClientIp } = require('./security');
const { isLocked, getLockMessage, recordFailure, recordSuccess } = require('./loginGuard');
const {
  verifyLogin,
  createStaffUser,
  listStaffUsers,
  markSubmissionsSeen,
  countNewSubmissions,
} = require('./staff');

const router = express.Router();

const STATUS_PENDING = 'pending';
const STATUS_COMPLETED = 'completed';

function mapSubmission(row) {
  return {
    id: row.id,
    name: row.name,
    company: row.company,
    phone: row.phone,
    email: row.email,
    service: row.service,
    message: row.message,
    status: row.status,
    staffComment: row.staff_comment,
    updatedByName: row.updated_by_name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

router.get('/session', async (req, res) => {
  try {
    const session = await getSession(getTokenFromRequest(req));
    if (!session) {
      return res.json({ ok: true, authenticated: false });
    }
    res.json({
      ok: true,
      authenticated: true,
      user: {
        id: session.staffId,
        login: session.login,
        displayName: session.displayName,
        role: session.role,
      },
    });
  } catch (err) {
    console.error('GET /api/cabinet/session:', err);
    res.status(500).json({ ok: false, authenticated: false });
  }
});

router.post('/login', async (req, res) => {
  const login = (req.body?.login || '').trim();
  const password = req.body?.password || '';
  const ip = getClientIp(req);

  try {
    if (!login || !password) {
      return res.status(400).json({ ok: false, error: 'Введите логин и пароль' });
    }

    if (isLocked(ip, login)) {
      return res.status(429).json({
        ok: false,
        error: getLockMessage(ip, login),
      });
    }

    const user = await verifyLogin(login, password);
    if (!user) {
      recordFailure(ip, login);
      return res.status(401).json({
        ok: false,
        error: 'Неверный логин или пароль',
      });
    }

    recordSuccess(ip, login);
    await destroyAllSessionsForStaff(user.id);

    const { token } = await createSession(user, {
      ip,
      userAgent: req.headers['user-agent'],
    });
    setSessionCookie(res, token);

    res.json({
      ok: true,
      user: {
        id: user.id,
        login: user.login,
        displayName: user.display_name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('POST /api/cabinet/login:', err);
    res.status(500).json({ ok: false, error: 'Ошибка входа' });
  }
});

router.post('/logout', async (req, res) => {
  try {
    await destroySession(getTokenFromRequest(req));
    clearSessionCookie(res);
    res.json({ ok: true });
  } catch (err) {
    console.error('POST /api/cabinet/logout:', err);
    res.status(500).json({ ok: false, error: 'Ошибка выхода' });
  }
});

router.get('/notifications', requireStaff, async (req, res) => {
  try {
    const data = await countNewSubmissions(req.staff.staffId);
    res.json({ ok: true, ...data });
  } catch (err) {
    console.error('GET /api/cabinet/notifications:', err);
    res.status(500).json({ ok: false, error: 'Не удалось проверить уведомления' });
  }
});

router.post('/notifications/seen', requireStaff, async (req, res) => {
  try {
    const upToId = req.body?.upToId;
    const lastId = await markSubmissionsSeen(req.staff.staffId, upToId);
    res.json({ ok: true, lastSubmissionId: lastId });
  } catch (err) {
    console.error('POST /api/cabinet/notifications/seen:', err);
    res.status(500).json({ ok: false, error: 'Не удалось обновить статус' });
  }
});

router.get('/staff', requireStaff, requireAdmin, async (_req, res) => {
  try {
    const users = await listStaffUsers();
    res.json({ ok: true, users });
  } catch (err) {
    console.error('GET /api/cabinet/staff:', err);
    res.status(500).json({ ok: false, error: 'Не удалось загрузить сотрудников' });
  }
});

router.post('/staff', requireStaff, requireAdmin, async (req, res) => {
  try {
    const { login, password, displayName, role } = req.body || {};
    const user = await createStaffUser({ login, password, displayName, role });
    res.status(201).json({ ok: true, user });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ ok: false, error: 'Такой логин уже занят' });
    }
    console.error('POST /api/cabinet/staff:', err);
    res.status(400).json({ ok: false, error: err.message || 'Не удалось создать сотрудника' });
  }
});

router.get('/submissions', requireStaff, async (req, res) => {
  try {
    const status = (req.query.status || 'all').trim();
    let query = `
      SELECT id, name, company, phone, email, service, message,
             status, staff_comment, updated_by_name, created_at, updated_at
      FROM contact_submissions
    `;
    const params = [];

    if (status === STATUS_PENDING || status === STATUS_COMPLETED) {
      query += ' WHERE status = $1';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ ok: true, items: result.rows.map(mapSubmission) });
  } catch (err) {
    console.error('GET /api/cabinet/submissions:', err);
    res.status(500).json({ ok: false, error: 'Не удалось загрузить заявки' });
  }
});

router.get('/submissions/:id', requireStaff, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ ok: false, error: 'Некорректный id' });
    }

    const result = await pool.query(
      `SELECT id, name, company, phone, email, service, message,
              status, staff_comment, updated_by_name, created_at, updated_at
       FROM contact_submissions WHERE id = $1`,
      [id]
    );

    if (!result.rows.length) {
      return res.status(404).json({ ok: false, error: 'Заявка не найдена' });
    }

    res.json({ ok: true, item: mapSubmission(result.rows[0]) });
  } catch (err) {
    console.error('GET /api/cabinet/submissions/:id:', err);
    res.status(500).json({ ok: false, error: 'Не удалось загрузить заявку' });
  }
});

router.patch('/submissions/:id', requireStaff, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ ok: false, error: 'Некорректный id' });
    }

    const body = req.body || {};
    const updates = [];
    const params = [];
    let n = 1;

    if (body.status !== undefined) {
      if (body.status !== STATUS_PENDING && body.status !== STATUS_COMPLETED) {
        return res.status(400).json({ ok: false, error: 'Недопустимый статус' });
      }
      updates.push(`status = $${n++}`);
      params.push(body.status);
    }

    if (body.staffComment !== undefined) {
      const comment = typeof body.staffComment === 'string' ? body.staffComment.trim() : '';
      if (comment.length > 5000) {
        return res.status(400).json({ ok: false, error: 'Комментарий слишком длинный' });
      }
      updates.push(`staff_comment = $${n++}`);
      params.push(comment || null);
    }

    if (!updates.length) {
      return res.status(400).json({ ok: false, error: 'Нет данных для обновления' });
    }

    updates.push(`updated_at = NOW()`);
    updates.push(`updated_by_staff_id = $${n++}`);
    params.push(req.staff.staffId);
    updates.push(`updated_by_name = $${n++}`);
    params.push(req.staff.displayName);
    params.push(id);

    const result = await pool.query(
      `UPDATE contact_submissions SET ${updates.join(', ')}
       WHERE id = $${n}
       RETURNING id, name, company, phone, email, service, message,
                 status, staff_comment, updated_by_name, created_at, updated_at`,
      params
    );

    if (!result.rows.length) {
      return res.status(404).json({ ok: false, error: 'Заявка не найдена' });
    }

    await markSubmissionsSeen(req.staff.staffId, id);

    res.json({ ok: true, item: mapSubmission(result.rows[0]) });
  } catch (err) {
    console.error('PATCH /api/cabinet/submissions/:id:', err);
    res.status(500).json({ ok: false, error: 'Не удалось сохранить изменения' });
  }
});

module.exports = router;
