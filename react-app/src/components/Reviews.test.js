import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react';
import Product from '../pages/Product';
import { createReview, getProductReviews, findProduct } from '../data/repository';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';

/*                                    */
/* Could not get this Unit Test working */
/*                                      */

// Mock the data repository functions
jest.mock('../data/repository', () => ({
    createReview: jest.fn(),
    getProductReviews: jest.fn(),
    findProduct: jest.fn(),
}));

// Mock the useLocation hook from react-router-dom
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useLocation: jest.fn(),
}));

// Sample data for the product and reviews
const productMock = {
    product_id: 1,
    name: 'Test Product',
    description: 'Test Description',
    price: 100,
    discounted_percent: 20,
    weight: '1kg',
    image_url: 'test.jpg',
};

const reviewsMock = [
    { post_id: 1, email: 'user1@example.com', product_id: 1, text: 'Great product!', rating: 5 },
    { post_id: 2, email: 'user2@example.com', product_id: 1, text: 'Not bad', rating: 3 },
];

// Sample user email and state for the test
const email = 'test@example.com';
const state = { productID: 1 };

describe('Product Review Feature', () => {
    beforeEach(() => {
        // Mock the resolved values for the data fetching functions
        findProduct.mockResolvedValue(productMock);
        getProductReviews.mockResolvedValue(reviewsMock);
        createReview.mockResolvedValue({ success: true });

        // Mock the useLocation hook to return the productID state
        useLocation.mockReturnValue({ state });

        // Mock window.alert to prevent actual alert pop-ups during tests
        window.alert = jest.fn();
    });

    test('allows logged-in user to create a new review', async () => {
        // Render the Product component within a Router context
        render(
            <Router>
                <Product email={email} isLoggedIn={true} />
            </Router>
        );

        // Wait for the product and existing reviews to be displayed
        await waitFor(() => {
            expect(screen.getByText(/Test Product/)).toBeInTheDocument();
            expect(screen.getByText(/Great product!/)).toBeInTheDocument();
        });

        // Click on the "Create Review" button
        fireEvent.click(screen.getByText('Create Review'));

        // Set the review rating by clicking on the third star
        fireEvent.click(screen.getByAltText('star-3'));

        // Set the review text by entering a test review message
        fireEvent.change(screen.getByPlaceholderText('Write a review here'), {
            target: { value: 'This is a test review.' },
        });

        // Submit the review by clicking the "Create Review" button
        fireEvent.click(screen.getByText('Create Review'));

        // Wait for the createReview function to be called with the correct parameters
        await waitFor(() => {
            expect(createReview).toHaveBeenCalledWith({
                email: 'test@example.com',
                product_id: 1,
                text: 'This is a test review.',
                rating: 3,
            });
        });

        // Verify that an alert message is displayed to indicate the successful creation of the review
        expect(window.alert).toHaveBeenCalledWith('Successfully created review.');
    });
});
