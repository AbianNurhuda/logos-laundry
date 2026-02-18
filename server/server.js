const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const adminRoutes = require('./routes/admin');
const serviceRoutes = require('./routes/services');
const orderRoutes = require('./routes/orders');
const settingsRoutes = require('./routes/settings');

app.use('/api/admin', adminRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/settings', settingsRoutes);

// Health Check
app.get('/', (req, res) => {
  res.send('LOGOS Laundry API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
