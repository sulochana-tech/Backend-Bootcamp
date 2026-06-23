import express from "express"
import { createProduct, deleteProduct, getProduct, updateProduct } from "../controllers/product.Controller.js";


export const productRouter=express.Router();

productRouter.post('/',createProduct);
productRouter.put('/update/:apple',updateProduct);
productRouter.delete('/:remove',deleteProduct);
productRouter.get('/',getProduct);
