import './Navbar.css';
import React from 'react';
import { useState, useContext} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CartDrawer from './CartDrawer';
import { CartContext } from '../context/CartContext';
import SearchBar from './SearchBar';
import logoImg from '../assets/logo_cyan.png';
import Button from './Button';

// Navbar component for the top navigation.
const Navbar = ({ user, toggleTheme, currentTheme, onLogout }) => {
    const navigate = useNavigate();
    
    // Access cart items from context
    const { cartItems } = useContext(CartContext); 
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const uniqueRestaurants = new Set();
    let totalDeliveryFee = 0;
    cartItems.forEach(item => {
        if (!uniqueRestaurants.has(item.restaurantId)) {
            uniqueRestaurants.add(item.restaurantId);
            totalDeliveryFee += item.deliveryFee || 0;
        }
    });
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) + totalDeliveryFee;
    
    const [isCartOpen, setIsCartOpen] = useState(false);

    return (
        <nav className="navbar-container">
            {/* Logo and Home Link */}
            <Link to="/" className="navbar-logo-link">
                <img 
                    src={logoImg} 
                    alt="GiveByte Logo" 
                    className="navbar-logo-image" 
                />    
            </Link>

            <SearchBar />
            
            <div className="navbar-actions">
                {/* Conditional rendering based on user authentication state */}
                {user ? (
                    <>
                    {/* Render the cart button ONLY if a user is logged in AND the cart is not empty */}
                    {user && user.role !== 'owner' && totalItems > 0 && (
                        <button 
                            className="cart-toggle-btn" 
                            onClick={() => setIsCartOpen(true)}
                        >
                            <span className="cart-price">₪{totalPrice.toFixed(2)}</span>
                            <span className="cart-badge">{totalItems}</span>
                        </button>
                    )}
                    
                    {/* Role-based navigation button */}
                    {user.role === 'owner' ? (
                        <Button variant="history-btn" onClick={() => navigate('/manage-restaurants')}>
                            Manage Restaurants
                        </Button>
                    ) : (
                        <Button variant="history-btn" onClick={() => navigate('/orders')}>
                            Past Orders
                        </Button>
                    )}

                    {/* User Profile - user's name, image and a logout button*/}
                    <div 
                        className={`user-profile ${user.role !== 'owner' ? 'clickable-profile' : ''}`}
                        onClick={() => user.role !== 'owner' && navigate('/profile')}
                    >
                        <span className="user-name">Hi, {user.name}!</span>
                        {user.image && (<img src={user.image} alt={`${user.name}'s profile`} className="user-avatar" />)}
                    </div>

                    {/* Theme toggle button */}
                    <button className="theme-toggle-btn" onClick={toggleTheme}>
                        {currentTheme === 'light' ? '🌙 Dark' : '☀️ Light'}
                    </button>
                    
                    {/* Logout button */}
                    <button className="btn-logout" onClick={onLogout}>
                        Log out
                    </button>
                </>
                ) : (
                    <div className="auth-buttons">
                        <Link to="/login" className="btn-login">
                            Log in
                        </Link>
                        <Link to="/register" className="btn-signup">
                            Sign up
                        </Link>
                    </div>
                )}
            </div>
            {/* Cart Drawer Component */}
            {user?.role !== 'owner' && (
                <CartDrawer 
                    isOpen={isCartOpen} 
                    onClose={() => setIsCartOpen(false)} 
                />
            )}
        </nav>
    );
};

export default Navbar;