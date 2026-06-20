import React from 'react';

// Renders a single product item in the grid
const ProductCard = ({ product, onAddToCart, isOwner }) => {
    return (
        <div className="product-card">
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <span className="product-price">₪{product.price}</span>
            </div>
            
            <div className="product-actions">
                {product.image && (
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="product-image" 
                    />
                )}
                {!isOwner && (
                    <button 
                        className="add-to-cart-btn"
                        onClick={() => onAddToCart(product)}
                    >
                        +
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductCard;