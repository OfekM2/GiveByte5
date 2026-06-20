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
    #users;
    #restaurants;
    #userIdCounter;
    #restaurantIdCounter;
    #productIdCounter;
    #orderIdCounter;

    constructor() {
        this.#users = new Map();
        this.#restaurants = new Map();
        this.#userIdCounter = 1;
        this.#restaurantIdCounter = 1;
        this.#productIdCounter = 1;
        this.#orderIdCounter = 1;
    }


    // -----------------------
    // --- Users Functions ---
    // -----------------------
    addUser(username, password, name, phoneNumber, email, address, image, role) {
        const newUser = new User(this.#userIdCounter++, username, password, name, phoneNumber, email, normalizeLocation(address), image, role);
        this.#users.set(newUser.id, newUser);
        return newUser;
    }

    getUserById(id) {
        return this.#users.get(id);
    }

    getUserByUsername(username) {
        const userNamesArray = Array.from(this.#users.values());
        return userNamesArray.find(user => user.username === username);
    }

    getAllUsers() {
        return Array.from(this.#users.values());
    }

    // -----------------------------
    // --- Restaurants Functions ---
    // -----------------------------
    addRestaurant(name, address, phoneNumber, description, category, rating, deliveryFee, image) {
        const newRestaurant = new Restaurant(this.#restaurantIdCounter++, name, normalizeLocation(address), phoneNumber, description, category, rating, deliveryFee, image);
        this.#restaurants.set(newRestaurant.id, newRestaurant);
        return newRestaurant;
    }

    getRestaurantById(id) {
        return this.#restaurants.get(id);
    }

    getAllRestaurants() {
        return Array.from(this.#restaurants.values());
    }

    updateRestaurant(id, name, address, phoneNumber, description) {
        const restaurant = this.#restaurants.get(id);
        
        // validation checks for partial update
        if (!restaurant) {
            return false;
        }
        if (name !== undefined) {
            restaurant.name = name;
        }
        if (address !== undefined) {
            restaurant.address = normalizeLocation(address);
        }
        if (phoneNumber !== undefined) {
            restaurant.phoneNumber = phoneNumber;
        }
        if (description !== undefined) {
            restaurant.description = description;
        }

        return true;
    }

    deleteRestaurant(id) {
        return this.#restaurants.delete(id);
    }

    addProductToRestaurant(restaurantId, name, type, price, description, image) {
        const restaurant = this.#restaurants.get(restaurantId);
        
        if (!restaurant) {
            return null;
        }

        const newProduct = new Product(this.#productIdCounter++, name, type, price, description, image);
        
        restaurant.addProductToMenu(newProduct);
        return newProduct;
    }

    
    // -------------------------------------
    // --- Restaurant Products Functions ---
    // -------------------------------------
    getAllProductsOfRestaurant(restaurantId) {
        const restaurant = this.#restaurants.get(restaurantId);
        if (!restaurant) {
            return null;
        }
        
        return restaurant.menu;
    }

    getProductFromRestaurant(restaurantId, productId) {
        const restaurant = this.getRestaurantById(restaurantId);
        if (!restaurant) {
            return null;
        }
        return restaurant.getProductFromMenu(productId);
    }

    updateProductInRestaurant(restaurantId, productId, name, type, price, description, image) {
        const restaurant = this.getRestaurantById(restaurantId);
        if (!restaurant) {
            return false;
        }
        
        const product = restaurant.getProductFromMenu(productId);
        if (!product) {
            return false;
        }

        // validation checks for partial update
        if (name !== undefined) {
            product.name = name;
        }
        if (type !== undefined) {
            product.type = type;
        }
        if (price !== undefined) {
            product.price = price;
        }
        if (description !== undefined) {
            product.description = description;
        }
        if (image !== undefined) {
            product.image = image;
        }

        return true;
    }

    deleteProductFromRestaurant(restaurantId, productId) {
        const restaurant = this.getRestaurantById(restaurantId);
        if (!restaurant) {
            return false;
        }
        
        // Verify that the product exists 
        if (!restaurant.getProductFromMenu(productId)) {
            return false;
        }

        restaurant.deleteProductFromMenu(productId);
        return true;
    }
    

    // -----------------------------
    // --- User Orders Functions ---
    // -----------------------------
    addOrder(userId, restaurantId, date) {
        const user = this.getUserById(userId);
        const restaurant = this.getRestaurantById(restaurantId);
        
        if (!user || !restaurant) {
            return null;
        }

        const newOrder = new Order(
            this.#orderIdCounter++,
            userId,
            restaurantId,
            date,
            restaurant.deliveryFee
        );

        user.addNewOrder(newOrder);
        return newOrder;
    }

    getOrdersOfUser(userId) {
        const user = this.getUserById(userId);
        
        if (!user) {
            return null;
        }
        
        return user.orders;
    }

    getOrderOfUser(userId, orderId) {
        const user = this.getUserById(userId);
        
        if (!user) {
            return null;
        }
        
        return user.getOrderByID(orderId);
    }

    addOrderItem(userId, orderId, productId, productName, price) {
        const order = this.getOrderOfUser(userId, orderId);
        
        if (!order) {
            return false;
        }

        order.addItem(productId, productName, price);
        return true;
    }

    deleteOrderItem(userId, orderId, productId) {
        const order = this.getOrderOfUser(userId, orderId);
        
        if (!order) {
            return false;
        }

        order.deleteItem(productId);
        return true;
    }

    deleteOrder(userId, orderId) {
        const user = this.getUserById(userId);
        if (!user) {
            return false;
        }
        
        if (!user.getOrderByID(orderId)) {
             return false;
        }
        
        user.deleteOrder(orderId);
        return true;
    }


    // -----------------------
    // --- Search Function ---
    // -----------------------
    search(query) {
        const results = {
            restaurants: [],
            products: []
        };

        const allRestaurants = this.getAllRestaurants();

        for (const restaurant of allRestaurants) {
            if (restaurant.name.includes(query) || 
               (restaurant.description && restaurant.description.includes(query))) {
                results.restaurants.push(restaurant);
            }

            const products = restaurant.menu;
            for (const product of products) {
                if (product.name.includes(query) || 
                   (product.description && product.description.includes(query))) {
                    results.products.push({ ...product, restaurantId: restaurant.id });                
                }
            }
        }

        return results;
    }
}


// export a single instance of the MemoryDb class
const dbInstance = new MemoryDb();
module.exports = dbInstance;