# SureServe Turso + Vercel deployment

## 1) Create Turso database

```bash
turso auth login
turso db create sureserve-db
```

## 2) Upload schema to Turso

From this project folder:

```bash
turso db shell sureserve-db < turso_schema.sql
```

Check tables:

```bash
turso db shell sureserve-db "SELECT name FROM sqlite_master WHERE type='table';"
```

## 3) Get Turso credentials

```bash
turso db show sureserve-db --url
turso db tokens create sureserve-db
```

Save the output as:

```env
TURSO_DATABASE_URL=libsql://YOUR-DB-YOUR-ORG.turso.io
TURSO_AUTH_TOKEN=YOUR_TOKEN
JWT_SECRET=replace-with-a-long-random-secret
```

## 4) Deploy to Vercel

```bash
npm install
npm i -g vercel
vercel login
vercel
```

When Vercel asks:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Add these Environment Variables in Vercel Project Settings:

```env
TURSO_DATABASE_URL=libsql://YOUR-DB-YOUR-ORG.turso.io
TURSO_AUTH_TOKEN=YOUR_TOKEN
JWT_SECRET=replace-with-a-long-random-secret
```

For same-project frontend + API deployment, leave `VITE_API_URL` empty/not set. The frontend will call `/api/...` on the same Vercel domain.

For local development with a separate backend at port 5000, create `.env.local`:

```env
VITE_API_URL=http://localhost:5000
```

Then run:

```bash
npm run dev
```

## Notes

- `backend/db.js` was changed from MySQL to Turso/libSQL.
- `turso_schema.sql` is SQLite-compatible and removes MySQL-only syntax like `CREATE DATABASE`, `USE`, `AUTO_INCREMENT`, and `ENUM`.
- `api/index.js` exposes the Express app to Vercel Functions.
- `src/services/*.js` now uses `VITE_API_URL` or same-origin `/api` instead of hardcoded `localhost:5000`.
