const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

// Create a new user
router.post('/users', userController.createUser);

// Get user details by ID
router.get('/users/:id', userController.getUser);

// User login (returns user ID)
router.post('/tokens', userController.login);

module.exports = router;