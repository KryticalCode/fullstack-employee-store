// Displays special deals offered by the company/website
import React, {useEffect, useState} from 'react';
import "./SpecialDeals.css";
import {getProducts, getSpecials, getStandards, findUser, addToCart, getCart} from "../data/repository";
import {Link, redirect, useNavigate} from "react-router-dom";

const SpecialDeals = ({ email, isLoggedIn, setCartItems }) => {
    const [standards, setStandards] = useState([]);
    const [specials, setSpecials] = useState([]);   
    const navigate = useNavigate();

    function navProductDetails(productID) {
        return navigate('/Product', { state: {productID} })
    }

    useEffect(() => {
        async function fetchStandards() {
            try {
                const standards = await getStandards();
                setStandards(standards);
            }
            catch (err) {
                console.log(err);
            }
        }

        async function fetchSpecials() {
            try {
                const specials = await getSpecials();
                setSpecials(specials);
            }
            catch (err) {
                console.log(err);
            }
        }

        fetchStandards();
        fetchSpecials();
    }, []);

    async function handleAddToCart(productID, quantity) {
        if (!isLoggedIn) {
            alert("Please sign in/create an account first to add items to your cart.");
            return;
        }

        try {
            const quantityInt = parseInt(quantity, 10); // Ensure quantity is treated as an integer
            await addToCart(email, productID, quantityInt);
            alert("Item added to cart!");
            const updatedCart = await getCart(email);
            setCartItems(updatedCart.products);
        } catch (error) {
            console.error("Error adding item to cart: ", error);
            alert("Failed to add item to the cart");
        }
    }
    
    function calculateSpecialPrice(productPrice, percentOff) {
        if (percentOff < 0) {
            return productPrice;
        }
        return (productPrice * (1 - percentOff/100));
    }

    function displayStandards() {
        return standards.map((product) => (
            <div className='specials-product' key={product.product_id}>
                <div className='specials-image'>
                    <img src={'/images/' + product.image_url} />
                </div>
                <div className='specials-details'>
                    <p className='specials-title'>{product.name}</p>
                    <p className='specials-price'>${parseFloat(product.price).toFixed(2)}</p>
                </div>
                <div className='specials-interactive'>
                    <button className='specials-details' onClick={() => navProductDetails(product.product_id)}>View Details</button>
                    <div className='add-product-cart'>
                        <p>Quantity:</p>
                        <input type='number' step='1' min='1' defaultValue='1' id={`quantity-${product.product_id}`} />
                        <button onClick={() => handleAddToCart(product.product_id, document.getElementById(`quantity-${product.product_id}`).value)}>Add to Cart</button>
                    </div>
                </div>
            </div>
        ));
    }

    function displaySpecials() {
        return specials.map((product) => (
            <div className='specials-product' key={product.product_id}>
                <div className='specials-image'>
                    <img src={'/images/' + product.image_url} />
                </div>
                <div className='specials-details'>
                    <p className='specials-title'>{product.name}</p>
                    <p className='specials-price'><s>${parseFloat(product.price).toFixed(2)}</s> | ${calculateSpecialPrice(product.price, product.discounted_percent).toFixed(2)}</p>
                </div>
                <div className='specials-interactive'>
                    <button className='specials-details' onClick={() => navProductDetails(product.product_id)}>View Details</button>
                    <div className='add-product-cart'>
                        <p>Quantity:</p>
                        <input type='number' step='1' min='1' defaultValue='1' id={`quantity-special-${product.product_id}`} />
                        <button onClick={() => handleAddToCart(product.product_id, document.getElementById(`quantity-special-${product.product_id}`).value)}>Add to Cart</button>
                    </div>
                </div>
            </div>
        ));
    }
    
    return (
        <div>
            <h2> Standard Products</h2>
            <hr></hr>
            <div id="standards" className="specials-container" data-testid="standards">{displayStandards()}</div>

            <h2>Weekly Specials</h2>
            <hr></hr>
            <div id="specials" className="specials-container" data-testid="specials">{displaySpecials()}</div>
        </div>
    )
}

export default SpecialDeals;
