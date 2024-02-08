import express from "express";
// import products from '../data/product.js';
// import asyncHandler from "../middleware/asyncHandler.js";
// import Product from "../models/productModel.js";

const router = express.Router();
import {getProducts, getProductsById} from '../controllers/productController.js'

router.route('/').get(getProducts);
router.route('/:id').get(getProductsById);

export default router;