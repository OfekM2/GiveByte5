import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageRestaurantsPage.css';
import Button from '../components/Button';

function ManageRestaurantsPage({ user }) {
    const [restaurants, setRestaurants] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMyRestaurants = async () => {
            try {
                const token = localStorage.getItem('jwt');
                const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
                
                const response = await fetch(`${baseUrl}/api/restaurants`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    let filteredData = data;
                    if (user && user.role !== 'admin') {
                        filteredData = data.filter(r => r.creatorId === user.id);
                    }
                    setRestaurants(filteredData);
                }
                setIsLoading(false);
            } catch (error) {
                console.error(error);
                setIsLoading(false);
            }
        };

        fetchMyRestaurants();
    }, []);

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('jwt');
            const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
            
            const response = await fetch(`${baseUrl}/api/restaurants/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setRestaurants(restaurants.filter(r => r.id !== id));
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="manage-wrapper">
            <div className="manage-header">
                <h2>Manage My Restaurants</h2>
                <Button variant="primary" size="sm" onClick={() => navigate('/register-restaurant')}>
                    Add New
                </Button>
            </div>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <div className="restaurant-list">
                    {restaurants.length === 0 ? (
                        <p>No restaurants found.</p>
                    ) : (
                        restaurants.map(restaurant => (
                            <div key={restaurant.id} className="restaurant-list-item">
                                <div className="restaurant-info">
                                    <h3>{restaurant.name}</h3>
                                    <p>{restaurant.category}</p>
                                </div>
                                { (restaurant.creatorId === user?.id || user?.role === 'admin') && (
                                    <div className="restaurant-actions">
                                        <Button variant="secondary" size="sm" onClick={() => navigate(`/manage-menu/${restaurant.id}`)}>Edit Menu</Button>
                                        <Button variant="secondary" size="sm" onClick={() => navigate(`/edit-restaurant/${restaurant.id}`)}>Edit</Button>
                                        <Button variant="danger" size="sm" onClick={() => handleDelete(restaurant.id)}>Delete</Button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default ManageRestaurantsPage;