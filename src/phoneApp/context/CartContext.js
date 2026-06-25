import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Add a new item or increase its quantity
  const addToCart = (newItem) => {
    setCartItems(prevItems => {
      const newItemId = newItem._id || newItem.id;
      const existingItem = prevItems.find(item => (item._id || item.id) === newItemId);
      
      if (existingItem) {
        return prevItems.map(item =>
          (item._id || item.id) === newItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        const { image, ...itemWithoutImage } = newItem;
        return [...prevItems, { ...itemWithoutImage, quantity: 1 }];
      }
    });
  };

  // Remove an item completely by its ID
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => (item._id || item.id) !== productId));
  };

  // Update the quantity (+1 or -1) of a specific item
  const updateQuantity = (productId, delta) => {
    setCartItems(prevItems => prevItems.map(item => {
      if ((item._id || item.id) === productId) {
        const newQuantity = item.quantity + delta;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    }));
  };

  // Empty the cart entirely
  const clearCart = () => {
    setCartItems([]);
  };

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
