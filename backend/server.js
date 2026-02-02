const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const taskRoutes = require('./routes/tasks');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware (Allows the frontend to talk to this backend)
app.use(cors());
app.use(express.json());
app.use('/tasks', taskRoutes);// Allows us to parse JSON bodies

// Basic test route
app.get('/', (req, res) => {
    res.send('Task Manager API is running');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});