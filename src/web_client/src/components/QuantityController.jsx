import React from 'react';
import './QuantityController.css';

// A purely presentational component for handling quantity UI
const QuantityController = ({ quantity, onIncrease, onDecrease, onRemove }) => {
    return (
        <div className="quantity-controller">
            {/* Render a trash icon if quantity is 1, otherwise render a minus sign */}
            {quantity === 1 ? (
                <button 
                    className="qty-btn trash-btn" 
                    onClick={onRemove}
                    aria-label="Remove item"
                >
                    {/* Simple inline SVG for the trash can icon */}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                    </svg>
                </button>
            ) : (
                <button 
                    className="qty-btn minus-btn" 
                    onClick={onDecrease}
                    aria-label="Decrease quantity"
                >
                    &minus;
                </button>
            )}

            <span className="qty-amount">{quantity}</span>

            <button 
                className="qty-btn plus-btn" 
                onClick={onIncrease}
                aria-label="Increase quantity"
            >
                +
            </button>
        </div>
    );
};

export default QuantityController;