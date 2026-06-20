import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './RestaurantPage.css';
import { 
    fetchRestaurantDetails, 
    fetchRestaurantProducts,  
    handleAddToCart
} from '../utils/restaurantUtils';
import RestaurantHero from '../components/RestaurantHero';
import ProductCard from '../components/ProductCard';
import { CartContext } from '../context/CartContext';

const RestaurantPage = (user) => {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();
    
    const { id } = useParams();
    
    // States for data, loading status and error handling
    const [restaurant, setRestaurant] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);    
    const [error, setError] = useState(null);

    useEffect(() => {
        // Wrapper function to handle async data fetching
        const loadRestaurantData = async () => {
            setLoading(true);
            try {
                const restaurantData = await fetchRestaurantDetails(id);
                const productsData = await fetchRestaurantProducts(id);
            
                setRestaurant(restaurantData);
                setProducts(productsData);
            } catch (error) {
                console.error("Error loading restaurant data:", error);
                setError("Failed to load restaurant details. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        loadRestaurantData();
    }, [id]);

    const groupedProducts = products.reduce((acc, product) => {
        const type = product.type || 'Other';
        if (!acc[type]) acc[type] = [];
        acc[type].push(product);
        return acc;
    }, {});
    
    const categoryOrder = ['Main', 'Appetizer', 'Dessert', 'Drink', 'Special'];
    const sortedCategories = Object.keys(groupedProducts).sort((a, b) => {
        const idxA = categoryOrder.indexOf(a);
        const idxB = categoryOrder.indexOf(b);
        if (idxA === -1 && idxB === -1) return a.localeCompare(b);
        if (idxA === -1) return 1;
        if (idxB === -1) return -1;
        return idxA - idxB;
    });

    if (loading) {
        return <div className="loading-spinner">Loading...</div>;
    }

    if (error) {
        return (
            <div className="error-container">
                <h2 className="error-title">Something went wrong</h2>
                <p className="error-message">{error}</p>
            </div>
        );
    }

    return (
        <div className="restaurant-page">
            <RestaurantHero restaurant={restaurant} />
            {/* <MenuCategories /> */}

            <main className="menu-container">
                <h2 className="section-title">Menu</h2>
                {user.role !== "owner" && products && products.length > 0 ? (
                    <div className="grouped-products-container">
                        {sortedCategories.map(category => (
                            <div key={category} className="menu-category-section">
                                <h3 className="category-title">{category}</h3>
                                <div className="product-grid">
                                    {groupedProducts[category].map((product) => (
                                        <ProductCard 
                                            key={product.id} 
                                            product={product} 
                                            isOwner={user?.role === 'owner'}
                                            onAddToCart={(productToAdd) => handleAddToCart(productToAdd, id, addToCart, navigate, restaurant.deliveryFee)}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-products-state">
                        <span className="empty-state-icon">🧑‍🍳</span>
                        <h3>Oops! The kitchen is a bit quiet...</h3>
                        <p>Seems like there are no items on the menu right now. Check back later when things heat up!</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default RestaurantPage;