const mongoose = require('mongoose');

const AuditLeadSchema = new mongoose.Schema({
  clientName: {
    type: String,
    required: [true, 'Client Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  companyName: {
    type: String,
    required: [true, 'Company Name is required'],
    trim: true,
    maxlength: [150, 'Company name cannot exceed 150 characters']
  },
  websiteOrSocialUrl: {
    type: String,
    trim: true,
    default: 'Not provided'
  },
  targetService: {
    type: String,
    required: [true, 'Target Service choice is required'],
    enum: [
      'WhatsApp Chatbots',
      'Instagram DMs & Comments Automation',
      'Google Profile Rank #1 & Reviews',
      'Shared Staff Services',
      'AI Catalogue',
      'Web Designing & Shopify',
      'Business Growth Consultancy',
      'Print Media Designing',
      'Social Media Marketing',
      'All 11 Services (Full 360° Audit)'
    ],
    default: 'All 11 Services (Full 360° Audit)'
  },
  phoneOrWhatsApp: {
    type: String,
    required: [true, 'Contact Number or WhatsApp is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Audit In Progress', 'Audit Delivered', 'Contacted', 'Converted'],
    default: 'Pending'
  },
  notes: {
    type: String,
    default: 'Captured automatically via Sanghvi Infotech interactive modal'
  },
  ipAddress: {
    type: String,
    default: '0.0.0.0'
  }
}, {
  timestamps: true
});

// Prevent model re-compilation in serverless environments
module.exports = mongoose.models.AuditLead || mongoose.model('AuditLead', AuditLeadSchema);
