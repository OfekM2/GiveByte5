import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegisterPage.css';
import FormInput from '../components/FormInput';
import ImageUploader from '../components/ImageUploader';
import Button from '../components/Button';
import { validateEmail, validatePassword, validatePhone } from '../utils/RegisterValidations';

function RegisterPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: '',
        name: '',
        phoneNumber: '',
        email: '',
        address: {
            x: '',
            y: ''
        },
        image: '',
        role: 'customer'
    });

    const [fieldErrors, setFieldErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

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
        
        if (!formData.username) errors.username = 'field is required';
        if (!formData.name) errors.name = 'field is required';
        if (!formData.image) errors.image = 'profile picture is required';

        if (formData.role === 'customer') {
            if (formData.address.x === '' || formData.address.y === '') {
                errors.address = 'field is required';
            }
        }

        const emailError = validateEmail(formData.email);
        if (emailError) errors.email = emailError;

        const passwordError = validatePassword(formData.password);
        if (passwordError) errors.password = passwordError;

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        const phoneError = validatePhone(formData.phoneNumber);
        if (phoneError) errors.phoneNumber = phoneError;

        setFieldErrors(errors);
        
        return Object.keys(errors).length === 0;
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (!validateForm()) {
            setErrorMessage('Please fix the errors in the form before submitting.');
            return;
        }

        try {
            const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';
            
            const response = await fetch(`${baseUrl}/api/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    address: formData.role === 'owner' ? { x: 0, y: 0 } : {
                        x: Number(formData.address.x),
                        y: Number(formData.address.y)
                    }
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                setErrorMessage(errorData.error || 'Registration failed. Please try again.');
                return;
            }

            navigate('/login');
        } catch (error) {
            setErrorMessage('Network error. Please try again later.');
        }
    };

    return (
        <div className="registration-page-wrapper">
            <div className="registration-card">
                <button type="button" className="back-to-home-btn" onClick={() => navigate('/')}>Back to Home</button>
                <button type="button" className="switch-page-btn" onClick={() => navigate('/login')}>Already have an account?</button>
                <h2 className="registration-title">Create Account</h2>
                
                <div className="role-toggle-container">
                    <Button 
                        type="button" 
                        variant={formData.role === 'customer' ? 'primary' : 'secondary'} 
                        onClick={() => handleFieldChange('role', 'customer')}
                    >
                        Customer
                    </Button>
                    <Button 
                        type="button" 
                        variant={formData.role === 'owner' ? 'primary' : 'secondary'} 
                        onClick={() => handleFieldChange('role', 'owner')}
                    >
                        Business Owner
                    </Button>
                </div>

                {errorMessage && (
                    <div className="global-error-message">
                        {errorMessage}
                    </div>
                )}
                
                <form onSubmit={handleRegisterSubmit}>
                    <FormInput 
                        label="Username" 
                        name="username"
                        type="text" 
                        value={formData.username} 
                        onChange={(e) => handleFieldChange('username', e.target.value)} 
                        error={fieldErrors.username}
                    />

                    <FormInput 
                        label="Password" 
                        name="password"
                        type="password" 
                        value={formData.password} 
                        onChange={(e) => handleFieldChange('password', e.target.value)} 
                        error={fieldErrors.password}
                    />

                    <FormInput 
                        label="Confirm Password" 
                        name="confirmPassword"
                        type="password" 
                        value={formData.confirmPassword} 
                        onChange={(e) => handleFieldChange('confirmPassword', e.target.value)} 
                        error={fieldErrors.confirmPassword}
                    />

                    <FormInput 
                        label="Full Name" 
                        name="name"
                        type="text" 
                        value={formData.name} 
                        onChange={(e) => handleFieldChange('name', e.target.value)} 
                        error={fieldErrors.name}
                    />

                    <FormInput 
                        label="Phone Number" 
                        name="phoneNumber"
                        type="tel" 
                        value={formData.phoneNumber} 
                        onChange={(e) => handleFieldChange('phoneNumber', e.target.value)} 
                        error={fieldErrors.phoneNumber}
                    />

                    <FormInput 
                        label="Email" 
                        name="email"
                        type="email" 
                        value={formData.email} 
                        onChange={(e) => handleFieldChange('email', e.target.value)} 
                        error={fieldErrors.email}
                    />

                    {formData.role === 'customer' && (
                        <div className="coordinate-fields">
                            <FormInput 
                                label="Address X" 
                                name="addressX"
                                type="number" 
                                value={formData.address.x} 
                                onChange={(e) => setFormData((prevState) => ({
                                    ...prevState,
                                    address: {
                                        ...prevState.address,
                                        x: e.target.value
                                    }
                                }))} 
                                error={fieldErrors.address}
                            />

                            <FormInput 
                                label="Address Y" 
                                name="addressY"
                                type="number" 
                                value={formData.address.y} 
                                onChange={(e) => setFormData((prevState) => ({
                                    ...prevState,
                                    address: {
                                        ...prevState.address,
                                        y: e.target.value
                                    }
                                }))} 
                                error={fieldErrors.address}
                            />
                        </div>
                    )}

                    <ImageUploader onImageReady={(base64) => handleFieldChange('image', base64)} />
                    {fieldErrors.image && <div style={{ color: '#e61932', fontSize: '12px', marginTop: '-10px', marginBottom: '10px' }}>{fieldErrors.image}</div>}

                    <div className="registration-form-actions">
                        <Button type="submit" variant="primary">
                            Register
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RegisterPage;