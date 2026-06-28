const restaurantService = require('../services/restaurantService');
const userService = require('../services/userService');
const jwt = require('jsonwebtoken');
require('dotenv').config({ path: '../../../.env' });

const getUserIdFromToken = (req) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.split(' ')[1];
    try {
        const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
        return decodedPayload.userId;
    } catch (error) {
        return null;
    }
};

const isValidLocation = (location) => {
    return !!location
        && typeof location === 'object'
        && Number.isFinite(Number(location.x))
        && Number.isFinite(Number(location.y));
};

// get all restaurants
const getAllRestaurants = async (req, res) => {
    const restaurants = await restaurantService.getAllRestaurants();
    return res.status(200).json(restaurants);
};

// create a new restaurant
const createRestaurant = async (req, res) => {
    // Add the new fields to the destructuring
    const { name, address, phoneNumber, description, category, rating, deliveryFee, image } = req.body;
    const requiredFields = [name, address, phoneNumber, description];

    if (requiredFields.some(field => !field)) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    if (!isValidLocation(address)) {
        return res.status(400).json({ error: "Address must include x and y coordinates" });
    }

    // Pass the new fields to the service
    const userId = getUserIdFromToken(req);
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    
    const newRestaurant = await restaurantService.createRestaurant(name, address, phoneNumber, description, category, rating, deliveryFee, image, userId);

    res.setHeader('Location', `/api/restaurants/${newRestaurant.id}`);
    return res.status(201).send();
};


// get a restaurant by id
const getRestaurant = async (req, res) => {
    const id = req.params.id;
    const restaurant = await restaurantService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    return res.status(200).json(restaurant);
};

// update restaurant's information
const updateRestaurant = async (req, res) => {
    const id = req.params.id;
    const restaurant = await restaurantService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const userId = getUserIdFromToken(req);
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    const user = await userService.getUserById(userId);
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    
    // Check ownership or admin
    if (restaurant.creatorId?.toString() !== userId.toString() && user.role !== 'admin') {
        return res.status(403).json({ error: "Forbidden: You don't have permission to edit this restaurant" });
    }

    const { name, address, phoneNumber, description } = req.body;

    if (address !== undefined && !isValidLocation(address)) {
        return res.status(400).json({ error: "Address must include x and y coordinates" });
    }

    await restaurantService.updateRestaurant(id, name, address, phoneNumber, description);
    
    return res.status(204).send();
};

// delete a restaurant
const deleteRestaurant = async (req, res) => {
    const id = req.params.id;
    const restaurant = await restaurantService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const userId = getUserIdFromToken(req);
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    const user = await userService.getUserById(userId);
    if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    
    // Check ownership or admin
    if (restaurant.creatorId?.toString() !== userId.toString() && user.role !== 'admin') {
        return res.status(403).json({ error: "Forbidden: You don't have permission to delete this restaurant" });
    }

    await restaurantService.deleteRestaurant(id);
    return res.status(204).send();
};

module.exports = { getAllRestaurants, createRestaurant, getRestaurant, updateRestaurant, deleteRestaurant };