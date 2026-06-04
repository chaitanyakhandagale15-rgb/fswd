const express = require('express');
const app = express();

// Import middleware
const logger = require('./middleware/logger');
const customHeader = require('./middleware/customHeader');
const auth = require('./middleware/auth');

// Import routes
const userRoutes = require('./routes/userRoutes');

// Built-in middleware
app.use(express.json());

// Custom middleware (order matters)
app.use(logger);
app.use(customHeader);

// Route with auth middleware
app.use('/user', auth, userRoutes);

// Basic route
app.get('/', (req, res) => {
    res.send("Welcome to Express Middleware Demo");
});

// Server start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});