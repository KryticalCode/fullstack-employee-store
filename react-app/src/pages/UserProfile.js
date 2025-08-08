import {useEffect, useState} from 'react';
import './UserProfile.css';
import React from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp"
import { getUser, setUser, updateUser, deleteUser, removeUser } from "../data/repository";

const UserProfile = ({ logOutUser }) => {
    const [fields, setFields] = useState({ first_name: "", last_name: "", email: "", password: "" });
    const [isEditing, setIsEditing] = useState(false); // Track whether we are in edit mode
    const navigate = useNavigate();

    useEffect(() => {
        const user = getUser();
        if (user) {
            setFields({ first_name: user.first_name, last_name: user.last_name, email: user.email, password: "" });
        }
    }, []);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFields((prevFields) => ({
            ...prevFields,
            [name]: value,
        }));
    };

   // let userData = JSON.parse(localStorage.getItem('userData'));

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!isPasswordStrong(fields.password) && fields.password !== "") {
            alert("Password must be at least 8 characters long, and contain at least one uppercase letter, one lowercase letter, one number, and one special character. Please try again.");
        } else {
            const user = getUser();
            try {
                const updatedUser = await updateUser(user.email, {
                    first_name: fields.first_name,
                    last_name: fields.last_name,
                    email: fields.email,
                    password: fields.password,
                });
                setIsEditing(false);
                setFields({...fields, password: "" });
                setUser(updatedUser); // Update local storage with new user details \ debug with print statement?
                alert("User details have been updated");
                } catch (error) {
                    console.error("Error updating user:" , error);
                    alert("An error occured while updating the user. Please try again.");
                }
            }
    };

    const isPasswordStrong = (password) => {
        // Password must be at least 8 characters long
        // Password must contain at least one number
        // Password must contain at least one uppercase letter
        // Password must contain at least one lowercase letter
        // Password must contain at least one special character
        return password.length >= 8 && /\d/.test(password) && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[!@#$%^&*]/.test(password);
    };

    // changed to handleDeleteUser to avoid conflict with deleteUser function from repository.js
    const handleDeleteUser = async () => {
        if (window.confirm("Are you sure you want to delete your user profile? This action is irreversible.")) {
            alert("User profile deleted");

        try {
            const user = getUser();
            await deleteUser(user.email);
            removeUser();
            logOutUser();
            navigate("/");
            alert("User Profile Deleted");
        } catch (error) {
            console.error("Error deleting user profile:", error);
            alert("Error has occured while deleting the user. Please try again.");
        }
    }
};

    return (
        <div className="profile-container">
            <h1>User Profile</h1>
            <form className="profile-form" onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="first_name">First Name: </label>
                    <input 
                    type="text" 
                    name="first_name" 
                    id="first_name"
                    value={fields.first_name}
                    required onChange={handleInputChange}
                    readOnly={!isEditing}
                    />
                </div>
                <div>
                    <label htmlFor="last_name">Last Name: </label>
                    <input 
                    type="text" 
                    name="last_name" 
                    id="last_name"
                    value={fields.last_name}
                    required onChange={handleInputChange}
                    readOnly={!isEditing}
                    />
                </div>
                <div>
                    <label htmlFor="email">Email: </label>
                    <input 
                    type="email" 
                    name="email" 
                    id="email"
                    value={fields.email}
                    required onChange={handleInputChange}
                    readOnly={!isEditing}
                    />
                </div>
                <div>
                    <label htmlFor="password">Password: </label>
                    <input 
                    type="password" 
                    name="password" 
                    id="password"
                    value={fields.password}
                    required onChange={handleInputChange}
                    readOnly={!isEditing}
                    />
                </div>
                <div>
                    <button type="button" onClick={() => setIsEditing(true)}>Edit User Profile</button>
                    <button id="savebtn" type="submit" disabled={!isEditing}>Save Changes</button>
                </div>
                <hr />
                <div>
                    <button type="button" id="delete" onClick={handleDeleteUser}>Delete Profile</button>
                </div>
            </form>
        </div>

    );
};

export default UserProfile