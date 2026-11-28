let products = require("../data/products");

// GET ALL PRODUCTS
exports.getAllProducts = (req, res) => {
    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
};

// GET PRODUCT BY ID
exports.getProductById = (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
};

// ADD PRODUCT
exports.addProduct = (req, res) => {
    const { name, price } = req.body;

    if (!name || typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Valid name and price are required"
        });
    }

    const newProduct = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        data: newProduct
    });
};

// UPDATE PRODUCT
exports.updateProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price } = req.body;

    if (
        (name !== undefined &&
         (typeof name !== "string" || !name.trim())) ||
        (price !== undefined &&
         (typeof price !== "number" || price <= 0)) ||
        (name === undefined && price === undefined)
    ) {
        return res.status(400).json({
            message: "Provide a valid name or price"
        });
    }

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;

    res.status(200).json({
        message: "Product updated successfully",
        data: product
    });
};

// DELETE PRODUCT
exports.deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully"
    });
};