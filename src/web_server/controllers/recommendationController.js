const productService = require('../services/productService');
const { sendCommandToTCP } = require('../services/tcpClient');
const jwt = require('jsonwebtoken');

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

const getRecommendations = async (req, res) => {
    const userId = getUserIdFromToken(req);
    const productId = req.params.pId;

    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    try {
        const command = `GET ${userId} ${productId}`;
        const response = await sendCommandToTCP(command);

        if (response.startsWith('404') || response.startsWith('400')) {
            return res.status(200).json([]);
        }

        const lines = response.split('\n');
        const productIdsStr = lines[2] || '';
        const productIds = productIdsStr.split(' ').filter(id => id.trim() !== '');

        if (productIds.length === 0) {
            return res.status(200).json([]);
        }

        const products = await productService.getProductsByIds(productIds);
        return res.status(200).json(products);

    } catch (error) {
        console.error('Failed to get recommendations:', error);
        return res.status(500).json({ error: "Internal server error" });
    }
};

module.exports = { getRecommendations };
