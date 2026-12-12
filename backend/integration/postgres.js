const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { randomUUID } = require('node:crypto');

if (!process.env.DATABASE_URL || new URL(process.env.DATABASE_URL).pathname !== '/maturski_test') {
    throw new Error('Use a dedicated maturski_test database for this integration test.');
}
const { sequelize, User, Product } = require('../models');
const app = require('../app');

test('a seeded shop sells its last unit once and records the sale for the admin', async (t) => {
    const server = app.listen(0, '127.0.0.1');
    t.after(async () => {
        server.close();
        await sequelize.close();
    });
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    const credentials = { email: `${randomUUID()}@example.com`, password: randomUUID() };
    const auth = action => fetch(base + '/auth/' + action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
    });
    assert.equal((await auth('register')).status, 201);
    const { token, id: userId } = await (await auth('login')).json();
    const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

    const catalog = await (await fetch(base + '/products')).json();
    assert.equal(catalog.length, 50);
    const { id } = catalog[0];
    await Product.update({ totalQuantity: 1 }, { where: { id } });
    const buy = () => fetch(base + '/products/updateProduct', {
        method: 'PUT', headers, body: JSON.stringify({ id, action: 'buy' }),
    });
    const responses = await Promise.all([buy(), buy()]);
    assert.deepEqual(responses.map(response => response.status).sort(), [200, 400]);

    await User.update({ isAdmin: true }, { where: { id: userId } });
    const history = await (await fetch(base + '/products/getProductsHistory', { headers })).json();
    const sales = history.filter(entry => entry.buyer === credentials.email);
    assert.equal(sales.length, 1);
    assert.equal(sales[0].productId, id);
});
