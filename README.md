# WebShop

A Serbian-language storefront and inventory dashboard built as a high school graduation project (*maturski rad*). Customers can search the catalog, filter by category, sort by price and buy one item at a time. The dashboard shows stock levels, purchases, restocks and sales revenue in Serbian dinars (RSD).

This is a local demo. A purchase updates inventory and records a sale. No payment is collected.

| Directory | Stack |
| --- | --- |
| [frontend](frontend) | Vue 3, Vue Router, Ant Design Vue, Axios and Vite |
| [backend](backend) | Node.js, Express, Sequelize and PostgreSQL |

## Run locally

Use **Node.js 24** with npm and a running PostgreSQL server. The project pins Node 24 in `.nvmrc` because the locked JWT dependencies fail on Node 26. The commands below use Git Bash from the repository root.

### 1. Install dependencies

```bash
npm ci --prefix backend
npm ci --prefix frontend
cp -n backend/.env.example backend/.env
```

### 2. Set up PostgreSQL

Create an empty database called `maturski` with your PostgreSQL client. If the command-line tools are on your PATH, you can run the following command.

```bash
createdb -h localhost -U postgres maturski
```

Edit `DATABASE_URL` in `backend/.env` to match your PostgreSQL username, password, host and database. URL-encode any special characters in the password. The database user needs permission to create tables.

### 3. Load sample data and start the API

```bash
npm run seed:products --prefix backend
npm start --prefix backend
```

The seed command creates missing tables and **adds 50 products each time**. Skip it if you already have products. The API also creates missing tables on startup. Open [the product catalog](http://localhost:3000/products) to check the connection.

### 4. Start the frontend

In a second terminal, run the following command from the repository root.

```bash
npm run dev --prefix frontend
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173). Choose **Registruj se** to create an account, sign in, and select **Kupi proizvod** on an in-stock product. Refresh the page to see the updated quantity.

## Try the admin dashboard

All new accounts start as customers. Register a second account for the dashboard. Run this SQL in your local `maturski` database, replacing the example email with the address you registered.

```sql
UPDATE "Users" SET "isAdmin" = true WHERE email = 'owner@example.com';
```

Sign out and back in with that account. Use **Dodaj Proizvod** or **Ukloni Proizvod** to change stock by one unit.

## Configuration

| Variable | Location | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | [backend/.env](backend/.env.example) | Required PostgreSQL connection URL |
| `PORT` | Backend | API port, default `3000` |
| `JWT_SECRET` | Backend | Signing key. If empty, local sessions expire when the API restarts. Required in production. |
| `VITE_API_URL` | [frontend/.env](frontend/.env.example) | Optional API base URL, default `http://localhost:3000` |

To keep sessions across restarts, generate a key with the command below and paste its output into `JWT_SECRET` in `backend/.env`.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep credentials in the backend environment. Vite bundles frontend configuration into the client. Both local `.env` files are ignored.

## Checks

```bash
npm test --prefix backend
npm run build --prefix frontend
```

The API tests exercise registration, login, permissions and stock updates with mocked database operations. The frontend build writes to `frontend/dist/`.

[GitHub Actions](.github/workflows/ci.yml) also seeds a fresh PostgreSQL 16 database and tests two simultaneous purchases of the last unit. To repeat this check locally, set `DATABASE_URL` in your shell to a dedicated empty database named `maturski_test`, run the seed command once, then run `npm run test:postgres --prefix backend`. This test writes users, inventory and sales records.
