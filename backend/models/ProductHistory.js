const { DataTypes, Model } = require('sequelize');
const sequelize = require('../db/dbConfig');

class ProductHistory extends Model { }

ProductHistory.init({
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    productName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    buyer: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false,
    }
}, {
    sequelize,
    modelName: 'ProductHistory',
});


module.exports = ProductHistory
