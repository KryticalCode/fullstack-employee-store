import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";
import { createUser, setUser } from "../data/repository";

// User sign-up functionality

const SignUp = ({ logInUser }) => {
    const [fields, setFields] = useState({ email: "", password: "", first_name: "", last_name: "" });
    const navigate = useNavigate();

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFields({ ...fields, [name]: value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const user = await createUser(fields);
            if (user) {
                alert("Hello, " + user.email + "! You have successfully created an acount, redirecting you now...");
                logInUser(user.email); // Automatically log in the user
                setUser(user); // Store the user in local storage
                navigate("/"); // Navigate to the landing page
            } else {
                alert("Error creating user, please try again");
            }
        } catch (error) {
            console.error("Error creating user:", error.response ? error.response.data : error.message);
            alert("An error occurred while creating the user. Please try again.");
        }
    };

    return (
        <div className="signup-container">
            <h1>Sign Up</h1>
            <form onSubmit={handleSubmit} className="signup-form">
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="e.g. BenSmith@gmail.com"
                        required
                        onChange={handleInputChange}
                        value={fields.email}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Password (min 8 characters)"
                        required
                        onChange={handleInputChange}
                        value={fields.password}
                    />
                </div>
                <div>
                    <label htmlFor="first_name">First Name:</label>
                    <input
                        type="text"
                        id="first_name"
                        name="first_name"
                        placeholder="e.g. Ben"
                        required
                        onChange={handleInputChange}
                        value={fields.first_name}
                    />
                </div>
                <div>
                    <label htmlFor="last_name">Last Name:</label>
                    <input
                        type="text"
                        id="last_name"
                        name="last_name"
                        placeholder="e.g. Smith"
                        required
                        onChange={handleInputChange}
                        value={fields.last_name}
                    />
                </div>
                <div>
                    <button type="submit">Sign Up</button>
                </div>
            </form>
        </div>
    );
};

export default SignUp;
