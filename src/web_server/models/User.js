class User {
    #id;
    #username;
    #password;
    #orders = new Map(); // Map of orderId to Order
    #name;
    #phoneNumber;
    #email;
    #address;
    #image;
    #role;

    constructor(id, username, password, name, phoneNumber, email, address, image, role) {
        this.#id = id;
        this.#username = username;
        this.#password = password;
        this.#name = name;
        this.#phoneNumber = phoneNumber;
        this.#email = email;
        this.#address = User.#normalizeLocation(address);
        this.#image = image;
        this.#role = role || 'customer';
    }

    static #normalizeLocation(address) {
        if (!address || typeof address !== 'object') {
            return null;
        }

        const x = Number(address.x);
        const y = Number(address.y);

        if (Number.isNaN(x) || Number.isNaN(y)) {
            return null;
        }

        return { x, y };
    }

    //get fucntions
    get id() {
        return this.#id;
    }
    
    get username() {
        return this.#username;
    }

    get password() {
        return this.#password;
    }
    
    get name() {
        return this.#name;
    }

    get phoneNumber() {
        return this.#phoneNumber;
    }

    get email() {
        return this.#email;
    }

    get address() {
        return this.#address ? { ...this.#address } : null;
    }

    get image() {
        return this.#image;
    }

    get role() {
        return this.#role;
    }

    getOrderByID(id) {
        return this.#orders.get(id);
    }   

    get orders() {
        return Array.from(this.#orders.values());
    }

    //set functions
    set username(username) {
        this.#username = username;
    }

    set password(password) {
        this.#password = password;
    }

    set name(name) {
        this.#name = name;
    }
    
    set phoneNumber(phoneNumber) {
        this.#phoneNumber = phoneNumber;
    }

    set email(email) {
        this.#email = email;
    }
    
    set address(address) {
        this.#address = User.#normalizeLocation(address);
    }

    set image(image) {
        this.#image = image;
    }

    set role(role) {
        this.#role = role;
    }

    addNewOrder(order) {
        this.#orders.set(order.id, order);
    }

    deleteOrder(orderId) {
        return this.#orders.delete(orderId);
    }

    toJSON() {
        return {
            id: this.#id,
            username: this.#username,
            name: this.#name,
            phoneNumber: this.#phoneNumber,
            email: this.#email,
            address: this.address,
            image: this.#image,
            role: this.#role,
            orders: this.orders
        };
    }
}

module.exports = User;