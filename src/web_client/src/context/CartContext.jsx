import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // State to hold the cart items
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cartItems');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // Function to add a new item or increase its quantity if it already exists
    const addToCart = (newItem) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === newItem.id);
            if (existingItem) {
                // If item already exists, increase quantity
                return prevItems.map(item =>
                    item.id === newItem.id 
                    ? { ...item, quantity: item.quantity + 1 } 
                    : item
                );
            } else {
                // If it's a new item, add it to the cart with quantity 1
                const { image, ...itemWithoutImage } = newItem;
                return [...prevItems, { ...itemWithoutImage, quantity: 1 }];
            }
        });
    };

    // Function to remove an item completely by its ID
    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    // Function to update the quantity (+1 or -1) of a specific item
    const updateQuantity = (productId, delta) => {
        setCartItems(prevItems => prevItems.map(item => {
            if (item.id === productId) {
                const newQuantity = item.quantity + delta;
                return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 }; // Prevent quantity from going below 1
            }
            return item;
        }));
    };

    // Function to empty the cart entirely (used after successful checkout)
    const clearCart = () => {
        setCartItems([]);
    };

    // Expose the state and functions to the children
    return (
        <CartContext.Provider value={{ 
            cartItems, 
            addToCart, 
            removeFromCart, 
            updateQuantity, 
            clearCart 
        }}>
            {children}
        </CartContext.Provider>
    );
};