const database = require('../repositories/database');

const getUserByUsername = (username) => database.getUserByUsername(username);

const getUserById = (id) => database.getUserById(id);

const createUser = (username, password, name, phoneNumber, email, address, image, role) =>
    database.addUser(username, password, name, phoneNumber, email, address, image, role);

module.exports = {
    getUserByUsername,
    getUserById,
    createUser
};