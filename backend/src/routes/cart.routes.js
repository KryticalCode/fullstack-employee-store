module.exports = (express, app) => {
    const controller = require("../controllers/cart.controller.js"); // Import the cart controller
    const router = express.Router(); // Create a new router object/instance

    // Get all carts
    router.get('/', controller.getAllCarts);
    // Get cart by user email (id)
    router.get('/:userEmail', controller.getCartByUser);
    // Add product to cart
    router.post('/:userEmail/add', controller.addToCart);
    // Remove product from cart
    router.delete('/:userEmail/remove/:productId', controller.removeFromCart);
    // Checkout process for cart
    router.post('/:userEmail/checkout', controller.checkout);
    // Use the router object to define the cart routes
    app.use('/api/carts', router);
};