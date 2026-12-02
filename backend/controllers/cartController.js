
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// GET CART
const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id })
            .populate("items.product");

        if (!cart) {
            cart = { items: [] };
        }

        res.status(200).json({
            message: "Cart fetched successfully!",
            cart
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ADD TO CART
const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = new Cart({
                user: req.user.id,
                items: []
            });
        }

        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        const qty = Number(quantity) || 1;

        if (existingItem) {
            existingItem.quantity += qty;
        } else {
            cart.items.push({
                product: productId,
                quantity: qty
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart successfully!",
            cart
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE QUANTITY
const updateCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        if (quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        item.quantity = Number(quantity);

        await cart.save();

        res.status(200).json({
            message: "Quantity updated successfully!",
            cart
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// REMOVE FROM CART
const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.body;

        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Product removed successfully!",
            cart
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCart,
    removeFromCart
};
