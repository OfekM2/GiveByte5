import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './RegisterMenuItemPage.css';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import ImageUploader from '../components/ImageUploader';

function RegisterMenuItemPage() {
    const navigate = useNavigate();
    const { restaurantId, productId } = useParams();
    const isEditMode = Boolean(productId);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        type: '',
        image: ''
    });

    const [fieldErrors, setFieldErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (isEditMode) {
            const fetchProduct = async () => {
                try {
                    const token = localStorage.getItem('jwt');
                    const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
                    const response = await fetch(`${baseUrl}/api/restaurants/${restaurantId}/products/${productId}`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        setFormData({
                            name: data.name || '',
                            description: data.description || '',
                            price: data.price || '',
                            type: data.type || '',
                            image: data.image || ''
                        });
                    }
                } catch (error) {
                    console.error('Failed to fetch product details', error);
                }
            };
            fetchProduct();
        }
    }, [isEditMode, restaurantId, productId]);

    const handleFieldChange = (fieldName, value) => {
        setFormData((prevState) => ({
            ...prevState,
            [fieldName]: value
        }));

        if (fieldErrors[fieldName]) {
            setFieldErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: ''
            }));
        }
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.name) errors.name = 'Required';
        if (!formData.description) errors.description = 'Required';
        if (formData.price === '') errors.price = 'Required';
        if (!formData.type) errors.type = 'Required';
        if (!formData.image && !isEditMode) errors.image = 'Required';

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (!validateForm()) {
            setErrorMessage('Please fill out all fields.');
            return;
        }

        try {
            const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
            const token = localStorage.getItem('jwt');
            
            const url = isEditMode 
                ? `${baseUrl}/api/restaurants/${restaurantId}/products/${productId}`
                : `${baseUrl}/api/restaurants/${restaurantId}/products`;
            
            const method = isEditMode ? 'PATCH' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    price: Number(formData.price)
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                setErrorMessage(errorData.error || `Failed to ${isEditMode ? 'update' : 'create'} menu item.`);
                return;
            }

            navigate(`/manage-menu/${restaurantId}`);
        } catch (error) {
            setErrorMessage('Network error.');
        }
    };

    return (
        <div className="register-menu-item-wrapper">
            <div className="register-menu-item-card">
                <h2 className="register-menu-item-title">{isEditMode ? 'Edit Menu Item' : 'Add Menu Item'}</h2>
                
                {errorMessage && <div className="global-error-message">{errorMessage}</div>}
                
                <form onSubmit={handleSubmit}>
                    <FormInput 
                        label="Item Name" 
                        type="text" 
                        value={formData.name} 
                        onChange={(e) => handleFieldChange('name', e.target.value)} 
                        error={fieldErrors.name}
                    />

                    <FormInput 
                        label="Description" 
                        type="text" 
                        value={formData.description} 
                        onChange={(e) => handleFieldChange('description', e.target.value)} 
                        error={fieldErrors.description}
                    />

                    <FormInput 
                        label="Price ($)" 
                        type="number" 
                        value={formData.price} 
                        onChange={(e) => handleFieldChange('price', e.target.value)} 
                        error={fieldErrors.price}
                    />

                    <div className="form-input-container">
                        <label className="form-input-label">Type</label>
                        <select 
                            className={`form-input-field ${fieldErrors.type ? 'error' : ''}`}
                            value={formData.type}
                            onChange={(e) => handleFieldChange('type', e.target.value)}
                        >
                            <option value="" disabled>Select a category</option>
                            {['Main', 'Appetizer', 'Dessert', 'Drink', 'Special'].map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        {fieldErrors.type && (
                            <span className="form-input-error-text">{fieldErrors.type}</span>
                        )}
                    </div>

                    <ImageUploader onImageReady={(base64) => handleFieldChange('image', base64)} />
                    {fieldErrors.image && <div style={{ color: '#e61932', fontSize: '12px', marginTop: '-10px', marginBottom: '10px' }}>{fieldErrors.image}</div>}

                    <div className="form-actions">
                        <Button type="submit" variant="primary">{isEditMode ? 'Save Changes' : 'Create Item'}</Button>
                        <Button type="button" variant="danger" onClick={() => navigate(`/manage-menu/${restaurantId}`)}>Cancel</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RegisterMenuItemPage;