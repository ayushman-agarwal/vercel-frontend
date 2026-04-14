require('dotenv').config();
const app = require('../src/app');
const connectDB = require('../src/config/database');

module.exports = async (req, res) => {
  try {
    await connectDB();
  } catch (err) {
    return res.status(503).json({ message: 'Service temporarily unavailable' });
  }
  return app(req, res);
};
