const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { initDatabase, sequelize } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json());

// Register API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));

// Basic health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', time: new Date() });
});

// Bootstrapping function
async function startServer() {
  // Ensure database exists and connect
  await initDatabase();
  
  // Sync schemas
  await sequelize.sync({ force: false });
  console.log('Database tables verified and synced.');

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch(error => {
  console.error('Failed to start server:', error);
});
