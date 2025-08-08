import React, { useEffect } from "react";
import "./Sidebar.css";
import { getCart, removeFromCart } from "../data/repository";

export function openSidebar() {
    // Open the sidebar by adjusting its width and main content margin
    document.getElementById("sidebar").style.width = "300px";
    document.getElementById("main").style.marginRight = "300px";
}

function closeSidebar() {
    // Close the sidebar by resetting its width and main content margin
    document.getElementById("sidebar").style.width = "0px";
    document.getElementById("main").style.marginRight = "0px";
}

// We used 'useEffect' to fetch the cart items when the component mounts or when 'email' changes, ensuring the cart is always up-to-date.
const Sidebar = ({ email, cartItems, setCartItems }) => {
    useEffect(() => {
        // Fetch the user's cart when the email changes or the component mounts
        async function fetchCart() {
            try {
                const cart = await getCart(email); // Retrieve cart data from the repository 
                setCartItems(cart.products || []); // Update state with fetched cart items or an empty array
            } catch (error) {
                console.error("Error fetching cart: ", error); // Log any errors that occur during fetching
            }
        }

        if (email) {
            fetchCart(); // Fetch cart items if email is avaliable
        }
    }, [email, setCartItems]); // Dependencies for useEffect: re-run the effect whenever 'email' or 'setCartItems' changes

    // Remove an item from the cart
    const handleRemoveFromCart = async (productId) => {
        try {
            await removeFromCart(email, productId); // Remove the item/product from the cart in the repository
            const updatedCartItems = cartItems.filter(item => item.product_id !== productId); // Filter out the removed item from state
            setCartItems(updatedCartItems); // Update state with the new cart items
        } catch (error) {
            console.error("Error removing item from cart:", error); // Log any errors that occur during removal
        }
    };

    // Handle the checkout process
    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty!"); // Alert the user if the cart is empty
            return;
        }

        alert("Transferring you now..."); // Notify user of the checkout process initiation

        setTimeout(() => {
            window.location.href = "/Checkout"; // Redirect to the Checkout page after a delay
        }, 1000);
    }

    return (
        <div id='sidebar' className="sidebar">
            <div className="cart-header">
                <h2>Cart</h2>
                <button id="closeCart" onClick={closeSidebar}>Close</button>
            </div>
            {cartItems.length === 0 ? (
                <p>Your cart is currently empty</p>
            ) : (
                <ul className="cart-items">
                    {cartItems.map(item => (
                        <li key={item.product_id} className="cart-item">
                            <img src={`/images/${item.image_url}`} alt={item.name} className="cart-item-image" />
                            <div className="cart-item-details">
                            <p>{item.name} (x{item.cart_product.quantity})</p>
                            <button onClick={() => handleRemoveFromCart(item.product_id)} className="remove-button">Remove</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {cartItems.length > 0 && <button className="checkout-button" onClick={handleCheckout}>Checkout</button>}
        </div>
    );
};

export default Sidebar;