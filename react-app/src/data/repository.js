import axios from "axios";

// --- Constants ----------------------------------------------------------------------------------
const API_HOST = "http://localhost:4000";
const USER_KEY = "user";

// --- User ---------------------------------------------------------------------------------------

// Verifies user credentials by sending a GET request to the API and storing the user in local storage if login is successful.
async function verifyUser(email, password) {
  const response = await axios.get(API_HOST + "/api/users/login", { params: { email, password } });
  const user = response.data;
  
  // NOTE: In this example the login is also persistent as it is stored in local storage.
  if(user !== null)
    setUser(user);

  return user;
}

// Finds a user by email by sending a GET request to the API.
async function findUser(email) {
  const response = await axios.get(API_HOST + `/api/users/select/${email}`);

  return response.data;
}

// Creates a new user by sending a POST request with the user data to the API.
async function createUser(user) {
  try {
    const response = await axios.post(API_HOST + "/api/users", user);
    return response.data;
  } catch (error) {
    console.error("Error in createUser:", error.response ? error.response.data : error.message);
    throw error;
  }
}

// Updates an existing user's information by sending a PUT request with the updated data to the API.
async function updateUser(email, user) {
  const response = await axios.put(`${API_HOST}/api/users/${email}`, user);
  return response.data;
}

// Deletes a user by sending a DELETE request with the user's email to the API.
async function deleteUser(email) {
  const response = await axios.delete(`${API_HOST}/api/users/${email}`);
  return response.data;
}

// --- Helper functions to interact with local storage --------------------------------------------

// Stores the user data in local storage.
function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// Retrieves the user data from local storage.
function getUser() {
  return JSON.parse(localStorage.getItem(USER_KEY));
}

// Removes the user data from local storage.
function removeUser() {
  localStorage.removeItem(USER_KEY);
}


// --- Products -------------------------------------------------

// Retrieves all products by sending a GET request to the API.
async function getProducts() {
  const response = await axios.get(API_HOST + `/api/products`);

  return response.data;
}

// Retrieves special products by sending a GET request to the API.
async function getSpecials() {
  const response = await axios.get(API_HOST + `/api/products/specials/`);

  return response.data;
}

// Retrieves standard products by sending a GET request to the API.
async function getStandards() {
  const response = await axios.get(API_HOST + `/api/products/standards/`);

  return response.data;
}

// Finds a product by ID by sending a GET request to the API.
async function findProduct(id) {
  const response = await axios.get(API_HOST + `/api/products/${id}`);

  return response.data;
}

// --- Cart -----------------------------------------------------

// Retrieves the cart for a specific user by sending a GET request to the API.
async function getCart(email) {
  const response = await axios.get(`${API_HOST}/api/carts/${email}`);
  return response.data;
}

// Adds a product to the user's cart by sending a POST request to the API.
async function addToCart(email, product_id, quantity) {
  const response = await axios.post(`${API_HOST}/api/carts/${email}/add`, { product_id, quantity });
  return response.data;
}

// Removes a product from the user's cart by sending a DELETE request to the API.
async function removeFromCart(email, product_id) {
  const response = await axios.delete(`${API_HOST}/api/carts/${email}/remove/${product_id}`);
  return response.data;
}

// Proceeds with the checkout process by sending a POST request to the API.
async function checkoutCart(email) {
  const response = await axios.post(`${API_HOST}/api/carts/${email}/checkout`);
  return response.data;
}

// --- Reviews ----------------------------------------

// --- Post ---------------------------------------------------------------------------------------

// Retrieves all reviews by sending a GET request to the API.
async function getReviews() {
  const response = await axios.get(API_HOST + "/api/posts");

  return response.data;
}

// Retrieves reviews for a specific product by sending a GET request to the API.
async function getProductReviews(pid) {
  const response = await axios.get(API_HOST + `/api/posts/${pid}`)

  return response.data;
}

// Creates a new review by sending a POST request with the review data to the API.
async function createReview(review) {
  const response = await axios.post(API_HOST + '/api/posts/', review);

  return response.data;
}

// Updates an existing review by sending a PUT request with the updated review data to the API.
async function updateReview(post_id, review) {
  const response = await axios.put(API_HOST + `/api/posts/${post_id}`, review)

  return response.data;
}

// Deletes a review by sending a POST request to the API.
async function deleteReview(post_id) {
  const response = await axios.post(API_HOST + `/api/posts/${post_id}`)

  return response.data;
}

export {

  // --- User  ---
  verifyUser, findUser, createUser, updateUser, deleteUser,
  // --- User local storage ---
  getUser, setUser, removeUser,

  // --- Products ---
  getProducts, findProduct, getSpecials, getStandards,

  // --- Cart ---
  getCart, addToCart, removeFromCart, checkoutCart,

  // --- Reviews --- (posts == reviews)
  getReviews, getProductReviews, createReview, updateReview, deleteReview
}
