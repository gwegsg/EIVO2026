# База данных заявок (PostgreSQL + pgAdmin)

Заявки с контактной формы сохраняются в PostgreSQL. Просматривать их удобно в **pgAdmin**.

## 1. Установка

1. Установите [PostgreSQL](https://www.postgresql.org/download/windows/) (вместе с ним ставится pgAdmin).
2. Запомните пароль пользователя `postgres` при установке.

## 2. Создание базы в pgAdmin

1. Откройте **pgAdmin** → подключитесь к серверу PostgreSQL.
2. ПКМ по **Databases** → **Create** → **Database…**
   - Name: `eivo`
3. Выберите базу `eivo` → **Query Tool**.
4. Откройте файл `database/schema.sql` и выполните **только блок** `CREATE TABLE` (строки с `contact_submissions`), если таблица ещё не создана.

Либо при первом запуске сервера таблица создастся автоматически (`server/db.js`).

## 3. Настройка проекта

```bash
cd c:\Users\ksfoi\Desktop\eivo
copy .env.example .env
```

В файле `.env` укажите строку подключения:

```env
DATABASE_URL=postgresql://postgres:ВАШ_ПАРОЛЬ@localhost:5432/eivo
PORT=3000
STAFF_LOGIN=eivo
STAFF_PASSWORD=придумайте_надёжный_пароль
STAFF_DISPLAY_NAME=Администратор EIVO
```

Установите зависимости и запустите сервер:

```bash
npm install
npm start
```

Сайт откроется по адресу: **http://localhost:3000**

Личный кабинет сотрудников: **http://localhost:3000/cabinet/**

> Форма отправляет данные на `POST /api/contact`. Открывайте сайт через этот сервер, а не как файл `index.html` — иначе запрос к API не сработает.

## Личный кабинет EIVO

### Вход

При **первом** запуске сервера из `.env` создаётся администратор (`STAFF_LOGIN` / `STAFF_PASSWORD`).

Дальше сотрудников добавляет **администратор** во вкладке **«Сотрудники»** в кабинете (отдельный логин и пароль для каждого).

### Уведомления

- **Колокольчик** в шапке — число непрочитанных заявок (обновление каждые ~20 сек).
- Кнопка **«Включить оповещения»** — всплывающие уведомления в браузере (Chrome, Edge).
- **Email** (необязательно): заполните `SMTP_*` и `NOTIFY_EMAILS` в `.env` — письмо при каждой новой заявке с сайта.

### Возможности кабинета

- просмотр заявок с датой и временем отправки;
- фильтры: **Все** / **В ожидании** / **Выполнено**;
- статус и **комментарий сотрудника**;
- кто последний менял заявку (`updated_by_name`).

Новые заявки с сайта получают статус `pending` («В ожидании»).

## 4. Просмотр заявок в pgAdmin

1. База `eivo` → **Schemas** → **public** → **Tables** → `contact_submissions`.
2. ПКМ → **View/Edit Data** → **All Rows**.

Пример запроса в Query Tool:

```sql
SELECT id, name, phone, email, status, staff_comment, created_at, updated_at
FROM contact_submissions
ORDER BY created_at DESC;
```

## Поля таблицы

| Поле | Описание |
|------|----------|
| `name` | Имя |
| `company` | Компания (необязательно) |
| `phone` | Телефон |
| `email` | Email |
| `service` | Код услуги из списка (strategy, smm, …) |
| `message` | Текст о проекте |
| `privacy_accepted` | Согласие с политикой |
| `status` | `pending` — в ожидании, `completed` — выполнено |
| `staff_comment` | Комментарий сотрудника |
| `created_at` | Дата и время заявки от клиента |
| `updated_at` | Когда заявку последний раз меняли в кабинете |

## Проверка подключения

В браузере: http://localhost:3000/api/health — должен вернуть `{"ok":true,"database":"connected"}`.
