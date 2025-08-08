import React, {useEffect, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {findProduct, getProductReviews, updateReview, deleteReview, createReview} from "../data/repository";
import "./Product.css";


const Product = ({email, isLoggedIn}) => {
    const {state} = useLocation();

    const [product, setProduct] = useState([]);
    const [reviews, setReviews] = useState([]);

    let rendered = false;

    useEffect(() => {
        console.log("Email:", email);
        console.log("Product ID: ", state.productID)
        if (!rendered) {
            async function fetchProduct() {
                try {
                    const prod = await findProduct(state.productID);
                    setProduct(prod);
                }
                catch (err) {
                    console.log(err);
                }
            }
            async function fetchProductReviews() {
                try {
                    const rev = await getProductReviews(state.productID);
                    setReviews(rev);
                }
                catch (err) {
                    console.log(err);
                }
            }
            fetchProduct();
            fetchProductReviews();
            rendered = true;
        }
    }, []);

    function calculateSpecialPrice(productPrice, percentOff) {
        if (percentOff < 0) {
            return productPrice;
        }
        return (productPrice * (1 - percentOff/100));
    }

    function displayPrice() {
        if (product.discounted_percent != 0) {
            return (<p>Price: <s>${parseFloat(product.price).toFixed(2)}</s> | {product.discounted_percent}% off, now only $
                {calculateSpecialPrice(product.price, product.discounted_percent).toFixed(2)}
            </p>);
        }
        else {
            return <p>Price: ${parseFloat(product.price).toFixed(2)}</p>;
        }
    }


    // Code Snippet taken from https://stackoverflow.com/questions/25148479/how-can-i-limit-words-not-characters-in-textarea-html
    let maxWordLength = 100; // Maximum word length
    function validWordLen(reviewTextID){
        let text = document.getElementById(reviewTextID);
        if (text.value.length === 0) {
            alert("You must have at least one word in this text area.");
            return false;
        }
        let len = text.value.split(/[\s]+/);
        if(len.length > maxWordLength){
            alert("You cannot put more than "+maxWordLength+" words in this text area.");
            return false;
        }

        return true;
    }

    async function handleUpdateReview(reviewIndex, updatedText) {
        console.log("UPDATED TEXT: " + updatedText);
        let review = reviews[reviewIndex];
        const updatedReview = await updateReview(reviews[reviewIndex].post_id, {
            email: review.email,
            product_id: review.product_id,
            text: updatedText,
            rating: editRating
        })
    }

    let editRating = -1;

    // -1 indicates not currently editing
    let editingIndex = -1;

    function toggleReviewEdit(reviewIndex) {
        console.log("EditingIndex: " + editingIndex);
        let reviewText = document.getElementById('review-text' + reviewIndex);
        let editBtn = document.getElementById('edit-review' + reviewIndex);

        if (editingIndex === -1) {
            reviewText.disabled = false;
            editBtn.textContent = "Save Changes";
            editRating = reviews[reviewIndex].rating;

            for (let i = 1; i < 6; i++) {
                let star = document.getElementById('review' + reviewIndex + '-star' + i)
                star.onclick = function() {editRating = i; console.log("RATING: " + editRating); redisplayRating(reviewIndex)};
            }
            editingIndex = reviewIndex;
        }
        else if (editingIndex === reviewIndex){
            // Save changes
            if (validWordLen('review-text' + reviewIndex)) {
                handleUpdateReview(reviewIndex, reviewText.value).then(() => {
                    alert("Review edit saved.")
                }).catch(() => {
                    alert("Review edit not saved, please try again later.")
                })

                reviewText.disabled = true;
                editBtn.textContent = "Edit Review";

                for (let i = 1; i < 6; i++) {
                    let star = document.getElementById('review' + reviewIndex + '-star' + i)
                    star.onclick = function() {};
                }
                editingIndex = -1;
                editRating = -1;
            }
        }
        else {
            alert("Please finish editing your previous review first.");
        }
    }

    async function handleDeleteReview(reviewIndex) {
        if (window.confirm("Are you sure you wish to delete this review?")) {
            try {
                const result = await deleteReview(reviews[reviewIndex].post_id)
                window.location.reload();
            } catch (error) {
                console.error("Error deleting review: " , error);
                alert("An error occurred while deleting the review. Please try again.");
            }
        }
    }

    function displayReviewButtons(isCorrectUser, reviewIndex) {
        if (!isCorrectUser) {
            return;
        }
        return (
            <div>
                <button id={'edit-review' + reviewIndex} onClick={() => toggleReviewEdit(reviewIndex)}>Edit Review</button>
                <button onClick={() => handleDeleteReview(reviewIndex)}>Delete Review</button>
            </div>
        );
    }

    function redisplayRating(reviewIndex) {
        // For creating new reviews
        if (reviewIndex === -1) {
            for (let i = 1; i < 6; i++) {
                let star = document.getElementById('review' + reviewIndex + '-star' + i);
                if (newReviewRating >= i) {
                    star.src='/images/star_full.png';
                }
                else {
                    star.src='/images/star_empty.png';
                }
            }
        }
        // For editing old reviews
        else {
            for (let i = 1; i < 6; i++) {
                let star = document.getElementById('review' + reviewIndex + '-star' + i);
                if (editRating >= i) {
                    star.src='/images/star_full.png';
                }
                else {
                    star.src='/images/star_empty.png';
                }
            }
        }
    }

    function displayRating(reviewIndex) {
        let ratingHTML = [];
        let rating = reviews[reviewIndex].rating;
        for (let i = 1; i < 6; i++) {
            if (i <= rating) {
                ratingHTML.push(
                    <img id={'review' + reviewIndex + '-star' + i} src={'/images/star_full.png'} />
                )
            }
            else {
                ratingHTML.push(
                    <img id={'review' + reviewIndex + '-star' + i} src={'/images/star_empty.png'} />
                )
            }
        }
        return ratingHTML;
    }

    function displayReviews() {
        console.log("No. of Reviews: ", reviews.length);
        let htmlArray = [];

        for (let i = 0; i < reviews.length; i++) {
            htmlArray.push(
                <div className={'review'} id={'review' + i}>
                    <p>Review by <b>{reviews[i].email}</b></p>
                    <hr />
                    {displayRating(i)}
                    <textarea id={'review-text' + i} disabled={true} defaultValue={reviews[i].text} />
                    {displayReviewButtons(isLoggedIn && (email === reviews[i].email), i)}
                </div>
            )
        }
        return htmlArray;
    }

    async function handleCreateReview(reviewTextID){
        if ((newReviewRating !== -1) && (validWordLen(reviewTextID))) {
            try {
                const result = await createReview({
                    email: email,
                    product_id: state.productID,
                    text: document.getElementById(reviewTextID).value,
                    rating: newReviewRating
                }).then(() => {
                    alert("Successfully created review.");
                    window.location.reload();
                })
            } catch (error) {
                console.error("Error creating review: " , error);
                alert("An error occurred while creating the review. Please try again.");
            }
        }
        else if (newReviewRating === -1) {
            alert("You must rate the product from 1 star to 5 stars by clicking on the stars.")
        }

    }

    let newReviewRating = -1;

    function displayReviewCreator() {
        if (!isLoggedIn) {
            return <p>Please log in to review a product.</p>
        }

        let htmlArray = [];
        htmlArray.push(
            <div  id={'create-review'}>
                <div className={'review'}>
                    <p>Review by <b>{email}</b></p>
                    <hr />
                    <img id={'review-1-star1'} src={'/images/star_empty.png'} onClick={function() {newReviewRating = 1; redisplayRating(-1)}}/>
                    <img id={'review-1-star2'} src={'/images/star_empty.png'} onClick={function() {newReviewRating = 2; redisplayRating(-1)}} />
                    <img id={'review-1-star3'} src={'/images/star_empty.png'} onClick={function() {newReviewRating = 3; redisplayRating(-1)}} />
                    <img id={'review-1-star4'} src={'/images/star_empty.png'} onClick={function() {newReviewRating = 4; redisplayRating(-1)}} />
                    <img id={'review-1-star5'} src={'/images/star_empty.png'} onClick={function() {newReviewRating = 5; redisplayRating(-1)}} />
                    <textarea id={'review-text-1'} placeholder={'Write a review here'}/>
                    <button onClick={() => handleCreateReview('review-text-1')}>Create Review</button>
                </div>
            </div>
        )

        return htmlArray;
    }

    return (
        <div>
            <h2>Product Details</h2>
            <hr></hr>
            <div className={'big-product-display'}>
                <img src={'/images/' + product.image_url} />
                <div className={'product-info'}>
                    <p className={'product-name'}>{product.name}</p>
                    <p className={'product-desc'}>{product.description}</p>
                    <p className={'product-weight'}>Weight: {product.weight}</p>
                    <p className={'product-price'}>{displayPrice()}</p>
                    {/*<div className={'product-quantity'}>*/}
                    {/*    <p>Quantity: </p> <input type={'number'} step={'1'} min={'0'} placeholder={'0'} max={'9999'} />*/}
                    {/*</div>*/}
                    {/*<button className={'product-cart-button'}>Add to Cart</button>*/}
                </div>
            </div>
            <h2>Create a Review</h2>
            <hr></hr>
            {displayReviewCreator()}
            <h2>Product Reviews</h2>
            <hr></hr>

            <div className={'product-reviews'}>
                {displayReviews()}
            </div>
        </div>
    )
}

export default Product;