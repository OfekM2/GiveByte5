import { fetchRestaurants } from '../services/api';

/**
 * Load all restaurants from the backend API.
 * Manages loading and error state via the provided setters.
 */
export const loadRestaurants = async (setRestaurants, setError, setIsLoading) => {
  try {
    setIsLoading(true);
    const data = await fetchRestaurants();
    setRestaurants(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
};

/**
 * Filter restaurants by selected category.
 * Returns all restaurants when selectedCategory is null.
 */
export const filterByCategory = (restaurants, selectedCategory) => {
  if (!selectedCategory) return restaurants;
  return restaurants.filter(r => r.category === selectedCategory);
};

/**
 * Toggle category selection — tap the same category again to deselect.
 * @returns {string|null} The new selected category, or null if deselected.
 */
export const toggleCategory = (categoryName, currentCategory) => {
  return currentCategory === categoryName ? null : categoryName;
};

export const normalizeLocation = (location) => {
  if (!location || typeof location !== 'object') {
    return null;
  }

  const x = Number(location.x);
  const y = Number(location.y);

  if (Number.isNaN(x) || Number.isNaN(y)) {
    return null;
  }

  return { x, y };
};

// Calculate Euclidean distance between two geolocation points
export const calculateDistance = (userLocation, restaurantLocation) => {
  // Fallback: if a location is missing, return Infinity so it appears last in the sorted list
  const normalizedUserLocation = normalizeLocation(userLocation);
  const normalizedRestaurantLocation = normalizeLocation(restaurantLocation);

  if (!normalizedUserLocation || !normalizedRestaurantLocation) return Infinity; 
  
  const { x: x1, y: y1 } = normalizedUserLocation;
  const { x: x2, y: y2 } = normalizedRestaurantLocation;
  
  const rawDistance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  // Multiply by 1000 to convert small degree differences into a meaningful scale 
  // that can be interpreted as travel time in minutes.
  return rawDistance * 1000;
};
