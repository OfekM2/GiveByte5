import React from 'react';
import { useContext } from 'react'; 
import CartItem from './CartItem';
import { CartContext } from '../context/CartContext';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose }) => {
    // Access cart items and functions from context
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
    const uniqueRestaurants = new Set();
    let totalDeliveryFee = 0;
    cartItems.forEach(item => {
        if (!uniqueRestaurants.has(item.restaurantId)) {
            uniqueRestaurants.add(item.restaurantId);
            totalDeliveryFee += item.deliveryFee || 0;
        }
    });
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) + totalDeliveryFee;


    if (!isOpen) return null;

    const handleCheckout = async () => {
        // Check if cart is empty
        if (cartItems.length === 0) return;
    
        const token = localStorage.getItem('jwt');
        
        if (!token) {
            alert("Please log in to complete your order");
            return;
        }
    
        const groupedItems = cartItems.reduce((acc, item) => {
            if (!acc[item.restaurantId]) acc[item.restaurantId] = [];
            acc[item.restaurantId].push(item);
            return acc;
        }, {});
    
        try {
            for (const restaurantId in groupedItems) {
                const payload = {
                    restaurantId: parseInt(restaurantId),
                    items: groupedItems[restaurantId].map(item => ({
                        productId: item.id,
                        productName: item.name,
                        price: item.price,
                        quantity: item.quantity
                    }))
                };
            
                const response = await fetch(`${process.env.REACT_APP_API_URL}/api/orders`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                });
        
                if (response.status !== 201) {
                    const data = await response.json();
                    alert(`Failed to place order for a restaurant: ${data.error}`);
                    return;
                }
            }
            alert("Order placed successfully!");
            clearCart(); // Empty the cart globally
            onClose();   // Close the drawer
        } catch (error) {
            console.error("Checkout error:", error);
            alert("An error occurred while connecting to the server.");
        }
    };

    return (
        <>
            <div className="cart-overlay" onClick={onClose}></div>
            
            <div className="cart-drawer">
                <div className="cart-header">
                    <h2>Your Order</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                
                <div className="cart-items">
                {cartItems.length === 0 ? (
                    <p className="empty-cart-msg">Your cart is empty</p>
                ) : (
                    cartItems.map(item => (
                        <CartItem 
                            key={item.id}
                            item={item}
                            onIncrease={(id) => updateQuantity(id, 1)}
                            onDecrease={(id) => updateQuantity(id, -1)}
                            onRemove={(id) => removeFromCart(id)}
                        />
                    ))
                )}
                </div>
                
                <div className="cart-footer">
                    {totalDeliveryFee > 0 && (
                        <div className="cart-delivery-fee">
                            <span>Delivery Fee:</span>
                            <span>₪{totalDeliveryFee.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="cart-total">
                        <span>Total:</span>
                        <span>₪{totalPrice.toFixed(2)}</span>
                    </div>
                    <button className="checkout-btn" 
                    disabled={cartItems.length === 0} 
                    onClick={handleCheckout}
                    >Go to checkout</button>
                </div>
            </div>
        </>
    );
};

export default CartDrawer;