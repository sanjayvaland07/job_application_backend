const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log(process.env.MONGODB_URI)
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('mongodb connected successfully');
  } catch (error) {
    console.error('mongodb connection failed:', error.message);
  }
};

module.exports = connectDB;