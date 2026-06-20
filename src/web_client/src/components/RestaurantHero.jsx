import React from 'react';

// Renders the top hero section with restaurant image and details
const RestaurantHero = ({ restaurant }) => {
    return (
        <header className="restaurant-hero">
            <img 
                src={restaurant?.image} 
                alt={restaurant?.name} 
                className="hero-image" 
            />
            <div className="hero-overlay">
                <h1 className="restaurant-title">{restaurant?.name}</h1>
                <p className="restaurant-desc">{restaurant?.description}</p>
            </div>
        </header>
    );
};

export default RestaurantHero;