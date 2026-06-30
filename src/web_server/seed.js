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

  // Insert a sample order for 'john' from 'Bella Pasta'
  const john = createdUsers.find(u => u.username === 'john');
  const bellaPasta = createdRestaurants.find(r => r.name === 'Bella Pasta');
  if (john && bellaPasta) {
    const pastaProducts = await Product.find({ restaurantId: bellaPasta._id });
    if (pastaProducts.length > 0) {
      const orderItems = pastaProducts.slice(0, 2).map(p => ({
        productId: p._id,
        productName: p.name,
        quantity: 1,
        productPrice: p.price,
        itemPrice: p.price
      }));
      const totalPrice = orderItems.reduce((sum, item) => sum + item.itemPrice, 0) + (bellaPasta.deliveryFee || 0);

      await Order.create({
        userId: john._id,
        restaurantId: bellaPasta._id,
        date: new Date().toISOString(),
        items: orderItems,
        totalPrice: totalPrice
      });
      console.log("Inserted 1 sample order for 'john'.\n");
    }
  }

  // Insert a sample order for 'bob' from 'Tokyo Roll'
  const bob = createdUsers.find(u => u.username === 'bob');
  const tokyoRollForBob = createdRestaurants.find(r => r.name === 'Tokyo Roll');
  if (bob && tokyoRollForBob) {
    const tokyoProducts = await Product.find({ restaurantId: tokyoRollForBob._id });
    if (tokyoProducts.length > 0) {
      const orderItems = tokyoProducts.slice(0, 2).map(p => ({
        productId: p._id,
        productName: p.name,
        quantity: 1,
        productPrice: p.price,
        itemPrice: p.price
      }));
      const totalPrice = orderItems.reduce((sum, item) => sum + item.itemPrice, 0) + (tokyoRollForBob.deliveryFee || 0);

      await Order.create({
        userId: bob._id,
        restaurantId: tokyoRollForBob._id,
        date: new Date().toISOString(),
        items: orderItems,
        totalPrice: totalPrice
      });
      console.log("Inserted 1 sample order for 'bob'.\n");
    }
  }

  // Seed the C++ server with realistic views via TCP to keep memory in sync
  const admin = createdUsers.find(u => u.username === 'admin');
  const tokyoRoll = createdRestaurants.find(r => r.name === 'Tokyo Roll');

  if (john && admin && bellaPasta && tokyoRoll) {
      const { sendCommandToTCP } = require('./services/tcpClient');
      const recordView = async (userId, productId) => {
          let res = await sendCommandToTCP(`PATCH ${userId} ${productId}`);
          if (res.startsWith('404')) {
              await sendCommandToTCP(`POST ${userId} ${productId}`);
          }
      };

      const bellaProducts = await Product.find({ restaurantId: bellaPasta._id });
      const tokyoProducts = await Product.find({ restaurantId: tokyoRoll._id });
      
      // John viewed Bella Pasta's products
      for (const p of bellaProducts) {
          await recordView(john._id, p._id);
      }
      // Admin viewed Bella Pasta's products AND Tokyo Roll's products
      for (const p of bellaProducts) {
          await recordView(admin._id, p._id);
      }
      for (const p of tokyoProducts) {
          await recordView(admin._id, p._id);
      }
      console.log(`Seeded C++ memory with ${bellaProducts.length * 2 + tokyoProducts.length} views via TCP.`);
  }

  // Summary
  console.log('── Seed Complete ──');
  console.log(`  Users:       ${createdUsers.length}`);
  console.log(`  Restaurants: ${createdRestaurants.length}`);
  console.log(`  Products:    ${productCount}`);
  console.log('\nTest credentials:');
  console.log('  Customer → username: john, password: John1234');
  console.log('  Customer → username: bob, password: Bob12345');
  console.log('  Admin    → username: admin, password: Admin1234');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
