const express = require('express');
const cors = require('cors');
const mongoose = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());



mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to the database');
});

// Import routes
const userRoutes = require('./routes/userRoute');

// Use routes
app.use('/api/users', userRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});