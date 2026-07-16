const mongoose = require('mongoose');

const ChatbotLogSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  userPrompt: {
    type: String,
    required: true,
    trim: true
  },
  botReply: {
    type: String,
    required: true
  },
  detectedTopic: {
    type: String,
    enum: ['WhatsApp Chatbots', 'Instagram Automation', 'Google Profile Rank', 'Shared Staff', 'AI Catalogue', 'Shopify & Web Design', 'Growth Consultancy', 'Office Address & Contact', 'Linktree Hub', 'Bank Details', 'General Command Center'],
    default: 'General Command Center'
  },
  ipAddress: {
    type: String,
    default: '0.0.0.0'
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.ChatbotLog || mongoose.model('ChatbotLog', ChatbotLogSchema);
