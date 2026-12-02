
const express = require("express");
const router = express.Router();

// MIDDLEWARE
const authMiddleware = require("../middleware/authMiddleware");

// CONTROLLER FUNCTIONS
const {
    placeOrder,
    getMyOrders,
    getAllOrders,
    getSingleOrder,
    cancelOrder,
    updateOrderStatus,
    updatePaymentStatus
} = require("../controllers/orderController");

// PLACE ORDER
router.post("/", authMiddleware, placeOrder);

// GET MY ORDERS
router.get("/my-orders", authMiddleware, getMyOrders);

// GET ALL ORDERS (ADMIN)
router.get("/all", authMiddleware, (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }
    next();
}, getAllOrders);

// UPDATE ORDER STATUS (ADMIN)
router.put("/:id/status", authMiddleware, (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }
    next();
}, updateOrderStatus);

// UPDATE PAYMENT STATUS (ADMIN)
router.put("/:id/payment", authMiddleware, (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }
    next();
}, updatePaymentStatus);

// CANCEL ORDER (USER)
router.put("/:id/cancel", authMiddleware, cancelOrder);

// GET SINGLE ORDER
router.get("/:id", authMiddleware, getSingleOrder);

module.exports = router;
