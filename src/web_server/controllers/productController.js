const productService = require('../services/productService');
const { sendCommandToTCP } = require('../services/tcpClient');
jwt = require('jsonwebtoken');

// helper function to extract user ID from the JWT token in the Authorization header
const getUserIdFromToken = (req) => {
    const authHeader = req.headers['authorization'];
    
    // Check if header exists
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null;
    }
    
    const token = authHeader.split(' ')[1];
    
    try {
        // Verify token and extract payload
        const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
        return decodedPayload.userId;
    } catch (error) {
        // Token is invalid
        return null;
    }
};
// get all products of a restaurant
const getAllProducts = (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = productService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const products = productService.getAllProducts(id);
    return res.status(200).json(products);
};

// create a new product in a restaurant's menu
const createProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const restaurant = productService.getRestaurantById(id);

    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const { name, type, price, description, image } = req.body;
    const requiredFields = [name, type, price, description];

    if (requiredFields.some(field => field === undefined || field === null || field === '')) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const newProduct = productService.createProduct(id, name, type, price, description, image);
    
    res.setHeader('Location', `/api/restaurants/${id}/products/${newProduct.id}`);
    return res.status(201).send();
};

// get a specific product from a restaurant and update TCP server
const getProduct = async (req, res) => {
    const id = parseInt(req.params.id);
    const pId = parseInt(req.params.pId);
    
    const restaurant = productService.getRestaurantById(id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const product = productService.getProduct(id, pId);
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    // Call the helper function to get the ID from the token
    const userId = getUserIdFromToken(req);

    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    
    recordProductView(userId, pId);

    return res.status(200).json(product);
};

// update product's information
const updateProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const pId = parseInt(req.params.pId);

    const restaurant = productService.getRestaurantById(id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const product = productService.getProduct(id, pId);
    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    const { name, type, price, description, image } = req.body;
    productService.updateProduct(id, pId, name, type, price, description, image);

    return res.status(204).send();
};

// delete a product
const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const pId = parseInt(req.params.pId);

    const restaurant = productService.getRestaurantById(id);
    if (!restaurant) {
        return res.status(404).json({ error: "Restaurant not found" });
    }

    const isDeleted = productService.deleteProduct(id, pId);
    if (!isDeleted) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.status(204).send();
};

// Helper function to handle the TCP server logic (when to POST and when to PATCH)
const recordProductView = async (userId, productId) => {
    try {
        const patchCommand = `PATCH ${userId} ${productId}`;
        let response = await sendCommandToTCP(patchCommand);

        // If the user hasn't viewed any products yet, the TCP server returns 404, so we need to send a POST command 
        if (response.startsWith('404')) {
            const postCommand = `POST ${userId} ${productId}`;
            await sendCommandToTCP(postCommand);
        }

    } catch (error) {
        console.error('[Products Controller] Failed to record view in TCP server:', error.message);
    }
};

module.exports = { 
    getAllProducts, 
    createProduct, 
    getProduct, 
    updateProduct, 
    deleteProduct 
};