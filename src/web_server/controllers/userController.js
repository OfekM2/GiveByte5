const jwt = require('jsonwebtoken');
require('dotenv').config({ path: '../../../.env' });

const userService = require('../services/userService');

const isValidLocation = (location) => {
    return !!location
        && typeof location === 'object'
        && Number.isFinite(Number(location.x))
        && Number.isFinite(Number(location.y));
};

// create a new user
const createUser = async (req, res) => {
    const { username, password, name, phoneNumber, email, address, image, role } = req.body;
    const requiredFields = [username, password, name, phoneNumber, email, address, image];

    if (requiredFields.some(field => !field)) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    if (!isValidLocation(address)) {
        return res.status(400).json({ error: "Address must include x and y coordinates" });
    }

    // Server-side validations
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email address format" });
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(password)) {
        return res.status(400).json({ error: "Password must be at least 8 characters long and contain both letters and numbers" });
    }

    const phoneRegex = /^05\d{8}$/;
    if (!phoneRegex.test(phoneNumber)) {
        return res.status(400).json({ error: "Phone number must start with 05 and be exactly 10 digits long" });
    }

    const existingUser = await userService.getUserByUsername(username);
    if (existingUser) {
        return res.status(409).json({ error: "Username already exists" });
    }

    const newUser = await userService.createUser(username, password, name, phoneNumber, email, address, image, role);

    return res.status(201).json(newUser);
};

// get existing user's information by id
const getUser = async (req, res) => {
    const userId = req.params.id;
    const user = await userService.getUserById(userId);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json(user);
}

// verify user login credentials
const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Missing username or password" });
    }

    const user = await userService.getUserByUsername(username);
    if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    return res.status(200).json({ token: token });
}

module.exports = {
    createUser, getUser, login
};