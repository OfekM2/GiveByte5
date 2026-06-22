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

/**
 * Attempt to log in with the given credentials.
 * @param {string} username
 * @param {string} password
 * @returns {Promise<object>} The response data from the server.
 */
export async function login(username, password) {
  // TODO: connect to the real login endpoint
  console.log('API login called with', username);

  // Placeholder – replace with actual fetch/axios call:
  // const response = await fetch(`${API_BASE_URL}/login`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ username, password }),
  // });
  // return response.json();

  return { success: true };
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
