const restaurantService = require('../services/restaurantService');

const isValidLocation = (location) => {
    return !!location
        && typeof location === 'object'
        && Number.isFinite(Number(location.x))
        && Number.isFinite(Number(location.y));
};

// get all restaurants
const getAllRestaurants = (req, res) => {
    const restaurants = restaurantService.getAllRestaurants();
    return res.status(200).json(restaurants);
};

// create a new restaurant
const createRestaurant = (req, res) => {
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
    const newRestaurant = restaurantService.createRestaurant(name, address, phoneNumber, description, category, rating, deliveryFee, image);

    res.setHeader('Location', `/api/restaurants/${newRestaurant.id}`);
    return res.status(201).send();
};


// get a restaurant by id
const getRestaurant = (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = restaurantService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    return res.status(200).json(restaurant);
};

// update restaurant's information
const updateRestaurant = (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = restaurantService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const { name, address, phoneNumber, description } = req.body;

    if (address !== undefined && !isValidLocation(address)) {
        return res.status(400).json({ error: "Address must include x and y coordinates" });
    }

    restaurantService.updateRestaurant(id, name, address, phoneNumber, description);
    
    return res.status(204).send();
};

// delete a restaurant
const deleteRestaurant = (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = restaurantService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    restaurantService.deleteRestaurant(id);
    return res.status(204).send();
};

module.exports = { getAllRestaurants, createRestaurant, getRestaurant, updateRestaurant, deleteRestaurant };