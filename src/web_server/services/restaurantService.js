const database = require('../repositories/database');

const getAllRestaurants = () => database.getAllRestaurants();

const createRestaurant = (name, address, phoneNumber, description, category, rating, deliveryFee, image, creatorId) =>
    database.addRestaurant(name, address, phoneNumber, description, category, rating, deliveryFee, image, creatorId);

const getRestaurantById = (id) => database.getRestaurantById(id);

const updateRestaurant = (id, name, address, phoneNumber, description) =>
    database.updateRestaurant(id, name, address, phoneNumber, description);

const deleteRestaurant = (id) => database.deleteRestaurant(id);

module.exports = {
    getAllRestaurants,
    createRestaurant,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
};