require('dotenv').config();
const express = require("express");
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

const userRoutes = require("./Routes/User"); // Adjust path if needed

const app = express();
const port = process.env.PORT || 10000;

// Middlewares
app.use(cors({
    origin: 'http://localhost:3000', // your React app URL
    credentials: true                 // allow cookies
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/', userRoutes); // Recommended: use /users instead of /

app.get('/', (req, res) => {
    res.json({ message: 'Backend is running!' });
});

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB connected successfully');

  // Start server
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
})
.catch(err => console.error('MongoDB connection error:', err));
