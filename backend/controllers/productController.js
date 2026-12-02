
const Product = require("../models/Product");

// ADD PRODUCT
const addProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            image,
            stock
        } = req.body;

        if (!name || !description || price === undefined || !category) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            image,
            stock
        });

        res.status(201).json({
            message: "Product added successfully!",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL PRODUCTS + FILTER + SORT + PAGINATION
const getProducts = async (req, res) => {
    try {
        const {
            category,
            sort,
            page = 1,
            limit = 5
        } = req.query;

        let filter = {};

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        let sortOption = {};

        if (sort === "low") {
            sortOption.price = 1;
        }
        else if (sort === "high") {
            sortOption.price = -1;
        }
        else if (sort === "newest") {
            sortOption.createdAt = -1;
        }

        const currentPage = Math.max(1, parseInt(page) || 1);

        const perPage = Math.min(
            50,
            Math.max(1, parseInt(limit) || 5)
        );

        const skip = (currentPage - 1) * perPage;

        const totalProducts = await Product.countDocuments(filter);

        const products = await Product.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(perPage);

        res.status(200).json({
            message: "Products fetched successfully",
            totalProducts,
            currentPage,
            totalPages: Math.ceil(totalProducts / perPage),
            products
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE PRODUCT
const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully!",
            product: updatedProduct
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE PRODUCT
const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE PRODUCT
const getSingleProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product fetched successfully!",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// SEARCH PRODUCTS
const searchProducts = async (req, res) => {
    try {
        const { search } = req.query;

        if (!search) {
            return res.status(400).json({
                message: "Please enter product name to search"
            });
        }

        const products = await Product.find({
            name: {
                $regex: search,
                $options: "i"
            }
        });

        res.status(200).json({
            message: "Search results fetched successfully",
            count: products.length,
            products
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// EXPORT ALL FUNCTIONS
module.exports = {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
    getSingleProduct,
    searchProducts
};
