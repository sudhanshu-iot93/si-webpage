const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { connectToDatabase } = require('./db');
const auditHandler = require('./audit');
const contactHandler = require('./contact');
const chatHandler = require('./chat');
const healthHandler = require('./health');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files from workspace root
app.use(express.static(path.join(__dirname, '..')));

// API Routes wrapper for Express handling
const expressWrap = (handler) => async (req, res, next) => {
  try {
    await handler(req, res);
  } catch (err) {
    next(err);
  }
};

app.all('/api/audit', expressWrap(auditHandler));
app.all('/api/contact', expressWrap(contactHandler));
app.all('/api/chat', expressWrap(chatHandler));
app.all('/api/health', expressWrap(healthHandler));

// Fallback routing to SPA index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('⚠️ Server Error:', err.stack);
  res.status(500).json({ success: false, error: err.message || 'Internal Server Error' });
});

// Start Express Server only when executed directly (not when imported by Vercel serverless functions)
if (require.main === module) {
  connectToDatabase().then(() => {
    app.listen(PORT, () => {
      console.log(`\n🚀 Sanghvi Infotech Full-Stack MERN Server running on http://localhost:${PORT}`);
      console.log(`📡 Health Check Endpoint: http://localhost:${PORT}/api/health\n`);
    });
  }).catch((err) => {
    console.warn(`⚠️ MongoDB not connected locally (${err.message}). Starting Express server in offline fallback mode...`);
    app.listen(PORT, () => {
      console.log(`\n🚀 Sanghvi Infotech Full-Stack MERN Server running (Offline Fallback Mode) on http://localhost:${PORT}\n`);
    });
  });
}

module.exports = app;
