import { createOrder } from '../services/api';

/**
 * Calculate subtotal, total delivery fee, and overall total price.
 * @param {Array} cartItems 
 * @returns {Object} { itemsSubtotal, totalDeliveryFee, totalPrice }
 */
export function calculateCartTotals(cartItems) {
  const uniqueRestaurants = new Set();
  let totalDeliveryFee = 0;
  
  cartItems.forEach(item => {
    if (!uniqueRestaurants.has(item.restaurantId)) {
      uniqueRestaurants.add(item.restaurantId);
      totalDeliveryFee += item.deliveryFee || 0;
    }
  });

  const itemsSubtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalPrice = itemsSubtotal + totalDeliveryFee;

  return { itemsSubtotal, totalDeliveryFee, totalPrice };
}

/**
 * Group cart items by their restaurant ID.
 * @param {Array} cartItems 
 * @returns {Object} Grouped items keyed by restaurantId
 */
export function groupItemsByRestaurant(cartItems) {
  return cartItems.reduce((acc, item) => {
    if (!acc[item.restaurantId]) acc[item.restaurantId] = [];
    acc[item.restaurantId].push(item);
    return acc;
  }, {});
}

/**
 * Process the checkout by sending separate API requests for each restaurant.
 * @param {Array} cartItems 
 * @returns {Promise<void>}
 */
export async function processCheckout(cartItems) {
  if (cartItems.length === 0) return;

  const groupedItems = groupItemsByRestaurant(cartItems);

  for (const restaurantId in groupedItems) {
    const payload = {
      restaurantId: restaurantId,
      items: groupedItems[restaurantId].map(item => ({
        productId: item._id || item.id,
        productName: item.name,
        price: item.price,
        quantity: item.quantity
      }))
    };
    await createOrder(payload);
  }
}
