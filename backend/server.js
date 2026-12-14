const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// 1. Middleware
app.use(cors()); 
app.use(express.json()); 

// 2. Connect to MongoDB (PASTE YOUR URL HERE)
// Remember to replace <username> and <password> with your actual database details!
const mongoURI ="mongodb+srv://admin:Myswap123@skillswap.wqqsxb8.mongodb.net/?appName=skillswap";

mongoose.connect(mongoURI)
  .then(() => console.log('📁 Connected to MongoDB database successfully!'))
  .catch((err) => console.error('❌ Database connection error:', err));

// 3. Sample Route
app.get('/api/skills', (req, res) => {
  res.json([
    { id: 1, user: "Alice", offers: "Web Development", wants: "Graphic Design" }
  ]);
});

// 4. Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running perfectly on port ${PORT}`);
});