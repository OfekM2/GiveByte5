const searchService = require('../services/searchService');

// search for products or restaurants based on the query
const search = async (req, res) => {
    const searchQuery = req.params.query;

    if (!searchQuery || searchQuery.trim() === '') {
        return res.status(400).json({ error: "Search query path parameter is required" });
    }

    const results = await searchService.search(searchQuery.trim());
    return res.status(200).json(results);
};

module.exports = { search };