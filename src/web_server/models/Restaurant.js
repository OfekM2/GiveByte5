class Restaurant {
    #id;
    #name;
    #address;
    #phoneNumber;
    #description;
    #category;
    #rating;
    #deliveryFee;
    #image;
    #menu = new Map();

    constructor(id, name, address, phoneNumber, description, category, rating, deliveryFee, image) {
        this.#id = id;
        this.#name = name;
        this.#address = Restaurant.#normalizeLocation(address);
        this.#phoneNumber = phoneNumber;
        this.#description = description;
        this.#category = category;
        this.#rating = rating;
        this.#deliveryFee = deliveryFee;
        this.#image = image;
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

    get id() { return this.#id; }
    get name() { return this.#name; }
    get address() { return this.#address ? { ...this.#address } : null; }
    get phoneNumber() { return this.#phoneNumber; }
    get description() { return this.#description; }
    get category() { return this.#category; }
    get rating() { return this.#rating; }
    get deliveryFee() { return this.#deliveryFee; }
    get image() { return this.#image; }
    get menu() { return Array.from(this.#menu.values()); }

    set name(name) { this.#name = name; }
    set address(address) { this.#address = Restaurant.#normalizeLocation(address); }
    set phoneNumber(phoneNumber) { this.#phoneNumber = phoneNumber; }
    set description(description) { this.#description = description; }
    set category(category) { this.#category = category; }
    set rating(rating) { this.#rating = rating; }
    set deliveryFee(deliveryFee) { this.#deliveryFee = deliveryFee; }
    set image(image) { this.#image = image; }

    getProductFromMenu(productId) {
        return this.#menu.get(productId); 
    }

    addProductToMenu(product) {
        this.#menu.set(product.id, product);
    }
    
    deleteProductFromMenu(productId) {
        this.#menu.delete(productId);
    }

    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            address: this.address,
            phoneNumber: this.#phoneNumber,
            description: this.#description,
            category: this.#category,
            rating: this.#rating,
            deliveryFee: this.#deliveryFee,
            image: this.#image,
            menu: this.menu
        };
    }
}

module.exports = Restaurant;