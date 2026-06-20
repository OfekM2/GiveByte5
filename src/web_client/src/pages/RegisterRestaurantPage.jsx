import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './RegisterRestaurantPage.css';
import FormInput from '../components/FormInput';
import ImageUploader from '../components/ImageUploader';
import Button from '../components/Button';
import { categoryIcons } from '../utils/categoryIcons';

const availableCategories = Object.keys(categoryIcons).filter(cat => cat !== 'All' && cat !== 'Default');

function RegisterRestaurantPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        name: '',
        address: { x: '', y: '' },
        phoneNumber: '',
        description: '',
        category: '',
        deliveryFee: '',
        image: ''
    });

    const [fieldErrors, setFieldErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (isEditMode) {
            const fetchRestaurant = async () => {
                try {
                    const token = localStorage.getItem('jwt');
                    const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
                    const response = await fetch(`${baseUrl}/api/restaurants/${id}`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        setFormData({
                            name: data.name || '',
                            address: { 
                                x: data.address?.x ?? '', 
                                y: data.address?.y ?? '' 
                            },
                            phoneNumber: data.phoneNumber || '',
                            description: data.description || '',
                            category: data.category || '',
                            deliveryFee: data.deliveryFee ?? '',
                            image: data.image || ''
                        });
                    }
                } catch (error) {
                    console.error('Failed to fetch restaurant details', error);
                }
            };
            fetchRestaurant();
        }
    }, [isEditMode, id]);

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

    const handleAddressChange = (axis, value) => {
        setFormData((prevState) => ({
            ...prevState,
            address: {
                ...prevState.address,
                [axis]: value
            }
        }));
    };

    const validateForm = () => {
        const errors = {};
        
        if (!formData.name) errors.name = 'Required';
        if (formData.address.x === '' || formData.address.y === '') errors.address = 'Required';
        if (!formData.phoneNumber) errors.phoneNumber = 'Required';
        if (!formData.description) errors.description = 'Required';
        if (!formData.category) errors.category = 'Required';
        if (formData.deliveryFee === '') errors.deliveryFee = 'Required';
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
            
            const url = isEditMode ? `${baseUrl}/api/restaurants/${id}` : `${baseUrl}/api/restaurants`;
            const method = isEditMode ? 'PATCH' : 'POST';
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    address: {
                        x: Number(formData.address.x),
                        y: Number(formData.address.y)
                    },
                    deliveryFee: Number(formData.deliveryFee),
                    rating: 0
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                setErrorMessage(errorData.error || `Failed to ${isEditMode ? 'update' : 'register'} restaurant.`);
                return;
            }

            navigate('/manage-restaurants');
        } catch (error) {
            setErrorMessage('Network error.');
        }
    };

    return (
        <div className="register-restaurant-wrapper">
            <div className="register-restaurant-card">
                <h2 className="register-restaurant-title">{isEditMode ? 'Edit Restaurant' : 'Register Restaurant'}</h2>
                
                {errorMessage && <div className="global-error-message">{errorMessage}</div>}
                
                <form onSubmit={handleSubmit}>
                    <FormInput 
                        label="Restaurant Name" 
                        type="text" 
                        value={formData.name} 
                        onChange={(e) => handleFieldChange('name', e.target.value)} 
                        error={fieldErrors.name}
                    />

                    <div className="coordinate-fields">
                        <FormInput 
                            label="Location X" 
                            type="number" 
                            value={formData.address.x} 
                            onChange={(e) => handleAddressChange('x', e.target.value)} 
                            error={fieldErrors.address}
                        />
                        <FormInput 
                            label="Location Y" 
                            type="number" 
                            value={formData.address.y} 
                            onChange={(e) => handleAddressChange('y', e.target.value)} 
                            error={fieldErrors.address}
                        />
                    </div>

                    <FormInput 
                        label="Phone Number" 
                        type="tel" 
                        value={formData.phoneNumber} 
                        onChange={(e) => handleFieldChange('phoneNumber', e.target.value)} 
                        error={fieldErrors.phoneNumber}
                    />

                    <FormInput 
                        label="Description" 
                        type="text" 
                        value={formData.description} 
                        onChange={(e) => handleFieldChange('description', e.target.value)} 
                        error={fieldErrors.description}
                    />

                    <div className="form-input-container">
                        <label className="form-input-label">Category</label>
                        <select 
                            className={`form-input-field ${fieldErrors.category ? 'error' : ''}`}
                            value={formData.category}
                            onChange={(e) => handleFieldChange('category', e.target.value)}
                        >
                            <option value="" disabled>Select a category</option>
                            {availableCategories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                        {fieldErrors.category && (
                            <span className="form-input-error-text">{fieldErrors.category}</span>
                        )}
                    </div>

                    <div className="form-input-container" style={{ width: '100%', marginBottom: '15px' }}>
                        <FormInput 
                            label="Delivery Fee ($)" 
                            type="number" 
                            value={formData.deliveryFee} 
                            onChange={(e) => handleFieldChange('deliveryFee', e.target.value)} 
                            error={fieldErrors.deliveryFee}
                        />
                    </div>

                    <ImageUploader onImageReady={(base64) => handleFieldChange('image', base64)} />
                    {fieldErrors.image && <div style={{ color: '#e61932', fontSize: '12px', marginTop: '-10px', marginBottom: '10px' }}>{fieldErrors.image}</div>}

                    <div className="form-actions">
                        <Button type="submit" variant="primary">{isEditMode ? 'Save Changes' : 'Create Restaurant'}</Button>
                        <Button type="button" variant="danger" onClick={() => navigate('/manage-restaurants')}>Cancel</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RegisterRestaurantPage;