require('dotenv').config();
console.log('Loaded MONGO_DB:', process.env.PORT);

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const shiftRoutes = require('./routes/shifts');

const app = express();
connectDB();

app.use(cors({
  origin: 'http://localhost:5173', // your React dev server
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/shifts', shiftRoutes);

// Health
app.get('/api/health', (req, res) => res.json({ ok: true, timestamp: new Date() }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
