import React from 'react';
import './RestaurantCard.css';

function RestaurantCard({ restaurant, distance }) {
  const { name, category, rating, deliveryFee, image } = restaurant;

  let calculatedDeliveryTime = null;
  if (Number.isFinite(distance)) {
      const roundedTime = Math.round(distance / 5) * 5;
      calculatedDeliveryTime = roundedTime > 90 ? '90+' : roundedTime;
  }

  return (
    <div className="restaurant-card">
      <div className="card-image-container">
        <img src={image} alt={name} className="restaurant-image" />
        {calculatedDeliveryTime !== null && (
          <div className="delivery-time-badge">
            {calculatedDeliveryTime} min
          </div>
        )}
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <h3 className="restaurant-name">{name}</h3>
          {rating && (
            <div className="restaurant-rating">
              <span className="rating-score">{rating}</span>
              <span className="rating-icon">★</span>
            </div>
          )}
        </div>
        <p className="restaurant-category">{category}</p>
        
        <div className="card-footer">
          <span className="delivery-fee">
            {deliveryFee === 0 ? 'Free delivery' : `NIS ${deliveryFee} delivery`}
          </span>
          {Number.isFinite(distance) && (
            <span className="restaurant-distance">
              Distance: {distance.toFixed(1)} km
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;