class Product {
    #id;
    #name;
    #type;
    #price;
    #description;
    #image;

    constructor(id, name, type, price, description, image) {
        this.#id = id;
        this.#name = name;
        this.#type = type;
        this.#price = price;
        this.#description = description;
        this.#image = image;
    }

    get id() {
        return this.#id;
    }

    get name() {
        return this.#name;
    }

    get type() {
        return this.#type;
    }

    get price() {
        return this.#price;
    }
    
    get description() {
        return this.#description;
    }

    get image() {
        return this.#image;
    }

    set name(name) {
        this.#name = name;
    }
    
    set type(type) {
        this.#type = type;
    }

    set price(price) {
        this.#price = price;
    }

    set description(description) {
        this.#description = description;
    }

    set image(image) {
        this.#image = image;
    }

    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            type: this.#type,
            price: this.#price,
            description: this.#description,
            image: this.#image
        };
    }
}

module.exports = Product;