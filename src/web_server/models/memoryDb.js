const User = require('./User');
const Restaurant = require('./Restaurant');
const Product = require('./Product');
const Order = require('./Order');

const normalizeLocation = (location) => {
    if (!location || typeof location !== 'object') {
        return null;
    }

    const x = Number(location.x);
    const y = Number(location.y);

    if (Number.isNaN(x) || Number.isNaN(y)) {
        return null;
    }

    return { x, y };
};

class MemoryDb {

    // -----------------------
    // --- Users Functions ---
    // -----------------------
    async addUser(username, password, name, phoneNumber, email, address, image, role) {
        const newUser = await User.create({
            username, password, name, phoneNumber, email,
            address: normalizeLocation(address),
            image,
            role: role || 'customer'
        });
        return newUser;
    }

    async getUserById(id) {
        return User.findById(id);
    }

    async getUserByUsername(username) {
        return User.findOne({ username });
    }

    async getAllUsers() {
        return User.find();
    }

    // -----------------------------
    // --- Restaurants Functions ---
    // -----------------------------
    async addRestaurant(name, address, phoneNumber, description, category, rating, deliveryFee, image, creatorId) {
        const newRestaurant = await Restaurant.create({
            name,
            address: normalizeLocation(address),
            phoneNumber, description, category, rating, deliveryFee, image, creatorId
        });
        return newRestaurant;
    }

    async getRestaurantById(id) {
        return Restaurant.findById(id);
    }

    async getAllRestaurants() {
        return Restaurant.find();
    }

    async updateRestaurant(id, name, address, phoneNumber, description) {
        const update = {};
        if (name !== undefined) update.name = name;
        if (address !== undefined) update.address = normalizeLocation(address);
        if (phoneNumber !== undefined) update.phoneNumber = phoneNumber;
        if (description !== undefined) update.description = description;

        const result = await Restaurant.findByIdAndUpdate(id, update);
        return !!result;
    }

    async deleteRestaurant(id) {
        const result = await Restaurant.findByIdAndDelete(id);
        if (result) {
            // Also delete all products belonging to this restaurant
            await Product.deleteMany({ restaurantId: id });
        }
        return !!result;
    }

    async addProductToRestaurant(restaurantId, name, type, price, description, image) {
        const restaurant = await Restaurant.findById(restaurantId);
        if (!restaurant) {
            return null;
        }

        const newProduct = await Product.create({
            restaurantId, name, type, price, description, image
        });
        return newProduct;
    }

    // -------------------------------------
    // --- Restaurant Products Functions ---
    // -------------------------------------
    async getAllProductsOfRestaurant(restaurantId) {
        const restaurant = await Restaurant.findById(restaurantId);
        if (!restaurant) {
            return null;
        }

        return Product.find({ restaurantId });
    }

    async getProductFromRestaurant(restaurantId, productId) {
        return Product.findOne({ _id: productId, restaurantId });
    }

    async getProductsByIds(productIds) {
        return Product.find({ _id: { $in: productIds } }).populate('restaurantId');
    }

    async updateProductInRestaurant(restaurantId, productId, name, type, price, description, image) {
        const update = {};
        if (name !== undefined) update.name = name;
        if (type !== undefined) update.type = type;
        if (price !== undefined) update.price = price;
        if (description !== undefined) update.description = description;
        if (image !== undefined) update.image = image;

        const result = await Product.findOneAndUpdate(
            { _id: productId, restaurantId },
            update
        );
        return !!result;
    }

    async deleteProductFromRestaurant(restaurantId, productId) {
        const result = await Product.findOneAndDelete({ _id: productId, restaurantId });
        return !!result;
    }


    // -----------------------------
    // --- User Orders Functions ---
    // -----------------------------
    async addOrder(userId, restaurantId, date) {
        const user = await User.findById(userId);
        const restaurant = await Restaurant.findById(restaurantId);

        if (!user || !restaurant) {
            return null;
        }

        const newOrder = await Order.create({
            userId,
            restaurantId,
            date,
            totalPrice: restaurant.deliveryFee || 0
        });
        return newOrder;
    }

    async getOrdersOfUser(userId) {
        const user = await User.findById(userId);
        if (!user) {
            return null;
        }

        return Order.find({ userId }).populate('restaurantId');
    }

    async getOrderOfUser(userId, orderId) {
        return Order.findOne({ _id: orderId, userId }).populate('restaurantId');
    }

    async addOrderItem(userId, orderId, productId, productName, price) {
        const order = await Order.findOne({ _id: orderId, userId });
        if (!order) {
            return false;
        }

        const existingItem = order.items.find(
            item => item.productId.toString() === productId.toString()
        );

        if (existingItem) {
            existingItem.quantity += 1;
            existingItem.itemPrice = existingItem.quantity * existingItem.productPrice;
            order.totalPrice += existingItem.productPrice;
        } else {
            order.items.push({
                productId,
                productName,
                quantity: 1,
                productPrice: price,
                itemPrice: price
            });
            order.totalPrice += price;
        }

        await order.save();
        return true;
    }

    async deleteOrderItem(userId, orderId, productId) {
        const order = await Order.findOne({ _id: orderId, userId });
        if (!order) {
            return false;
        }

        const index = order.items.findIndex(
            item => item.productId.toString() === productId.toString()
        );
        if (index === -1) {
            return false;
        }

        const item = order.items[index];
        order.totalPrice -= item.productPrice;

        if (item.quantity > 1) {
            item.quantity -= 1;
            item.itemPrice = item.quantity * item.productPrice;
        } else {
            order.items.splice(index, 1);
        }

        await order.save();
        return true;
    }

    async deleteOrder(userId, orderId) {
        const result = await Order.findOneAndDelete({ _id: orderId, userId });
        return !!result;
    }


    // -----------------------
    // --- Search Function ---
    // -----------------------
    async search(query) {
        const regex = new RegExp(query, 'i');

        const restaurants = await Restaurant.find({
            $or: [
                { name: { $regex: regex } },
                { description: { $regex: regex } }
            ]
        });

        const products = await Product.find({
            $or: [
                { name: { $regex: regex } },
                { description: { $regex: regex } }
            ]
        }).populate('restaurantId');

        return { restaurants, products };
    }
}


// export a single instance of the MemoryDb class
const dbInstance = new MemoryDb();
module.exports = dbInstance;