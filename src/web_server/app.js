require('dotenv').config({ path: '../../.env' });
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = process.env.MVC_PORT || 3000;

const mongoose = require('mongoose');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1); // Exit process with failure
  }
};

// Routers
const userRouter = require('./routes/userRoutes');
const restaurantRouter = require('./routes/restaurantRoutes');
const ordersRouter = require('./routes/orderRoutes');
const searchRouter = require('./routes/searchRoutes');
const recommendationRouter = require('./routes/recommendationRoutes');

// Middleware and Routes
app.use(cors()); 
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/api', userRouter);
app.use('/api/restaurants', restaurantRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/search', searchRouter);
app.use('/api/recommendations', recommendationRouter);

/*
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
*/

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}).catch(err => {
    console.error('Failed to connect to MongoDB:', err);
});