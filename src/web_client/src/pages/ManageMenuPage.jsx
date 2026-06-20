import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './ManageMenuPage.css';
import Button from '../components/Button';

function ManageMenuPage() {
    const { restaurantId } = useParams();
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const token = localStorage.getItem('jwt');
                const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
                
                const response = await fetch(`${baseUrl}/api/restaurants/${restaurantId}/products`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setProducts(data);
                }
                setIsLoading(false);
            } catch (error) {
                console.error(error);
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [restaurantId]);

    const handleDelete = async (productId) => {
        try {
            const token = localStorage.getItem('jwt');
            const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
            
            const response = await fetch(`${baseUrl}/api/restaurants/${restaurantId}/products/${productId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setProducts(products.filter(p => p.id !== productId));
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="manage-wrapper">
            <div className="manage-header">
                <h2>Manage Menu Items</h2>
                <Button variant="primary" size="sm" onClick={() => navigate(`/register-menu-item/${restaurantId}`)}>
                    Add New Item
                </Button>
            </div>

            {isLoading ? (
                <p>Loading...</p>
            ) : (
                <div className="product-list">
                    {products.length === 0 ? (
                        <p>No menu items found.</p>
                    ) : (
                        products.map(product => (
                            <div key={product.id} className="product-list-item">
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.type} - ${product.price}</p>
                                </div>
                                <div className="product-actions">
                                    <Button variant="secondary" size="sm" onClick={() => navigate(`/edit-menu-item/${restaurantId}/${product.id}`)}>Edit</Button>
                                    <Button variant="danger" size="sm" onClick={() => handleDelete(product.id)}>Delete</Button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default ManageMenuPage;