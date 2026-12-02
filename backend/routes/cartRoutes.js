
const express = require("express");
const router = express.Router();

const {
    addToCart,
    getCart,
    updateCart,
    removeFromCart
} = require("../controllers/cartController");

const authMiddleware = require("../middleware/authMiddleware");

// ADD TO CART
router.post("/", authMiddleware, addToCart);

// GET CART
router.get("/", authMiddleware, getCart);

// UPDATE CART QUANTITY
router.put("/update", authMiddleware, updateCart);

// REMOVE PRODUCT FROM CART
router.delete("/remove", authMiddleware, removeFromCart);

module.exports = router;
