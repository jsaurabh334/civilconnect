const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Check if variable exists
    if (!process.env.MONGO_DB) {
      throw new Error('MongoDB connection string (MONGO_DB) is missing in .env');
    }

    // Optional: log the environment status (hide credentials)
    console.log('Connecting to MongoDB...');

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_DB);

    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
