const database = require('../repositories/database');

const getAllProducts = (restaurantId) => database.getAllProductsOfRestaurant(restaurantId);

const createProduct = (restaurantId, name, type, price, description, image) =>
    database.addProductToRestaurant(restaurantId, name, type, price, description, image);

const getProduct = (restaurantId, productId) =>
    database.getProductFromRestaurant(restaurantId, productId);

const getProductsByIds = (productIds) =>
    database.getProductsByIds(productIds);

const updateProduct = (restaurantId, productId, name, type, price, description, image) =>
    database.updateProductInRestaurant(restaurantId, productId, name, type, price, description, image);

const deleteProduct = (restaurantId, productId) =>
    database.deleteProductFromRestaurant(restaurantId, productId);

const getRestaurantById = (id) => database.getRestaurantById(id);

const getUserById = (id) => database.getUserById(id);

module.exports = {
    getAllProducts,
    createProduct,
    getProduct,
    getProductsByIds,
    updateProduct,
    deleteProduct,
    getRestaurantById,
    getUserById
};