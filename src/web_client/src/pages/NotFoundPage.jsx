import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
    return (
        <div className="not-found-container">
            <div className="not-found-content">
                <h1 className="not-found-title">404</h1>
                <h2 className="not-found-subtitle">Page Not Found</h2>
                <p className="not-found-text">
                    The page you are looking for doesn't exist or has been moved.
                </p>
                
                {/* Router link to safely navigate back to the main page */}
                <Link to="/" className="home-button">
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default NotFoundPage;