const { randomBytes } = require('node:crypto');
const jwt = require('jsonwebtoken');

if (!process.env.JWT_SECRET && process.env.NODE_ENV === 'production') {
    throw new Error('Set JWT_SECRET before starting in production.');
}

const secret = process.env.JWT_SECRET || randomBytes(32);

function createToken(user) {
    return jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: '1d' });
}

function verifyToken(token) {
    return jwt.verify(token, secret, { algorithms: ['HS256'] });
}

module.exports = { createToken, verifyToken };
