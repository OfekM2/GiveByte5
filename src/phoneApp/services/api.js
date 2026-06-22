import Constants from 'expo-constants';

/**
 * API service layer for communicating with the GiveByte backend.
 * All network requests should go through this module.
 */

// Dynamically extract the host IP address from the Expo configuration.
// This allows the app to communicate with the local backend (port 3000)
// on both physical devices and emulators/simulators.
const getApiBaseUrl = () => {
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:3000`;
  }
  // Fallback to localhost if hostUri is not available
  return 'http://localhost:3000';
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
  } catch (e) {
    console.error('Failed to parse JWT payload', e);
  }

  return { success: true };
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
