
// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('❌ MONGODB_URI is missing. Add it to your .env file.');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, {
      // Options kept minimal; Mongoose 7+ sets good defaults
    });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
