import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { fetchUserDetails, getUserIdFromToken } from '../utils/restaurantUtils';

function LoginPage({ onLogin }) {
    // Local state to hold the user's input
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate(); // Hook for routing after successful login

    // Triggered when the user clicks the login button
    const handleLoginClick = async (e) => {
        e.preventDefault();     // Prevent the default page refresh on form submission
        setErrorMessage('');    // Reset previous errors

        try {
            // Send the POST request to the Node.js server
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/tokens`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ 
                    username: username, 
                    password: password 
                })
            });

            // Validation to ensure both fields are filled
            if (!username || !password) {
                setErrorMessage('Please fill in both username and password.');
                return;
            }

            // Handle invalid credentials or server errors
            if (!response.ok) {
                const errorData = await response.json();
                setErrorMessage(errorData.error || 'Invalid username or password.');
                return;
            }

            const data = await response.json();         // Extract the JWT from the successful response
            localStorage.setItem('jwt', data.token);    // Store the token in the browser's local storage
            
            const userId = getUserIdFromToken(data.token);
            if (userId) {
                const userData = await fetchUserDetails(userId);
                onLogin(userData);
            }

            navigate('/');                              // Redirect the user to the home page

        } catch (error) {
            // Handle network errors (e.g., server is down)
            setErrorMessage('Network error. Please try again later.');
        }
    };

    return (
        <div className="login-page-wrapper">
            <div className="login-card">
                <button type="button" className="back-to-home-btn" onClick={() => navigate('/')}>Back to Home</button>
                <button type="button" className="switch-page-btn" onClick={() => navigate('/register')}>New to us? Sign Up</button>
                <h2 className="login-title">Login</h2>
                
                <form onSubmit={handleLoginClick}>
                    <FormInput 
                        label="Username" 
                        type="text" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                        error={errorMessage}
                    />

                    <FormInput 
                        label="Password" 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        error={errorMessage}
                    />

                    <div className="login-form-actions">
                        <Button type="submit" variant="primary">
                            Sign In
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;