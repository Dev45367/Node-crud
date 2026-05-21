// app.js
const express = require('express');
const dotenv = require('dotenv');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/userRoutes'));

// Test Route
app.get('/', (req, res) => {
    res.send('✅ API is running...');
});

// Global Error Handler - Must be at the end
app.use(errorHandler);

module.exports = app;