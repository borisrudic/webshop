// services/productService.js
const Product = require('../models/Product');
const ProductHistory = require('../models/ProductHistory');
const { Op } = require('sequelize');

exports.findProducts = async (query) => {
    return await Product.findAll({ where: query });
};

exports.getProduct = async (id) => {
    return await Product.findByPk(id);
};

exports.addProduct = async (product) => {
    return await Product.create(product);
}

exports.updateProduct = (id, action, email) => {
    return Product.sequelize.transaction(async (transaction) => {
        const product = await Product.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
        if (!product) return null;

        const delta = action === 'add' ? 1 : -1;
        if (product.totalQuantity + delta < 0) {
            throw new Error('Proizvod nije na lageru.');
        }
        product.totalQuantity += delta;
        if (action === 'buy') product.totalSold += 1;
        await product.save({ transaction });

        if (action !== 'remove') {
            await ProductHistory.create({
                productId: product.id,
                productName: product.name,
                buyer: action === 'buy' ? email : null,
                price: product.price,
            }, { transaction });
        }
        return product;
    });
};

exports.searchProduct = async (query) => {
    return await Product.findAll({
        where: {
            name: {
                [Op.iLike]: `%${query}%`
            }
        }
    });
}

exports.sortByMostExpensive = async () => {
    return await Product.findAll({
        order: [
            ['price', 'DESC']
        ]
    });
}

exports.sortByLeastExpensive = async () => {
    return await Product.findAll({
        order: [
            ['price', 'ASC']
        ]
    });
}

exports.getProductsHistory = async () => {
    return await ProductHistory.findAll();
}

exports.getTotalProfits = async () => {
    // get totalSold for all items and multiply it with price
    const products = await Product.findAll();
    let total = 0;
    products.forEach(product => {
        total += product.totalSold * product.price;
    })
    return total
}

exports.getByCategory = async (category) => {
    if (category === 'all-categories')
        return await Product.findAll();
    return await Product.findAll({ where: { category: { [Op.iLike]: `%${category}%` } } });
}

exports.getAllCategories = async () => {
    const products = await Product.findAll();
    let categories = [];
    products.forEach(product => {
        if (!categories.includes(product.category)) {
            categories.push(product.category);
        }
    })
    return categories;
}
