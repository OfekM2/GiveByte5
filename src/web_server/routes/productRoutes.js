const express = require('express');
const productController = require('../controllers/productController');

const router = express.Router({ mergeParams: true }); 

router.get('/', productController.getAllProducts);
router.post('/', productController.createProduct);
router.get('/:pId', productController.getProduct);
router.patch('/:pId', productController.updateProduct);
router.delete('/:pId', productController.deleteProduct);

module.exports = router;
