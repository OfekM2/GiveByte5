const database = require('../repositories/database');

const getUserById = (id) => database.getUserById(id);

const getOrdersOfUser = (userId) => database.getOrdersOfUser(userId);

const createOrder = (userId, restaurantId, date) => database.addOrder(userId, restaurantId, date);

const getOrderOfUser = (userId, orderId) => database.getOrderOfUser(userId, orderId);

const addOrderItem = (userId, orderId, productId, productName, price) =>
    database.addOrderItem(userId, orderId, productId, productName, price);

const deleteOrderItem = (userId, orderId, productId) =>
    database.deleteOrderItem(userId, orderId, productId);

const deleteOrder = (userId, orderId) => database.deleteOrder(userId, orderId);

module.exports = {
    getUserById,
    getOrdersOfUser,
    createOrder,
    getOrderOfUser,
    addOrderItem,
    deleteOrderItem,
    deleteOrder
};