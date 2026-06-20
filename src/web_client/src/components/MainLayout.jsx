import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

// Layout component that wraps pages with a common Navbar
const MainLayout = ({ user, toggleTheme, currentTheme, onLogout, setTheme, navigate }) => {
  const { clearCart } = useContext(CartContext);
  
  const handleLogout = () => {
    clearCart(); // Clear the cart on logout
    onLogout(navigate, setTheme); // Call the passed in logout handler to clear user state and navigate in app.jsx
  }
  
  return (
    <>
      <Navbar 
        user={user} 
        toggleTheme={toggleTheme} 
        currentTheme={currentTheme} 
        onLogout={handleLogout}
      />
      <div className="main-content">
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;