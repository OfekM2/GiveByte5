/**
 * API service layer for communicating with the GiveByte backend.
 * All network requests should go through this module.
 */

const API_BASE_URL = 'http://localhost:8080'; // TODO: update with actual server URL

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
