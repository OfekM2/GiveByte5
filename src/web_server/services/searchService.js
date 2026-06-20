const database = require('../repositories/database');

const search = (query) => database.search(query);

module.exports = {
    search
};