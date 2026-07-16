const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./config/db'); // This imports the connection we just made

// 1. IMPORT YOUR NEW ROUTES HERE
const jobRoutes = require('./routes/jobRoutes');
// 1. Import the new application routes
const applicationRoutes = require('./routes/applicationRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // Allows us to accept JSON data from the frontend

// 2. USE YOUR ROUTES HERE
app.use('/api/jobs', jobRoutes);

//  Use the new application routes
app.use('/api/applications', applicationRoutes);
// A simple test route
app.get('/', (req, res) => {
    res.send('Welcome to the Job Board API!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});