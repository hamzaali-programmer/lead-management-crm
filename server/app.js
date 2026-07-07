const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./config/db');
const leadRoutes = require('./routes/leadRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ============================
// Middleware
// ============================
app.use(cors());
app.use(express.json());

// ============================
// Health Check Route
// ============================
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');

    res.status(200).json({
      success: true,
      status: 'ok',
      message: 'Server and Database connected successfully.'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      status: 'error',
      message: 'Database connection failed.',
      error: error.message
    });
  }
});

// ============================
// API Routes
// ============================
app.use('/api/leads', leadRoutes);

// ============================
// Global Error Handler
// ============================
app.use(errorHandler);

// ============================
// Start Server (Disabled for Vercel)
// ============================
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log('=================================');
//   console.log(`🚀 Server is running on Port ${PORT}`);
//   console.log('=================================');
// });

module.exports = app;