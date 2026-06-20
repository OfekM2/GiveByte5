class Item {
    constructor(productId, productName, quantity, productPrice) {
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
        this.productPrice = productPrice;
        this.itemPrice = quantity * productPrice;
    }
}

class Order {
    #id;
    #userId;
    #restaurantId;
    #date;
    #items = [];
    #totalPrice = 0;
    
    constructor(id, userId, restaurantId, date, deliveryFee = 0) {
        this.#id = id;
        this.#userId = userId;
        this.#restaurantId = restaurantId;
        this.#date = date;
        this.#totalPrice = deliveryFee;
    }

    get id() {
        return this.#id;
    }
    
    get userId() {
        return this.#userId;
    }
    
    get restaurantId() {
        return this.#restaurantId;
    }

    get totalPrice() {
        return this.#totalPrice;
    }

    get date() {
        return this.#date;
    }

    get items() {
        return this.#items;
    }

    get numberOfItems() {
        return this.#items.length;
    }

    addItem(productId, productName, price) { 
        const existingItem = this.#items.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += 1;
            existingItem.itemPrice = existingItem.quantity * existingItem.productPrice;
            this.#totalPrice += existingItem.productPrice;
        } else {
            const newItem = new Item(productId, productName, 1, price);
            this.#items.push(newItem);
            this.#totalPrice += newItem.itemPrice;
        }
    }

    deleteItem(productId) {
        const index = this.#items.findIndex(item => item.productId === productId);
        if (index === -1) {
            return;
        }

        const item = this.#items[index];

        this.#totalPrice -= item.productPrice;

        if (item.quantity > 1) {
            item.quantity -= 1;
            item.itemPrice = item.quantity * item.productPrice;
        } else {
            this.#items.splice(index, 1);
        }
    }

    toJSON() {
        return {
            id: this.#id,
            userId: this.#userId,
            restaurantId: this.#restaurantId,
            date: this.#date,
            items: this.#items,
            totalPrice: this.#totalPrice
        };
    }
}

module.exports = Order;