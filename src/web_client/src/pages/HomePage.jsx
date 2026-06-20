import React, { useState, useEffect } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import Categories from '../components/Categories';
import './HomePage.css';
import { calculateDistance } from '../utils/restaurantUtils';
import { categoryIcons } from '../utils/categoryIcons';
import { Link } from 'react-router-dom';

function HomePage({ user }) {
  const [restaurants, setRestaurants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/restaurants`);
        if (!response.ok) {
          throw new Error('Failed to fetch restaurants');
        }
        const data = await response.json();
        setRestaurants(data);
        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  // Safely extract the user's location if the user is logged in
  const userLocation = user?.address || null;

  // Map over the restaurants to calculate distance, then sort them closest to furthest
  const restaurantsWithDistance = restaurants.map((restaurant) => ({
    ...restaurant,
    distance: calculateDistance(userLocation, restaurant.address)
  })).sort((a, b) => a.distance - b.distance);

  const allCategories = Object.keys(categoryIcons).filter(key => key !== 'Default' && key !== 'All');

  const filteredRestaurants = selectedCategory === 'All' 
    ? restaurantsWithDistance 
    : restaurantsWithDistance.filter(rest => rest.category === selectedCategory);

  return (
    <div className="homepage-container">
      
      <section className="categories-section">
      <Categories 
        availableCategories={allCategories} 
        onSelectCategory={setSelectedCategory} 
      />
      </section>
      
      <section className="restaurants-section">
        <div className="section-header">
          <h2 className="section-title">{selectedCategory} Restaurants</h2>
          <button className="see-all-btn" onClick={() => setSelectedCategory('All')}
            >See all
          </button>
        </div>
        
        {isLoading && <p className="loading-message">Loading restaurants...</p>}
        
        {error && <p className="error-message">Error: {error}</p>}
        
        {!isLoading && !error && (
          <div className="restaurants-carousel">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((rest) => (
                <div key={rest.id} className="carousel-item">
                  <Link to={`/restaurant/${rest.id}`} className="restaurant-card-link">
                    <RestaurantCard restaurant={rest} distance={rest.distance} />
                  </Link>
                </div>
              ))
            ) : (
              <div className="empty-restaurants-state"> {/* Empty state when no restaurants match the selected category */ }
                <span className="empty-state-icon">🛵</span>
                <h3>Oops! No restaurants found...</h3>
                <p>We couldn't find any restaurants matching your search right now. Try clearing your filters or check back later!</p>
              </div>
            )}
          </div>
        )}
      </section>

    </div>
  );
}

export default HomePage;