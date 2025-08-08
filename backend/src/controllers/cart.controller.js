const db = require ('../database')
const Cart = db.cart;
const Product = db.product;
const CartProduct = db.cart_product;

// Get all carts
exports.getAllCarts = async (req, res) => {
    try {
        const carts = await Cart.findAll();
        res.status(200).json(carts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get cart by user email (id) 
exports.getCartByUser = async (req, res) => {
    try {
        const userEmail = req.params.userEmail;
        const cart = await Cart.findOne({
            where: { userEmail },
            include: {
                model: Product,
                through: { attributes: ['quantity'] },
            },
        });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addToCart = async (req, res) => {
    try {
        const userEmail = req.params.userEmail;
        const { product_id, quantity } = req.body;
        // Comment out as necessary
        console.log("Request Body:", req.body); // Logging for request body
        console.log("User Email:", userEmail); // Logging user email
        console.log("Product ID:", product_id); // Logging product ID

        // Validate request body
        if (!product_id || !quantity) {
            return res.status(400).json({ message: "Product ID and quantity are required" });
        }

        // Find the user's cart
        const cart = await Cart.findOne({ where: { userEmail } });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        // Find the product
        const product = await Product.findByPk(product_id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Add the product to the cart
        const [cartProduct, created] = await CartProduct.findOrCreate({
            where: {
                cart_id: cart.id,
                product_id: product.product_id
            },
            defaults: {
                quantity: quantity || 1
            }
        });

        if (!created) {
            // If the product already exists in the cart, update the quantity
            cartProduct.quantity += quantity;
            await cartProduct.save();
        }

        res.status(200).json(cartProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Remove product from cart
exports.removeFromCart = async (req, res) => {
    const { userEmail, productId } = req.params;
    try {
        const cart = await Cart.findOne({ where: { userEmail }});
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found'});
        }
        await CartProduct.destroy({
            where: {
                cart_id: cart.id,
                product_id: productId
            }
        });
        res.status(200).json( { message: "Product removed from cart"});
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};

// Checkout cart (then remove all products from cart)
exports.checkout = async (req, res) => {
    const { userEmail } = req.params;
    try {
        const cart = await Cart.findOne({ where: { userEmail }});
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found'});
        }
        await CartProduct.destroy({ where: { cart_id: cart.id }});
        res.status(200).json({ message: 'Checkout Successful!' });
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};

//-----------------TESTING-----------------

// Add to cart v2 with error checking
/*
exports.addToCart = async (req, res) => {
    try {
        const userEmail = req.params.userEmail;
        const { product_id, quantity } = req.body;

        // Validate request body
        if (!product_id || !quantity) {
            return res.status(400).json({ message: "Product ID and quantity are required" });
        }

        // Find the user's cart
        const cart = await Cart.findOne({ where: { userEmail } });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        // Find the product
        const product = await Product.findByPk(product_id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Add the product to the cart
        const [cartProduct, created] = await CartProduct.findOrCreate({
            where: {
                cart_id: cart.id,
                product_id: product.id
            },
            defaults: {
                quantity: quantity || 1
            }
        });

        if (!created) {
            // If the product already exists in the cart, update the quantity
            cartProduct.quantity += quantity;
            await cartProduct.save();
        }

        res.status(200).json(cartProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
*/

// Add product to cart
/*
exports.addToCart = async (req, res) => {
    const { userEmail } = req.params;
    const { productId, quantity } = req.body;
    try {
        const cart = await Cart.findOne({ where: { userEmail }});
        if (!cart) {
            return res.status(400).json({ message: 'Cart not found'});
        }
        const cartProduct = await CartProduct.create({
            cart_id: cart.id,
            product_id: productId,
            quantity
        });
        res.status(201).json(cartProduct);
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
};
*/