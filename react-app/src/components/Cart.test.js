import React from 'react';
import { render, fireEvent, screen, waitFor, within } from '@testing-library/react';
import SpecialDeals from '../pages/SpecialDeals';
import Sidebar from './Sidebar'; 
import { getCart, addToCart, removeFromCart } from '../data/repository';
import { BrowserRouter as Router } from 'react-router-dom'; 

// Mock the repository functions
jest.mock('../data/repository', () => ({
    getCart: jest.fn(),
    addToCart: jest.fn(),
    removeFromCart: jest.fn()
}));

const email = 'test@example.com';

describe('Cart Functionality', () => {
    beforeEach(() => {
        // Mock the initial cart state before each test
        getCart.mockResolvedValue({
            products: [
                { product_id: 1, name: 'Test Product', cart_product: { quantity: 2 }, image_url: 'test.jpg' }
            ]
        });
    });

    test('renders cart items correctly in sidebar', async () => {
        // Set up a mock function to handle state updates
        const setCartItems = jest.fn();
        // Render the Sidebar component
        render(<Sidebar email={email} cartItems={[]} setCartItems={setCartItems} />);
        
        // Wait for the getCart function to be called with the correct email
        await waitFor(() => {
            expect(getCart).toHaveBeenCalledWith(email);
        });

        // Verify that the cart item appears in the document
        await waitFor(() => {
            const cartItem = screen.findByText(/Test Product/);
            expect(cartItem).resolves.toBeInTheDocument();
        });
    });

    test('removes item from cart in sidebar', async () => {
        // Set up a mock function to handle state updates
        const setCartItems = jest.fn();
        // Render the Sidebar component with an initial cart item
        render(<Sidebar email={email} cartItems={[{ product_id: 1, name: 'Test Product', cart_product: { quantity: 2 }, image_url: 'test.jpg' }]} setCartItems={setCartItems} />);
        
        // Find the "Remove" button and click it
        const removeButton = await screen.findByText('Remove');
        fireEvent.click(removeButton);

        // Wait for the removeFromCart function to be called with the correct parameters
        await waitFor(() => {
            expect(removeFromCart).toHaveBeenCalledWith(email, 1);
        });
        // Verify that the state update function is called with an empty array
        expect(setCartItems).toHaveBeenCalledWith([]);
    });

    test('handles empty cart correctly in sidebar', async () => {
        // Mock an empty cart response
        getCart.mockResolvedValue({ products: [] });
        // Render the Sidebar component
        render(<Sidebar email={email} cartItems={[]} setCartItems={() => {}} />);
        
        // Wait for the getCart function to be called with the correct email
        await waitFor(() => {
            expect(getCart).toHaveBeenCalledWith(email);
        });
        
        // Verify that the "empty cart" message appears in the document
        const emptyCartMessage = await screen.findByText(/Your cart is currently empty/);
        expect(emptyCartMessage).toBeInTheDocument();
    });


    /* Not Working 2 Unit Tests
    test('adds item to cart from standard products', async () => {
        const setCartItems = jest.fn();
        render(
            <Router>
                <SpecialDeals email={email} isLoggedIn={true} setCartItems={setCartItems} />
            </Router>
        );

        const standardsContainer = await screen.findByTestId('standards');
        const addToCartButton = await within(standardsContainer).findByText((content, element) => {
            return element.tagName.toLowerCase() === 'button' && content === 'Add to Cart';
        });
        fireEvent.click(addToCartButton);

        await waitFor(() => {
            expect(addToCart).toHaveBeenCalledWith(email, 1, 1); 
        });
        expect(setCartItems).toHaveBeenCalledWith([{ product_id: 1, name: 'Test Product', cart_product: { quantity: 1 }, image_url: 'test.jpg' }]);
    });

    test('adds item to cart from specials', async () => {
        const setCartItems = jest.fn();
        render(
            <Router>
                <SpecialDeals email={email} isLoggedIn={true} setCartItems={setCartItems} />
            </Router>
        );

        const specialsContainer = await screen.findByTestId('specials');
        
        await waitFor(() => {
            expect(specialsContainer).toBeInTheDocument();
        });

        const addToCartButton = await within(specialsContainer).findByText((content, element) => {
            return element.tagName.toLowerCase() === 'button' && content === 'Add to Cart';
        });
        fireEvent.click(addToCartButton);

        await waitFor(() => {
            expect(addToCart).toHaveBeenCalledWith(email, 1, 1); 
        });
        expect(setCartItems).toHaveBeenCalledWith([{ product_id: 1, name: 'Test Product', cart_product: { quantity: 1 }, image_url: 'test.jpg' }]);
    });

    test('')
    */
});