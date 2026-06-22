/**
 * Hardcoded data for the HomeScreen design phase.
 * Object shapes match the web client API responses so swapping
 * to real data later requires changing only the import source.
 */

export const categories = [
  { id: '1', name: 'Italian', emoji: '🍝' },
  { id: '2', name: 'Mexican', emoji: '🌮' },
  { id: '3', name: 'Sushi', emoji: '🍣' },
  { id: '4', name: 'Burger', emoji: '🍔' },
  { id: '5', name: 'Wine Bar', emoji: '🍷' },
  { id: '6', name: 'French', emoji: '🥐' },
  { id: '7', name: 'Indian', emoji: '🍛' },
  { id: '8', name: 'Chinese', emoji: '🥡' },
  { id: '9', name: 'Thai', emoji: '🍜' },
  { id: '10', name: 'Greek', emoji: '🥙' },
  { id: '11', name: 'Steakhouse', emoji: '🥩' },
  { id: '12', name: 'Seafood', emoji: '🦐' },
  { id: '13', name: 'Bakery & Cafe', emoji: '☕' },
  { id: '14', name: 'Pizzeria', emoji: '🍕' },
  { id: '15', name: 'BBQ', emoji: '🔥' },
];

export const dummyRestaurants = [
  {
    id: '1',
    name: 'Bella Pasta',
    category: 'Italian',
    rating: 4.7,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&h=250&fit=crop',
    address: { lat: 32.08, lon: 34.78 },
  },
  {
    id: '2',
    name: 'Tokyo Roll',
    category: 'Sushi',
    rating: 4.5,
    deliveryFee: 5,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=250&fit=crop',
    address: { lat: 32.07, lon: 34.77 },
  },
  {
    id: '3',
    name: 'The Burger Joint',
    category: 'Burger',
    rating: 4.8,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=250&fit=crop',
    address: { lat: 32.09, lon: 34.79 },
  },
  {
    id: '4',
    name: 'Dragon Wok',
    category: 'Chinese',
    rating: 4.3,
    deliveryFee: 8,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=250&fit=crop',
    address: { lat: 32.06, lon: 34.76 },
  },
  {
    id: '5',
    name: 'El Fuego BBQ',
    category: 'BBQ',
    rating: 4.6,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=250&fit=crop',
    address: { lat: 32.10, lon: 34.80 },
  },
];
