
const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
    getSingleProduct,
    searchProducts
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");
const { adminMiddleware } = require("../middleware/authMiddleware");

// ADD PRODUCT (ADMIN ONLY)
router.post("/", authMiddleware, adminMiddleware, addProduct);

// GET ALL PRODUCTS (PUBLIC)
router.get("/", getProducts);

// SEARCH PRODUCTS (PUBLIC)
router.get("/search", searchProducts);

// UPDATE PRODUCT (ADMIN ONLY)
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);

// DELETE PRODUCT (ADMIN ONLY)
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);

// GET SINGLE PRODUCT (PUBLIC)
router.get("/:id", getSingleProduct);

module.exports = router;
