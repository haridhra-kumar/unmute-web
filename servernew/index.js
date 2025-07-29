require('dotenv').config();
console.log('Backend server starting, using ADMIN_EMAIL:', process.env.ADMIN_EMAIL);
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// Make sure to add .env to your .gitignore file!

const authRoutes = require('./routes/auth');
const sessionRoutes = require('./routes/session');
const adminLoginRoutes = require('./routes/adminLogin');
const moodRoutes = require('./routes/mood');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests
app.options('*', cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api', adminLoginRoutes);
app.use('/api/mood', moodRoutes);

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/unmutereact';
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 