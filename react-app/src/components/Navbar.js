import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import Sidebar, {openSidebar} from "./Sidebar";

const Navbar = ({ isLoggedIn, logOutUser }) => {
    
    return (
        <nav>
            <ul id='navbar-grad'>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/SpecialDeals">Special Deals</Link>
                </li>
                {isLoggedIn ? (
                    <>
                        <li>
                            <Link to="/UserProfile">Profile</Link>
                        </li>
                        <li>
                             <Link to="/" onClick={logOutUser}>Sign Out</Link>
                        </li>
                        <div id='open-cart'>
                            <img id='cart-icon' src={'/images/shopping_cart.png'} />
                            <button id="cart-button" onClick={openSidebar}><u>Cart</u></button>
                        </div>
                    </>
                ) : (
                    <>
                        <li>
                            <Link to="/SignIn">Sign In</Link>
                        </li>
                        <li>
                            <Link to="SignUp">Sign Up</Link>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;
