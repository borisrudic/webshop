const path = require('node:path');
const { Sequelize } = require('sequelize');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

if (!process.env.DATABASE_URL) {
    throw new Error('Set DATABASE_URL in backend/.env. See backend/.env.example.');
}

module.exports = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
});
