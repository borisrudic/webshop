const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');

// Never run tests against the development database in .env.
process.env.DATABASE_URL = 'postgresql://localhost/maturski_test';
process.env.JWT_SECRET = require('node:crypto').randomBytes(32).toString('hex');
const app = require('../app');
const { sequelize, User, Product, ProductHistory } = require('../models');
const { createToken } = require('../utils/jwtHelper');

const customer = { id: 1, email: 'customer@example.com', isAdmin: false };
let server;

before(async () => {
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
});

after(async () => {
    server.close();
    await sequelize.close();
});

function request(path, { method = 'GET', body, token } = {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    return fetch(`http://127.0.0.1:${server.address().port}${path}`, {
        method, headers, body: JSON.stringify(body),
    });
}

test('registration creates a customer and omits the password hash', async (t) => {
    t.mock.method(User, 'create', async (data) => {
        assert.deepEqual(Object.keys(data).sort(), ['email', 'password']);
        return User.build({ id: 1, ...data });
    });
    const response = await request('/auth/register', {
        method: 'POST', body: { ...customer, password: 'sample-password', isAdmin: true },
    });
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), customer);
});

test('login validates credentials and returns a usable session', async (t) => {
    const user = User.build({ ...customer, password: 'sample-password' });
    t.mock.method(User, 'findOne', async () => user);
    t.mock.method(User, 'findByPk', async () => customer);
    const login = password => request('/auth/login', {
        method: 'POST', body: { email: customer.email, password },
    });
    assert.equal((await login()).status, 400);
    assert.equal((await login('wrong')).status, 401);
    const response = await login('sample-password');
    assert.equal(response.status, 200);
    const { token, ...profile } = await response.json();
    assert.deepEqual(profile, customer);
    const history = await request('/products/getProductsHistory', { token });
    assert.equal(history.status, 403);
});

test('history, revenue and inventory changes require an admin', async (t) => {
    t.mock.method(User, 'findByPk', async () => customer);
    const token = createToken(customer);
    for (const [path, method, body] of [
        ['getProductsHistory', 'GET'],
        ['getTotalProfits', 'GET'],
        ['addProduct', 'POST', {}],
        ['updateProduct', 'PUT', { id: 1, action: 'add' }],
        ['updateProduct', 'PUT', { id: 1, action: 'remove' }],
    ]) {
        const url = '/products/' + path;
        assert.equal((await request(url, { method, body })).status, 401);
        assert.equal((await request(url, { method, body, token })).status, 403);
    }
});

test('a purchase uses the stored price and signed-in buyer, and cannot oversell', async (t) => {
    const product = { id: 5, name: 'Book', price: '42.00', totalQuantity: 1, totalSold: 0, save: async () => {} };
    t.mock.method(User, 'findByPk', async () => customer);
    t.mock.method(sequelize, 'transaction', async work => work({ LOCK: { UPDATE: 'UPDATE' } }));
    t.mock.method(Product, 'findByPk', async () => product);
    const history = t.mock.method(ProductHistory, 'create', async () => {});
    const buy = () => request('/products/updateProduct', {
        method: 'PUT', token: createToken(customer),
        body: { id: 5, action: 'buy', price: 0, totalQuantity: 99, buyer: 'other@example.com' },
    });

    const response = await buy();
    assert.equal(response.status, 200);
    assert.equal((await response.json()).totalQuantity, 0);
    assert.equal((await buy()).status, 400);
    assert.equal(product.totalSold, 1);
    assert.equal(history.mock.callCount(), 1);
    assert.deepEqual(history.mock.calls[0].arguments[0], {
        productId: 5, productName: 'Book', price: '42.00', buyer: customer.email,
    });
});
