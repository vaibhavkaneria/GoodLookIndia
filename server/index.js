const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

const allowedOrigins = (process.env.CLIENT_ORIGINS || 'http://localhost:4200')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

app.get('/', (req, res) => {
  res.send('API is running!');
});

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

const authRoutes = require('./models/routes/auth');
app.use('/api/auth', authRoutes);

const outfitsRoutes = require('./models/routes/outfits');
app.use('/api/outfits', outfitsRoutes);

const ordersRoutes = require('./models/routes/orders');
app.use('/api/orders', ordersRoutes);

const paymentsRoutes = require('./models/routes/payments');
app.use('/api/payments', paymentsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

