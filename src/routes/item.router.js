import express from "express";
import { category, getProduct, getProductByMatch, getProductBysortandlimit, groupProductbyCategory, product } from "../controller/item.controller.js";


const router = express.Router();

router.post("/create-category", category);
router.post("/create-product", product);
router.get("/allproduct", getProduct);
router.get("/product/match/:firstName", getProductByMatch);
router.get("/product/group", groupProductbyCategory);
router.get("/product/:limit", getProductBysortandlimit);


export default router;