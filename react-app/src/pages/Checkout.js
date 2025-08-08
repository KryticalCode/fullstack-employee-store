import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Checkout.css';
import { getCart, checkoutCart } from '../data/repository';
import {openSidebar} from "../components/Sidebar";

const Checkout = ({ email, setCartItems }) => {
    const [cardNumber, setCardNumber] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [error, setError] = useState("");
    const [cartItemsLocal, setCartItemsLocal] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchCart() {
            try {
                const cart = await getCart(email);
                setCartItemsLocal(cart.products || []);
            } catch (error) {
                console.error("Error fetching cart:", error);
            }
        }

        if (email) {
            fetchCart();
        }
        openSidebar();
    }, [email]);

    const handlePurchase = async () => {
        if (!validateCard(cardNumber)) {
            setError("Invalid card number");
            return;
        }
        if (!validateExpiryDate(expiryDate)) {
            setError("Invalid expiry date");
            return;
        }

        try {
            await checkoutCart(email);
            // Pass the cartItems state to the Summary page before clearing it
            navigate('/Summary', { state: { cartItems: cartItemsLocal } });
            setCartItems([]); // Clear the cartItems state in the parent component
        } catch (error) {
            console.error("Error during checkout:", error);
            setError("Error processing your purchase. Please try again.");
            return;
        }
    };

    const validateCard = (number) => {
        const regex = /^\d{16}$/;
        return regex.test(number);
    };

    const validateExpiryDate = (date) => {
        const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
        return regex.test(date);
    };

    const calculateTotal = () => {
        return cartItemsLocal.reduce((total, item) => total + ((item.price * (1 - item.discounted_percent/100)) * item.cart_product.quantity), 0).toFixed(2);
    };

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            {error && <p className="error">{error}</p>}
            <div className="form-group">
                <label>Credit Card Number</label>
                <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    maxLength="16"
                />
                <label>Expiry Date (MM/YY)</label>
                <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    maxLength="5"
                />
            </div>
            <h3>Total: ${calculateTotal()}</h3>
            <button onClick={handlePurchase}>Confirm Purchase</button>
        </div>
    );
};

export default Checkout;