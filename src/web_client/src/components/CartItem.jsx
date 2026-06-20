import React from 'react';
import QuantityController from './QuantityController';
import './CartItem.css'; 

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
    return (
        <div className="cart-item-container">
            {/* Left side: The quantity controller */}
            <div className="cart-item-action">
                <QuantityController 
                    quantity={item.quantity} 
                    onIncrease={() => onIncrease(item.id)} 
                    onDecrease={() => onDecrease(item.id)} 
                    onRemove={() => onRemove(item.id)} 
                />
            </div>

            {/* Middle: Item details */}
            <div className="cart-item-details">
                <div className="cart-item-header">
                    <h4 className="cart-item-name">{item.name}</h4>
                </div>
                
                {/* Render the specific details (like cookie types) if they exist */}
                {item.description && (
                    <p className="cart-item-description">{item.description}</p>
                )}
                
                <div className="cart-item-price">
                    ₪{(item.price * item.quantity).toFixed(2)}
                </div>
            </div>

            {/* Optional - i'm leaving it for now to style the cartItem as close as possible to wolt */}
            {/* Right side: Item image */}
            {item.image && (
                <div className="cart-item-image-wrapper">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                </div>
            )}
        </div>
    );
};

export default CartItem;