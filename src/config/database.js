const mongoose = require('mongoose');

let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log('Connected to Database');
  } catch (error) {
    console.error('Error connecting to Database:', error);
    throw error; // Let the caller handle it — never call process.exit in serverless
  }
}

module.exports = connectDB;
