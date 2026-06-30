// ──────────────────────────────────────────────────────────
// MongoDB Seed Script for GiveByte
// Run: node src/web_server/seed.js
// Or:  automatically via Docker (mounted into mongo init dir)
//
// Seeds the database with sample users, restaurants, and
// products so a checker can test the app immediately.
// ──────────────────────────────────────────────────────────

require('dotenv').config({ path: '../../.env' });
const mongoose = require('mongoose');
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const Product = require('./models/Product');
const Order = require('./models/Order');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/givebyte';

// ── Sample Data ──

const users = [
  {
    username: 'john',
    password: 'John1234',
    name: 'John Doe',
    phoneNumber: '0501234567',
    email: 'john@example.com',
    address: { x: 32.08, y: 34.78 },
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
    role: 'customer'
  },
  {
    username: 'bob',
    password: 'Bob12345',
    name: 'Bob Smith',
    phoneNumber: '0501234568',
    email: 'bob@example.com',
    address: { x: 32.09, y: 34.79 },
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
    role: 'customer'
  },
  {
    username: 'admin',
    password: 'Admin1234',
    name: 'Admin User',
    phoneNumber: '0509876543',
    email: 'admin@givebyte.com',
    address: { x: 32.07, y: 34.77 },
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    role: 'admin'
  },
  {
    username: 'alice',
    password: 'Alice1234',
    name: 'Alice Wonderland',
    phoneNumber: '0505555555',
    email: 'alice@example.com',
    address: { x: 32.06, y: 34.75 },
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    role: 'customer'
  },
  {
    username: 'owner1',
    password: 'Owner1234',
    name: 'First Owner',
    phoneNumber: '0501111111',
    email: 'owner1@example.com',
    address: { x: 32.08, y: 34.78 },
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=owner1',
    role: 'owner'
  },
  {
    username: 'owner2',
    password: 'Owner2222',
    name: 'Second Owner',
    phoneNumber: '0502222222',
    email: 'owner2@example.com',
    address: { x: 32.07, y: 34.77 },
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=owner2',
    role: 'owner'
  }
];

const restaurants = [
  {
    name: 'Bella Pasta',
    address: { x: 32.08, y: 34.78 },
    phoneNumber: '0521111111',
    description: 'Authentic Italian pasta and pizza made with love.',
    category: 'Italian',
    rating: 4.7,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&h=250&fit=crop'
  },
  {
    name: 'Tokyo Roll',
    address: { x: 32.07, y: 34.77 },
    phoneNumber: '0522222222',
    description: 'Fresh sushi and Japanese cuisine.',
    category: 'Sushi',
    rating: 4.5,
    deliveryFee: 5,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=250&fit=crop'
  },
  {
    name: 'The Burger Joint',
    address: { x: 32.09, y: 34.79 },
    phoneNumber: '0523333333',
    description: 'Juicy burgers, crispy fries, and thick milkshakes.',
    category: 'Burger',
    rating: 4.8,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=250&fit=crop'
  },
  {
    name: 'Dragon Wok',
    address: { x: 32.06, y: 34.76 },
    phoneNumber: '0524444444',
    description: 'Traditional Chinese stir-fry and dim sum.',
    category: 'Chinese',
    rating: 4.3,
    deliveryFee: 8,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=250&fit=crop'
  },
  {
    name: 'El Fuego BBQ',
    address: { x: 32.10, y: 34.80 },
    phoneNumber: '0525555555',
    description: 'Smoky barbecue ribs, brisket, and wings.',
    category: 'BBQ',
    rating: 4.6,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=250&fit=crop'
  },
  {
    name: 'La Boulangerie',
    address: { x: 32.085, y: 34.775 },
    phoneNumber: '0526666666',
    description: 'French bakery with fresh croissants, pastries, and coffee.',
    category: 'French',
    rating: 4.4,
    deliveryFee: 10,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=250&fit=crop'
  },
  {
    name: 'Curry House',
    address: { x: 32.075, y: 34.785 },
    phoneNumber: '0527777777',
    description: 'Flavorful Indian curries, naan, and tandoori dishes.',
    category: 'Indian',
    rating: 4.2,
    deliveryFee: 5,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=250&fit=crop'
  },
  {
    name: 'Taco Fiesta',
    address: { x: 32.09, y: 34.76 },
    phoneNumber: '0528888888',
    description: 'Authentic street tacos, burritos, and fresh guacamole.',
    category: 'Mexican',
    rating: 4.6,
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=250&fit=crop'
  },
  {
    name: 'Green Bowl',
    address: { x: 32.05, y: 34.74 },
    phoneNumber: '0529999999',
    description: 'Fresh organic salads, grain bowls, and smoothies.',
    category: 'Healthy',
    rating: 4.8,
    deliveryFee: 12,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop'
  },
  {
    name: 'Sweet Tooth',
    address: { x: 32.08, y: 34.79 },
    phoneNumber: '0520000000',
    description: 'Artisanal ice cream, decadent sundaes, and fresh waffles.',
    category: 'Dessert',
    rating: 4.9,
    deliveryFee: 5,
    image: 'https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=400&h=250&fit=crop'
  }
];

// Products will be inserted per-restaurant after restaurants are created
const productsByRestaurant = {
  'Bella Pasta': [
    { name: 'Spaghetti Carbonara', type: 'Main', price: 52, description: 'Classic Roman pasta with egg, pecorino, and guanciale.', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&h=200&fit=crop' },
    { name: 'Margherita Pizza', type: 'Main', price: 45, description: 'Fresh mozzarella, tomato sauce, and basil.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop' },
    { name: 'Tiramisu', type: 'Dessert', price: 32, description: 'Classic Italian dessert with mascarpone and espresso.', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=200&fit=crop' },
  ],
  'Tokyo Roll': [
    { name: 'Salmon Nigiri (8 pcs)', type: 'Main', price: 48, description: 'Fresh Atlantic salmon over seasoned rice.', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=200&fit=crop' },
    { name: 'Spicy Tuna Roll', type: 'Main', price: 42, description: 'Tuna, spicy mayo, and cucumber.', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=200&fit=crop' },
    { name: 'Miso Soup', type: 'Side', price: 15, description: 'Traditional Japanese soybean soup with tofu and seaweed.', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=300&h=200&fit=crop' },
  ],
  'The Burger Joint': [
    { name: 'Classic Smash Burger', type: 'Main', price: 49, description: 'Double smashed patty, American cheese, pickles, and special sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop' },
    { name: 'Loaded Fries', type: 'Side', price: 28, description: 'Crispy fries with melted cheese, bacon, and jalapeños.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300&h=200&fit=crop' },
    { name: 'Oreo Milkshake', type: 'Drink', price: 22, description: 'Thick vanilla milkshake blended with Oreo cookies.', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop' },
  ],
  'Dragon Wok': [
    { name: 'Kung Pao Chicken', type: 'Main', price: 46, description: 'Spicy stir-fried chicken with peanuts and vegetables.', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&h=200&fit=crop' },
    { name: 'Vegetable Spring Rolls (4 pcs)', type: 'Side', price: 22, description: 'Crispy rolls filled with mixed vegetables.', image: 'https://images.unsplash.com/photo-1548507200-48e6513e6929?w=300&h=200&fit=crop' },
  ],
  'El Fuego BBQ': [
    { name: 'Smoked Brisket Plate', type: 'Main', price: 68, description: '12-hour smoked brisket with coleslaw and cornbread.', image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=300&h=200&fit=crop' },
    { name: 'BBQ Wings (10 pcs)', type: 'Main', price: 42, description: 'Grilled wings glazed with smoky BBQ sauce.', image: 'https://images.unsplash.com/photo-1527477396000-e27163b0bb24?w=300&h=200&fit=crop' },
  ],
  'Taco Fiesta': [
    { name: 'Carne Asada Tacos (3 pcs)', type: 'Main', price: 45, description: 'Grilled steak tacos with cilantro and onions on corn tortillas.', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&h=200&fit=crop' },
    { name: 'Chicken Burrito', type: 'Main', price: 48, description: 'Large flour tortilla filled with grilled chicken, rice, beans, and salsa.', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop' },
    { name: 'Guacamole & Chips', type: 'Side', price: 25, description: 'House-made guacamole served with crispy tortilla chips.', image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=300&h=200&fit=crop' },
  ],
  'Green Bowl': [
    { name: 'Quinoa Power Bowl', type: 'Main', price: 52, description: 'Quinoa, roasted sweet potatoes, kale, chickpeas, and tahini dressing.', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop' },
    { name: 'Green Goddess Smoothie', type: 'Drink', price: 28, description: 'Spinach, mango, banana, and coconut water.', image: 'https://images.unsplash.com/photo-1610970881699-44a5587ce578?w=300&h=200&fit=crop' },
    { name: 'Avocado Toast', type: 'Side', price: 35, description: 'Sourdough toast topped with mashed avocado, cherry tomatoes, and microgreens.', image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=300&h=200&fit=crop' },
  ],
  'Sweet Tooth': [
    { name: 'Chocolate Fudge Sundae', type: 'Dessert', price: 32, description: 'Three scoops of vanilla ice cream with hot fudge, whipped cream, and a cherry.', image: 'https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=300&h=200&fit=crop' },
    { name: 'Belgian Waffle', type: 'Dessert', price: 38, description: 'Warm waffle topped with fresh berries and maple syrup.', image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&h=200&fit=crop' },
  ],
};

// ── Seed Logic ──

async function seed() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGO_URI);
  console.log('Connected.\n');

  // Clear existing data
  await User.deleteMany({});
  await Restaurant.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});

  console.log('Cleared existing data.');

  // Insert users
  const createdUsers = await User.insertMany(users);
  console.log(`Inserted ${createdUsers.length} users.`);

  const owner1 = createdUsers.find(u => u.username === 'owner1');
  const owner2 = createdUsers.find(u => u.username === 'owner2');

  const restaurantsWithCreator = restaurants.map((r, index) => {
      return { ...r, creatorId: index % 2 === 0 ? owner1._id : owner2._id };
  });

  // Insert restaurants
  const createdRestaurants = await Restaurant.insertMany(restaurantsWithCreator);
  console.log(`Inserted ${createdRestaurants.length} restaurants.`);

  // Insert products linked to their restaurants
  let productCount = 0;
  for (const restaurant of createdRestaurants) {
    const products = productsByRestaurant[restaurant.name];
    if (products) {
      const withId = products.map(p => ({ ...p, restaurantId: restaurant._id }));
      await Product.insertMany(withId);
      productCount += withId.length;
    }
  }
  console.log(`Inserted ${productCount} products.`);

  // Helper to create an order
  const createOrder = async (username, restaurantName, numItems = 2) => {
    const user = createdUsers.find(u => u.username === username);
    const rest = createdRestaurants.find(r => r.name === restaurantName);
    if (!user || !rest) return;
    
    const prods = await Product.find({ restaurantId: rest._id });
    if (prods.length > 0) {
      const orderItems = prods.slice(0, numItems).map(p => ({
        productId: p._id,
        productName: p.name,
        quantity: 1,
        productPrice: p.price,
        itemPrice: p.price
      }));
      const totalPrice = orderItems.reduce((sum, item) => sum + item.itemPrice, 0) + (rest.deliveryFee || 0);

      await Order.create({
        userId: user._id,
        restaurantId: rest._id,
        date: new Date().toISOString(),
        items: orderItems,
        totalPrice: totalPrice
      });
      console.log(`Inserted order for '${username}' from '${restaurantName}'.`);
    }
  };

  // Alice orders
  await createOrder('alice', 'Green Bowl');
  await createOrder('alice', 'Tokyo Roll');

  // John orders
  await createOrder('john', 'Taco Fiesta');
  await createOrder('john', 'Tokyo Roll');

  // Bob orders
  await createOrder('bob', 'The Burger Joint');
  await createOrder('bob', 'El Fuego BBQ');

  // Seed the C++ server with realistic views via TCP to keep memory in sync
  const { sendCommandToTCP } = require('./services/tcpClient');
  
  const recordView = async (username, restaurantName) => {
    const user = createdUsers.find(u => u.username === username);
    const rest = createdRestaurants.find(r => r.name === restaurantName);
    if (!user || !rest) return;
    
    const prods = await Product.find({ restaurantId: rest._id });
    for (const p of prods) {
      let res = await sendCommandToTCP(`PATCH ${user._id} ${p._id}`);
      if (res && res.startsWith('404')) {
          await sendCommandToTCP(`POST ${user._id} ${p._id}`);
      }
    }
  };

  // Seed views corresponding to their orders to populate collaborative filtering model
  await recordView('alice', 'Tokyo Roll');
  await recordView('alice', 'Green Bowl');
  await recordView('john', 'Tokyo Roll');
  await recordView('john', 'Taco Fiesta');
  await recordView('bob', 'The Burger Joint');
  await recordView('bob', 'El Fuego BBQ');
  
  console.log('\nSeeded C++ memory with views via TCP for recommendations.\n');

  // Summary
  console.log('── Seed Complete ──');
  console.log(`  Users:       ${createdUsers.length}`);
  console.log(`  Restaurants: ${createdRestaurants.length}`);
  console.log(`  Products:    ${productCount}`);
  console.log('\nTest credentials:');
  console.log('  Customer → username: john, password: John1234');
  console.log('  Customer → username: bob, password: Bob12345');
  console.log('  Customer → username: alice, password: Alice1234');
  console.log('  Admin    → username: admin, password: Admin1234');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
