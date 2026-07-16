const mongoose = require('mongoose');

const ContactInquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  phone: {
    type: String,
    trim: true
  },
  serviceOfInterest: {
    type: String,
    default: 'General Agency Inquiry'
  },
  message: {
    type: String,
    required: [true, 'Message content is required']
  },
  status: {
    type: String,
    enum: ['New', 'Read', 'Responded', 'Archived'],
    default: 'New'
  }
}, {
  timestamps: true
});

module.exports = mongoose.models.ContactInquiry || mongoose.model('ContactInquiry', ContactInquirySchema);
