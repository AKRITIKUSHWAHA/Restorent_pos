const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurantpos';
    const conn = await mongoose.connect(mongoURI);
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB] Connection error: ${error.message}`);
    // Do not exit process so that the rest of the app (MySQL parts) can still run if needed,
    // or exit if you strictly want MongoDB to be required. 
    // For now, we just log the error.
  }
};

module.exports = connectDB;
