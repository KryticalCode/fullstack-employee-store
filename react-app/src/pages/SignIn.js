import "./SignIn.css";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyUser, setUser } from "../data/repository";

// User sign-in functionality
// Path: src/pages/SignUp.js

const SignIn = ({ logInUser }) => {
    // Set field to an empty string to start off with
    const [fields, setFields] = useState({ email: "", password: "" });
    const [signInSuccess, setSignInSuccess] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFields({ ...fields, [name]: value});
    };

    const handleSubmit = async(event) => {
        event.preventDefault();
        const user = await verifyUser(fields.email, fields.password);
        if (user) {
            logInUser(user.email);
            setSignInSuccess(true);
            setUser(user);
            navigate("/");
            setTimeout(() => {
                 // Navigate to the landing page
                // navigate("/UserProfile");
            }, 500);
        } else {
            alert("Invalid email and/or password, please try again.");
        }
    };

    // onSubmit {handleSignIn}
    return (
        <div className="signin-container">
            <h1>Sign In</h1>
            <form onSubmit={handleSubmit} className="signin-form">
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleInputChange}
                    ></input>
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleInputChange}
                        autoComplete="password"
                    ></input>
                </div>
                <div>
                    <button type="submit">Sign In</button>
                </div>
            </form>

            {signInSuccess && (
                <div className="msg">
                    <p>Sign In Successful!</p>
                </div>
            )}
        </div>
    );
};

export default SignIn;