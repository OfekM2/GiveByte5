const express = require('express');
const restaurantController = require('../controllers/restaurantController');
const productRouter = require('./productRoutes');

const router = express.Router();

router.get('/', restaurantController.getAllRestaurants);
router.post('/', restaurantController.createRestaurant);
router.get('/:id', restaurantController.getRestaurant);
router.patch('/:id', restaurantController.updateRestaurant);
router.delete('/:id', restaurantController.deleteRestaurant);

router.use('/:id/products', productRouter);

module.exports = router;