import './App.css';
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import RestaurantPage from './pages/RestaurantPage';
import HomePage from './pages/HomePage';
import MainLayout from "./components/MainLayout";
import NotFoundPage from "./pages/NotFoundPage";
import OrdersHistory from './pages/OrdersHistory';
import ProtectedRoute from './components/ProtectedRoute';
import ManageRestaurantsPage from './pages/ManageRestaurantsPage';
import RegisterRestaurantPage from './pages/RegisterRestaurantPage';
import ManageMenuPage from './pages/ManageMenuPage';
import RegisterMenuItemPage from './pages/RegisterMenuItemPage';
import UserProfile from './pages/UserProfile';
import { toggleTheme, handleLogout } from "./utils/appUtils";
import { CartProvider } from "./context/CartContext";
import { fetchUserDetails, getUserIdFromToken } from './utils/restaurantUtils';

function App() {
  const [theme, setTheme] = useState('light'); // Theme state global management
  const [user, setUser] = useState(null); // User state for authentication status
  const navigate = useNavigate(); // Hook for navigation

  // Check for JWT token on initial load
  useEffect(() => {
    const token = localStorage.getItem('jwt');
    
    const loadUser = async () => {
      if (!token) {
        setUser(null);
        return;
      }

      const userId = getUserIdFromToken(token);

      if (!userId) {
        setUser(null);
        return;
      }

      try {
        const userData = await fetchUserDetails(userId);
        setUser(userData);
      } catch (error) {
        console.error('Failed to load authenticated user:', error);
        setUser(null);
      }
    };

    loadUser();
  }, []);

  const handleLoginSuccess = (userData) => {
      setUser(userData);
    }

  return (
    /* The wrapper class changes dynamically based on the state */
    <div className={`app-wrapper ${theme}-mode`}>
      <CartProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage onLogin={handleLoginSuccess} />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Main layout routes */}
          <Route 
            element={
              <MainLayout 
                user={user} 
                toggleTheme={() => toggleTheme(setTheme)} 
                setTheme={setTheme}
                currentTheme={theme} 
                navigate={navigate}
                onLogout={handleLogout} 
              />
            }>
            {/* Passing the user state as a prop to HomePage to avoid duplicate API calls */}
            <Route path="/" element={<HomePage user={user} />} />
            <Route path="/restaurant/:id" element={<RestaurantPage user={user} />} />
            <Route path="/orders" element={<ProtectedRoute user={user} allowedRoles={['customer']}><OrdersHistory /></ProtectedRoute>} />
            <Route path="/manage-restaurants" element={<ProtectedRoute user={user} allowedRoles={['owner', 'admin']}><ManageRestaurantsPage user={user} /></ProtectedRoute>} />
            <Route path="/register-restaurant" element={<ProtectedRoute user={user} allowedRoles={['owner', 'admin']}><RegisterRestaurantPage user={user} /></ProtectedRoute>} />
            <Route path="/edit-restaurant/:id" element={<ProtectedRoute user={user} allowedRoles={['owner', 'admin']}><RegisterRestaurantPage user={user} /></ProtectedRoute>} />
            <Route path="/manage-menu/:restaurantId" element={<ProtectedRoute user={user} allowedRoles={['owner', 'admin']}><ManageMenuPage user={user} /></ProtectedRoute>} />
            <Route path="/register-menu-item/:restaurantId" element={<ProtectedRoute user={user} allowedRoles={['owner', 'admin']}><RegisterMenuItemPage user={user} /></ProtectedRoute>} />
            <Route path="/edit-menu-item/:restaurantId/:productId" element={<ProtectedRoute user={user} allowedRoles={['owner', 'admin']}><RegisterMenuItemPage user={user} /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute user={user} allowedRoles={['customer']}><UserProfile user={user}/></ProtectedRoute>} />
          </Route>

          {/* Catch all route for unknown URLs (404) */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </CartProvider>
    </div>
  );
}

export default App;