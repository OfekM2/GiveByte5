require('dotenv').config({ path: '../../.env' });
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = process.env.MVC_PORT || 3000;

// Routers
const userRouter = require('./routes/userRoutes');
const restaurantRouter = require('./routes/restaurantRoutes');
const ordersRouter = require('./routes/orderRoutes');
const searchRouter = require('./routes/searchRoutes');

// Middleware and Routes
app.use(cors()); 
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/api', userRouter);
app.use('/api/restaurants', restaurantRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/search', searchRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});