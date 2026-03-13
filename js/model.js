export const PRODUCT_KEY = "products";

export class Product {
    constructor(name, desc, image, price) {
        this.name = name;
        this.desc = desc;
        this.image = image;
        this.price = price;
    }
}