const dns = require('dns');
dns.setServers(['8.8.8.8']);

const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

const app = express();

// Load environment variables
require('dotenv').config();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const healthRoutes = require('./routes/healthRoutes');
app.use('/api', healthRoutes);

const applicationRoutes = require('./routes/applicationRoutes');
app.use('/api/applications', applicationRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// Catch-all for unmatched routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server and connect to MongoDB
const PORT = process.env.PORT || 5000;

if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
}

// Export app for testing
module.exports = app;
