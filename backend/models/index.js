const sequelize = require('../db/dbConfig');
const User = require('./User');
const Product = require('./Product');
const ProductHistory = require('./ProductHistory');

module.exports = { sequelize, User, Product, ProductHistory };
