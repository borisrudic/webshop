# WebShop

WebShop is a full-stack e-commerce app with a storefront and an inventory dashboard. Customers can search products, filter by category, sort by price and buy one unit at a time. Store owners can adjust stock, review purchases and restocks, and track sales revenue.

Purchases are simulated. Each purchase updates inventory and records a sale without collecting payment.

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

Create an empty database called `webshop` with your PostgreSQL client. If the command-line tools are on your PATH, you can run the following command.

```bash
createdb -h localhost -U postgres webshop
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

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173). Create an account, sign in and buy an in-stock product. Refresh the page to see the updated quantity.

## Try the admin dashboard

All new accounts start as customers. Register a second account for the dashboard. Run this SQL in your local `webshop` database, replacing the example email with the address you registered.

```sql
UPDATE "Users" SET "isAdmin" = true WHERE email = 'owner@example.com';
```

Sign out and back in with that account. Use the dashboard controls to increase or decrease a product’s stock by one unit.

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

[GitHub Actions](.github/workflows/ci.yml) also seeds a fresh PostgreSQL 16 database and tests two simultaneous purchases of the last unit. The [integration test](backend/integration/postgres.js) uses a dedicated test database and writes sample users, inventory and sales records.

## License

WebShop is available under the [MIT License](LICENSE).
