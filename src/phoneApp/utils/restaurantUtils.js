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
