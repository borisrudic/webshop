const express = require('express');
const { requireUser, requireAdmin } = require('../middleware/auth');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getProducts);
router.get('/getProduct/:id', productController.getProduct);

router.get('/search', productController.searchProduct);
router.get('/sortByMostExpensive', productController.sortByMostExpensive);
router.get('/sortByLeastExpensive', productController.sortByLeastExpensive);

router.get('/getProductsHistory', requireUser, requireAdmin, productController.getProductsHistory);
router.get('/getTotalProfits', requireUser, requireAdmin, productController.getTotalProfits);
router.get('/getByCategory/:category', productController.getByCategory);
router.get('/getAllCategories', productController.getAllCategories);
router.post('/addProduct', requireUser, requireAdmin, productController.addProduct);
router.put('/updateProduct', requireUser, productController.updateProduct);


module.exports = router;
