import Constants from 'expo-constants';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * API service layer for communicating with the GiveByte backend.
 * All network requests should go through this module.
 */

// Dynamically extract the host IP address from the Expo configuration or linking URI.
// This allows the app to communicate with the local backend (port 3000)
// on both physical devices and emulators/simulators.
const getApiBaseUrl = () => {
  let hostUri = Constants.expoConfig?.hostUri;
  
  // Fallback to linkingUri (standard in Expo SDK 54 for deep linking/bundling addresses)
  if (!hostUri && Constants.linkingUri) {
    const match = Constants.linkingUri.match(/^(?:exp|https?):\/\/([^:/]+)/);
    if (match && match[1]) {
      hostUri = match[1];
    }
  }

  if (hostUri) {
    let ip = hostUri.split(':')[0];
    
    // Resolve Android Emulator localhost loopback
    if ((ip === 'localhost' || ip === '127.0.0.1') && Platform.OS === 'android') {
      ip = '10.0.2.2';
    }
    return `http://${ip}:3000`;
  }
  
  // Fallback for emulator localhost or android loopback
  return Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';
};

const API_BASE_URL = getApiBaseUrl();
console.log('Backend API Base URL configured to:', API_BASE_URL);

let currentUser = null;
let currentToken = null;

/**
 * Base64 decoder helper in case global atob is not available.
 */
const base64Decode = (str) => {
  if (typeof atob === 'function') {
    return atob(str);
  }
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
  let buffer = '';
  str = String(str).replace(/=+$/, '');
  for (let i = 0, bc = 0, bs = 0; i < str.length; i++) {
    const char = str.charAt(i);
    const idx = chars.indexOf(char);
    if (idx === -1) continue;
    bs = bc % 4 ? bs * 64 + idx : idx;
    if (bc++ % 4) {
      buffer += String.fromCharCode(255 & (bs >> ((-2 * bc) & 6)));
    }
  }
  return buffer;
};

/**
 * Attempt to log in with the given credentials.
 * @param {string} username
 * @param {string} password
 * @returns {Promise<object>} The response data from the server.
 */
export async function login(username, password) {
  console.log('API login called with', username);
  const response = await fetch(`${API_BASE_URL}/api/tokens`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Invalid username or password');
  }

  const data = await response.json();
  currentToken = data.token;

  try {
    const payloadBase64 = data.token.split('.')[1];
    const payloadJson = base64Decode(payloadBase64);
    const payload = JSON.parse(payloadJson);
    currentUser = { id: payload.userId };
    
    // Fetch full profile immediately to get the role
    const fullProfile = await fetchUserProfile();
    currentUser = fullProfile;
  } catch (e) {
    console.error('Failed to parse JWT payload or fetch profile', e);
  }

  return { success: true };
}

/**
 * Register a new user (customer).
 * @param {object} userData - { username, password, name, phoneNumber, email, address, image, role }
 * @returns {Promise<object>} The created user object from the server.
 */
export async function register(userData) {
  console.log('API register called for', userData.username);
  const response = await fetch(`${API_BASE_URL}/api/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Registration failed. Please try again.');
  }

  return response.json();
}

/**
 * Get the currently logged-in user context.
 */
export function getCurrentUser() {
  return currentUser;
}

/**
 * Log out the current user and clear local state.
 */
export function logout() {
  currentUser = null;
  currentToken = null;
}

/**
 * Fetch the currently logged-in user's profile details.
 */
export async function fetchUserProfile() {
  if (!currentUser || !currentUser.id) {
    throw new Error('No user is currently logged in');
  }

  const headers = {};
  if (currentToken) {
    headers['Authorization'] = `Bearer ${currentToken}`;
  }

  const response = await fetch(`${API_BASE_URL}/api/users/${currentUser.id}`, { headers });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to fetch user profile');
  }
  return response.json();
}

/**
 * Fetch all restaurants from the backend.
 * @returns {Promise<Array>} Array of restaurant objects.
 */
export async function fetchRestaurants() {
  const response = await fetch(`${API_BASE_URL}/api/restaurants`);
  if (!response.ok) {
    throw new Error('Failed to fetch restaurants');
  }
  return response.json();
}

/**
 * Search restaurants and products by a search query string.
 * @param {string} query The search query string
 * @returns {Promise<object>} Search results { restaurants, products }
 */
export async function searchDatabase(query) {
  const response = await fetch(`${API_BASE_URL}/api/search/${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Failed to perform search');
  }
  return response.json();
}

/**
 * Fetch the currently logged-in user's order history.
 */
export async function fetchUserOrders() {
  if (!currentUser || !currentUser.id) {
    throw new Error('No user is currently logged in');
  }

  const headers = {};
  if (currentToken) {
    headers['Authorization'] = `Bearer ${currentToken}`;
  }

  const response = await fetch(`${API_BASE_URL}/api/orders`, { headers });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to fetch orders');
  }
  return response.json();
}

/**
 * Fetch products for a specific restaurant.
 * @param {string} restaurantId The ID of the restaurant
 * @returns {Promise<Array>} Array of product objects.
 */
export async function fetchRestaurantProducts(restaurantId) {
  const response = await fetch(`${API_BASE_URL}/api/restaurants/${restaurantId}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch restaurant products');
  }
  return response.json();
}

/**
 * Create a new order.
 * @param {object} payload The order details { restaurantId, items }
 */
export async function createOrder(payload) {
  if (!currentUser || !currentUser.id) {
    throw new Error('No user is currently logged in');
  }

  const headers = { 'Content-Type': 'application/json' };
  if (currentToken) {
    headers['Authorization'] = `Bearer ${currentToken}`;
  }

  const response = await fetch(`${API_BASE_URL}/api/orders`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to place order');
  }
  return response.headers.get('Location');
}

/**
 * Record a product view for analytics (triggers the TCP server).
 * @param {string} restaurantId 
 * @param {string} productId 
 */
export async function recordProductView(restaurantId, productId) {
  if (!currentToken) return; // Silent return if not logged in

  try {
    await AsyncStorage.setItem('@last_viewed_product', productId);

    await fetch(`${API_BASE_URL}/api/restaurants/${restaurantId}/products/${productId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${currentToken}`
      }
    });
  } catch (error) {
    console.error("Failed to trigger product view update:", error);
  }
}

export async function getRecommendations(productId) {
  if (!currentToken) return [];

  try {
    const response = await fetch(`${API_BASE_URL}/api/recommendations/${productId}`, {
      headers: { 'Authorization': `Bearer ${currentToken}` }
    });
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch recommendations:", error);
    return [];
  }
}

// ==========================================
// BUSINESS OWNER ENDPOINTS
// ==========================================

export async function createRestaurant(payload) {
  const headers = { 'Content-Type': 'application/json' };
  if (currentToken) headers['Authorization'] = `Bearer ${currentToken}`;

  const response = await fetch(`${API_BASE_URL}/api/restaurants`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to create restaurant');
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function updateRestaurant(id, payload) {
  const headers = { 'Content-Type': 'application/json' };
  if (currentToken) headers['Authorization'] = `Bearer ${currentToken}`;

  const response = await fetch(`${API_BASE_URL}/api/restaurants/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to update restaurant');
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function deleteRestaurant(id) {
  const headers = {};
  if (currentToken) headers['Authorization'] = `Bearer ${currentToken}`;

  const response = await fetch(`${API_BASE_URL}/api/restaurants/${id}`, {
    method: 'DELETE',
    headers
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to delete restaurant');
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function createProduct(restaurantId, payload) {
  const headers = { 'Content-Type': 'application/json' };
  if (currentToken) headers['Authorization'] = `Bearer ${currentToken}`;

  const response = await fetch(`${API_BASE_URL}/api/restaurants/${restaurantId}/products`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to create product');
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function updateProduct(restaurantId, productId, payload) {
  const headers = { 'Content-Type': 'application/json' };
  if (currentToken) headers['Authorization'] = `Bearer ${currentToken}`;

  const response = await fetch(`${API_BASE_URL}/api/restaurants/${restaurantId}/products/${productId}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to update product');
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export async function deleteProduct(restaurantId, productId) {
  const headers = {};
  if (currentToken) headers['Authorization'] = `Bearer ${currentToken}`;

  const response = await fetch(`${API_BASE_URL}/api/restaurants/${restaurantId}/products/${productId}`, {
    method: 'DELETE',
    headers
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to delete product');
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}
