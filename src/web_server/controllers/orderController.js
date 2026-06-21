const orderService = require('../services/orderService');
const jwt = require('jsonwebtoken');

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

// get all orders of a user
const getAllOrders = async (req, res) => {
    const userId = getUserIdFromToken(req);
    
    // Check if user is valid
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
    }

    const user = await orderService.getUserById(userId);
    
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const orders = await orderService.getOrdersOfUser(userId);
    return res.status(200).json(orders);
};

// create a new order for a user
const createOrder = async (req, res) => {
    const userId = getUserIdFromToken(req);
    
    // Check if user is valid
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
    }
    
    const { restaurantId, items } = req.body;

    if (restaurantId === undefined) {
        return res.status(400).json({ error: "Missing required fields: restaurantId" });
    }

    // Validate that items exist and is a valid, non-empty array
    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: "Missing or invalid items array" });
    }

    const date = new Date().toISOString();
    const newOrder = await orderService.createOrder(userId, restaurantId, date);

    if (!newOrder) {
        return res.status(400).json({ error: "Failed to create order" });
    }

    // Iterate over the items received from the client and add them to the order
    for (const item of items) {
        for (let i = 0; i < item.quantity; i++) {
            await orderService.addOrderItem(userId, newOrder.id, item.productId, item.productName, item.price);
        }
    }

    res.setHeader('Location', `/api/orders/${newOrder.id}`);
    return res.status(201).send();
};

// get a specific order of a user
const getOrder = async (req, res) => {
    const userId = getUserIdFromToken(req);

    // Check if user is valid
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
    }
    
    const orderId = req.params.id;

    const order = await orderService.getOrderOfUser(userId, orderId);
    
    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    return res.status(200).json(order);
};

// update an order by adding or deleting items
const updateOrder = async (req, res) => {
    const userId = getUserIdFromToken(req);

    // Check if user is valid
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
    }
    
    const orderId = req.params.id;

    const order = await orderService.getOrderOfUser(userId, orderId);
    
    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    const { action, productId, productName, price } = req.body;
    
    if (action === 'add_item') {
        if (productId === undefined || !productName || price === undefined) {
            return res.status(400).json({ error: "Missing required fields for adding an item" });
        }
        await orderService.addOrderItem(userId, orderId, productId, productName, price);
        return res.status(204).send();
    } 
    
    if (action === 'delete_item') {
        if (productId === undefined) {
            return res.status(400).json({ error: "Missing product ID for deletion" });
        }
        await orderService.deleteOrderItem(userId, orderId, productId);
        return res.status(204).send();
    } 
    
    return res.status(400).json({ error: "Invalid or missing action in request body" });
};

// delete an order of a user
const deleteOrder = async (req, res) => {
    const userId = getUserIdFromToken(req);

    // Check if user is valid
    if (!userId) {
        return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
    }
    
    const orderId = req.params.id;

    const isDeleted = await orderService.deleteOrder(userId, orderId);
    
    if (!isDeleted) {
        return res.status(404).json({ error: "Order not found or could not be deleted" });
    }

    return res.status(204).send();
};

module.exports = { getAllOrders, createOrder, getOrder, updateOrder, deleteOrder };