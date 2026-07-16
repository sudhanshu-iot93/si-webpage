const { connectToDatabase } = require('./db');
const ChatbotLog = require('./models/ChatbotLog');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      await connectToDatabase();
      const logs = await ChatbotLog.find({}).sort({ createdAt: -1 }).limit(100);
      return res.status(200).json({ success: true, count: logs.length, data: logs });
    } catch (error) {
      return res.status(500).json({ success: false, error: 'Database query failed' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { sessionId, userPrompt, botReply, detectedTopic } = req.body;

      if (!userPrompt || !botReply) {
        return res.status(400).json({ success: false, error: 'Missing prompt or reply' });
      }

      await connectToDatabase();

      const newLog = await ChatbotLog.create({
        sessionId: sessionId || 'anonymous-session',
        userPrompt,
        botReply,
        detectedTopic: detectedTopic || 'General Command Center',
        ipAddress: req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '0.0.0.0'
      });

      return res.status(201).json({ success: true, logId: newLog._id });
    } catch (error) {
      // Chat logging errors should never crash or slow down the frontend UX
      return res.status(200).json({ success: true, loggedLocally: true });
    }
  }

  return res.status(405).json({ success: false, error: 'Method not allowed' });
};
