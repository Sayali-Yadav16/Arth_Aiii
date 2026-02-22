const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const taxRoutes = require('./routes/taxRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const path = require('path');

dotenv.config();

const app = express();

/* ✅ CORS CONFIGURATION (LOCAL + PRODUCTION) */
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, "") : null
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);

    // Normalize origin to compare (remove trailing slash if any, though browsers don't usually send it)
    const normalizedOrigin = origin.replace(/\/$/, "");

    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    } else {
      console.warn(`CORS blocked for origin: ${origin}`);
      return callback(new Error('CORS not allowed for this origin'));
    }
  },
  credentials: true
}));

/* ✅ BODY PARSER */
app.use(express.json());

/* ✅ SERVE FRONTEND (if you are using same repo build) */
app.use(express.static(path.join(__dirname, '..', 'frontend')));

/* ✅ API ROUTES */
app.use('/api/auth', authRoutes);
app.use('/api/tax', taxRoutes);
app.use('/api/chatbot', chatbotRoutes);

/* ✅ TEST ROUTE */
app.get('/', (req, res) => {
  res.json({ message: 'TaxBuddy backend running' });
});

/* ✅ GLOBAL ERROR HANDLER */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 4000;

/* ✅ START SERVER */
const server = app.listen(PORT, () => {
  console.log('Server running on port ${PORT}');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please stop the other process or set PORT env variable.`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
  }
});