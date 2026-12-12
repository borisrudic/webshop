// controllers/productController.js
const productService = require('../services/productService');

exports.getProducts = async (req, res) => {
    try {
        const products = await productService.findProducts(req.query);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getProduct = async (req, res) => {
    try {
        const product = await productService.getProduct(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Proizvod nije pronadjen.' });
        }
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addProduct = async (req, res) => {
    try {
        const product = await productService.addProduct(req.body);
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

exports.updateProduct = async (req, res) => {
    const { id, action } = req.body;
    if (!Number.isInteger(id) || !['buy', 'add', 'remove'].includes(action)) {
        return res.sendStatus(400);
    }
    if (action !== 'buy' && !req.user.isAdmin) return res.sendStatus(403);
    try {
        const product = await productService.updateProduct(id, action, req.user.email);
        if (!product) {
            return res.status(404).json({ message: 'Proizvod nije pronadjen.' });
        }
        res.json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

exports.searchProduct = async (req, res) => {
    try {
        const query = req.query.query;
        const products = await productService.searchProduct(query);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.sortByMostExpensive = async (req, res) => {
    try {
        const products = await productService.sortByMostExpensive();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.sortByLeastExpensive = async (req, res) => {
    try {
        const products = await productService.sortByLeastExpensive();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.getProductsHistory = async (req, res) => {
    try {
        const products = await productService.getProductsHistory();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.getTotalProfits = async (req, res) => {
    try {
        const totalProfits = await productService.getTotalProfits();
        res.json({ total: totalProfits });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


exports.getByCategory = async (req, res) => {
    try {
        const category = req.params.category;
        const products = await productService.getByCategory(category);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.getAllCategories = async (req, res) => {
    try {
        const categories = await productService.getAllCategories();
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
