const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', true);

    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB Initial Connection Error:', error.message);
    process.exit(1);
  }
};

/* Handle runtime connection errors */
mongoose.connection.on('error', (err) => {
  console.error('MongoDB Runtime Error:', err);
});

/* Graceful shutdown */
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('MongoDB connection closed due to app termination');
  process.exit(0);
});

module.exports = connectDB;
