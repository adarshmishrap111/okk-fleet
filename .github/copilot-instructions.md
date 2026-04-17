<!-- FleetCabs: repository-specific guidance for automated coding agents -->

## Quick context (what this repo is)
- FleetCabs: multi-company fleet management web app. Frontend: static HTML/CSS/JS in repo root and `public/`. Backend: Node.js + Express (see `server.js` and `backend/server.js`). Database: MySQL schema in `database.sql` and `backend/database.sql`.

## Primary developer workflows (exact, discoverable)
- Install deps: `npm install` (root). Start dev server: `npm run dev` (nodemon -> `server.js`). Production start: `npm start`.
- DB setup: `npm run setup-db` or `mysql -u root -p < database.sql` (schema at repo root). env variables expected (.env): DB_HOST/DB_USER/DB_PASSWORD/DB_NAME, JWT_SECRET, WEATHER_API_KEY.
- Docker: `docker-compose up -d` (compose file at repo root) — used in deployment docs.

## High-level architecture & patterns (what to know)
- HTTP API base path: routes under `/api/*` (see `backend/server.js` and root `server.js`). Use `authenticateToken` middleware for protected routes.
- Role-based access: login accepts `userType` values: `manager`, `driver`, `passenger`, `admin`. Each type uses different lookup fields (e.g. manager uses `company_id`+email, driver uses `driver_code`, passenger uses `employee_id`). JWT payload includes id, userType, companyId — most queries filter by `req.user.companyId` when not admin.
- Static assets served from repository root and `public/` (server uses `express.static('.')` and `express.static('public')`). Uploads go to `uploads/` (multer configured in `server.js`). Upload endpoint: POST `/api/upload` with form field name `file`.

## Coding conventions and examples to follow
- Database access uses `mysql2/promise` and `pool.execute(sql, params)`. Always parameterize queries (existing code uses parameterized queries). Example: `const [rows] = await pool.execute('SELECT * FROM companies WHERE company_id = ? AND email = ?', [companyId, email])`.
- Route pattern: implement route -> call `authenticateToken` -> build parameterized SQL -> `res.json(...)` on success, log and return 500 on error. Follow existing error/404 middleware ordering.
- Files to inspect for examples: `backend/server.js` (detailed route patterns), `server.js` (alternative server file), `backend/api.js` (client helper patterns).

## Integration points & external deps
- MySQL (schema in `database.sql`), Google Maps/OpenWeather (external API keys via env), Redis (package present), Socket.io for realtime.
- File uploads use `multer` and produce a response with `url: /uploads/<filename>` — frontends expect that path.

## Safety & environment notes for agents
- Do not hardcode secrets. Use `process.env.*` and mention where to set `.env` values. JWT secret fallback exists but should not be relied on.
- Tests: package.json includes `jest` and `supertest` but tests are not present; avoid claiming test coverage.

## When creating/updating code, be concrete
- Add new API routes under `/api/` and mirror patterns: paramized SQL, auth middleware, consistent response shapes (object with `message`/`id` or array rows).
- For new static pages, place under `public/` or root and reference assets from `/css/` and `/js/` to remain consistent with current layout.

## Quick examples (copyable snippets)
- Protect a route:
  - Add `const { authenticateToken } = require('./server');` or use file's existing middleware and then `app.get('/api/example', authenticateToken, async (req, res) => { ... })`.
- Upload handler: `app.post('/api/upload', authenticateToken, upload.single('file'), (req, res) => { ... })` (field name `file`).

## If something is unclear, ask these targeted questions
1. Which `server.js` (root or `backend/server.js`) should be the canonical API during dev? (I detected both.)
2. Preferred DB credentials or `.env` template values we should use for CI/dev? Provide `.env.example` if available.

---
If you'd like, I will: (a) replace this file in the repo now, (b) add a tiny `.env.example` with the keys discovered, or (c) standardize on one `server.js` and remove the duplicate — tell me which and I'll proceed.