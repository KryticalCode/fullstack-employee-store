import React from 'react';
import { useLocation } from 'react-router-dom';
import './Summary.css';

const Summary = () => {
    const location = useLocation();
    const { cartItems } = location.state || { cartItems: [] };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + ((item.price * (1 - item.discounted_percent/100)) * item.cart_product.quantity), 0).toFixed(2);
    };

    return (
        <div className='summary'>
            <div className="summary-container">
                <h2>Order Summary</h2>
                <ul>
                    {cartItems.map(item => (
                        <li className='item' key={item.product_id}>
                            {item.name} (x{item.cart_product.quantity}) - ${(item.price * (1 - item.discounted_percent/100)) * item.cart_product.quantity}
                        </li>
                    ))}
                </ul>
                <hr />
                <h3>Total: ${calculateTotal()}</h3>
            </div>
        </div>

    );
};

export default Summary;