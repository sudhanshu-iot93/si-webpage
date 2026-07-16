const { connectToDatabase } = require('./db');
const mongoose = require('mongoose');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  let dbStatus = 'Disconnected / Offline Mode';
  let dbConnectionState = 0;

  try {
    await connectToDatabase();
    dbConnectionState = mongoose.connection.readyState;
    if (dbConnectionState === 1) {
      dbStatus = 'Connected & Healthy';
    } else if (dbConnectionState === 2) {
      dbStatus = 'Connecting...';
    }
  } catch (error) {
    dbStatus = `Connection Error: ${error.message}`;
  }

  return res.status(200).json({
    status: 'ONLINE',
    agency: 'Sanghvi Infotech Command Center',
    version: '2.0.0',
    environment: process.env.VERCEL ? 'Vercel Serverless Edge' : 'Local Node Express Environment',
    timestamp: new Date().toISOString(),
    database: {
      status: dbStatus,
      stateCode: dbConnectionState,
      cluster: process.env.MONGODB_URI ? 'Configured via Environment Variables' : 'Local / Default Cluster'
    },
    services: [
      'WhatsApp Chatbots',
      'Instagram DMs & Comments Automation',
      'Google Profile Rank #1 Optimization',
      'Shared Staff Services',
      'AI Catalogue & Dynamic PDFs',
      'Web Designing & Glassmorphism',
      'Shopify E-commerce Consultancy',
      'Business Growth Consultancy',
      'Print Media Designing',
      'Google Review Automation',
      'Social Media Marketing'
    ],
    verifiedTouchpoints: {
      whatsapp: '+91 90813-93737',
      instagram: '@sanghvi_infotech',
      linktree: 'https://linktr.ee/sanghviinfotech',
      bankDetails: 'https://tr.ee/Ba6UN-3HVq',
      office: '203, 3rd Floor, Madhav Complex, Hospital Road, Bhuj, Gujarat 370001'
    }
  });
};
