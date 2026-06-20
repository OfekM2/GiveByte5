import React, { useState, useEffect } from 'react';
import './OrdersHistory.css';
import { formatDate } from '../utils/appUtils';

const OrdersHistory = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('jwt'); 
                
                const response = await fetch(`${process.env.REACT_APP_API_URL}/api/orders`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    const ordersData = await response.json();

                    const enrichedOrders = await Promise.all(
                        ordersData.map(async (order) => {
                            const restResponse = await fetch(`${process.env.REACT_APP_API_URL}/api/restaurants/${order.restaurantId}`);
                            const restaurantData = await restResponse.json();

                            return {
                                ...order,
                                restaurantName: restaurantData.name,
                                restaurantImage: restaurantData.image
                            };
                        })
                    );

                    setOrders(enrichedOrders);
                }
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (isLoading) {
        return (
            <div className="orders-page-container">
                <h2 className="orders-page-title">Past Orders</h2>
                <div className="search-status">Loading your orders...</div>
            </div>
        );
    }

    return (
        <div className="orders-page-container">
            <h2 className="orders-page-title">Past Orders</h2>
            {orders.length > 0 ? (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">
                            <img 
                                src={order.restaurantImage} 
                                alt={order.restaurantName} 
                                className="order-restaurant-image" 
                            />
                            <div className="order-details">
                                <span className="order-restaurant-name">{order.restaurantName}</span>
                                <span className="order-date">{formatDate(order.date)}</span>
                            </div>
                            <div className="order-price-container">
                                <span className="order-price">₪{order.totalPrice}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-orders-state">
                    <span className="empty-state-icon">🛵</span>
                    <h3>No orders yet</h3>
                    <p>Looks like you haven't ordered anything yet. Time to explore some restaurants!</p>
                </div>
            )}
        </div>
    );
};

export default OrdersHistory;