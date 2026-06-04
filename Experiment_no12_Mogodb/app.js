require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());

// MongoDB Atlas Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log("Connection Error:", err));

// Routes Import
const studentRoutes = require('./routes/studentRoutes');
app.use('/api', studentRoutes);

// Default Route
app.get('/', (req, res) => {
    res.send("Student API Running...");
});

// Start Server
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});