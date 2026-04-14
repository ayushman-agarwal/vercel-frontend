const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const app = express();

const frontendOrigin = process.env.FRONTEND_ORIGIN;

app.use(cors({
  origin: frontendOrigin || /^http:\/\/localhost:\d+$/,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Rate limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many auth attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const reportLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: { message: 'Report generation limit reached. Please try again in an hour.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(globalLimiter);

/*require all the routes here */
const router = require('./routes/auth.routes');
const interviewRouter = require('./routes/interview.routes');

app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));

/*using all the routes here */
app.use('/api/auth', authLimiter, router);
app.use('/api/interview', reportLimiter, interviewRouter);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

module.exports = app;