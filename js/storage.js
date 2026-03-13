// import { PRODUCT_KEY } from "./model.js";
import $ from "https://code.jquery.com/jquery-4.0.0.module.min.js";

export async function getProducts() {
      const productList = await $.get("https://69b3a6e9e224ec066bdcac5f.mockapi.io/webapi/products");
    return productList || [];
}

export async function getProductById(id) {
    const product= await $.get(`https://69b3a6e9e224ec066bdcac5f.mockapi.io/webapi/products/${id}`);
    console.log("fetch edit product:",product);
    return product || [];
}
