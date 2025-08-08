import './App.css';
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import Navbar from "./components/Navbar";
import SignUp from "./pages/SignUp";
import SpecialDeals from "./pages/SpecialDeals";
import AboutUs from "./pages/AboutUs";
import SignIn from "./pages/SignIn";
import UserProfile from "./pages/UserProfile";
import Sidebar from "./components/Sidebar";
import { getUser, removeUser, getCart } from "./data/repository";
import Product from "./pages/Product";
import Checkout from "./pages/Checkout";
import Summary from './pages/Summary';

function App() {
  const [email, setEmail] = useState(null); // State to store user email
  const [isLoggedIn, setIsLoggedIn] = useState(false); // State to track if the user is logged in
  const [cartItems, setCartItems] = useState([]); // State to store items/products in the cart

  // Effect to initialize state from local storage on app load
  useEffect(() => {
    const user = getUser();
    if (user) {
      setEmail(user.email);
      setIsLoggedIn(true);
    }
  }, []);

  // Effect to fetch the cart items whenever the email changes
  useEffect(() => {
    if (email) {
      async function fetchCart() {
        const cart = await getCart(email);
        setCartItems(cart.products || []);
      }
      fetchCart();
    }
  }, [email]);

  // Function to log in the user
  const logInUser = (email) => {
    setEmail(email);
    setIsLoggedIn(true);
  };

  // Function to log out the user
  const logOutUser = () => {
    setEmail(null);
    setIsLoggedIn(false);
    setCartItems([]);
    removeUser();
  };

  return (
    <div>
      <Router>
        <Header />
        <Navbar isLoggedIn={isLoggedIn} logOutUser={logOutUser} /> {/* Render the navbar component with login state and logout function */}
        <div id="main">
          <Routes>
            <Route path="/" element={<LandingPage />} /> {/* Define route for the landing page */}
            <Route path="/SignIn" element={<SignIn logInUser={logInUser} />} /> {/* Define route for the sign-in page */}
            <Route path="/AboutUs" element={<AboutUs />} /> {/* Define route for the about us page */}
            <Route
              path="/SignUp"
              element={<SignUp logInUser={logInUser} setIsLoggedIn={setIsLoggedIn} />}
            /> {/* Define route for the sign-up page */}
            <Route path="/SpecialDeals" element={<SpecialDeals email={email} isLoggedIn={isLoggedIn} setCartItems={setCartItems} />} /> {/* Define route for the special deals page */}
            <Route path="/UserProfile" element={<UserProfile logOutUser={logOutUser} logInUser={logInUser} />} /> {/* Define route for the user profile page */}
            <Route path="/SignOut" element={logOutUser} /> {/* Define route for the sign-out functionality */}
            <Route path="/Product" element={<Product email={email} isLoggedIn={isLoggedIn} />}/> {/* Define route for the product page */}
            <Route path="/Checkout" element={<Checkout email={email} setCartItems={setCartItems} />} /> {/* Define route for the checkout page */}
            <Route path="/Summary" element={<Summary />} /> {/* Define route for the summary page */}
          </Routes>
        </div>
        <Sidebar email={email} cartItems={cartItems} setCartItems={setCartItems} /> {/* Render the sidebar component with email, cart items, and set cart items function */}
        <Footer />
      </Router>
    </div>
  );
}

export default App;