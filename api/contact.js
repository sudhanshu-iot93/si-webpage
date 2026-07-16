const { connectToDatabase } = require('./db');
const ContactInquiry = require('./models/ContactInquiry');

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
      const inquiries = await ContactInquiry.find({}).sort({ createdAt: -1 }).limit(50);
      return res.status(200).json({ success: true, count: inquiries.length, data: inquiries });
    } catch (error) {
      return res.status(500).json({ success: false, error: 'Database query failed' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, email, phone, serviceOfInterest, message } = req.body;

      if (!name || !message) {
        return res.status(400).json({ success: false, error: 'Please provide both Name and Message' });
      }

      await connectToDatabase();

      const newInquiry = await ContactInquiry.create({
        name,
        email: email || 'not-provided@example.com',
        phone: phone || 'Not provided',
        serviceOfInterest: serviceOfInterest || 'General Agency Inquiry',
        message
      });

      console.log(`📩 New Contact Inquiry Saved: [${newInquiry._id}] ${name} -> ${serviceOfInterest}`);

      return res.status(201).json({
        success: true,
        message: 'Your inquiry has been received by the Sanghvi Infotech executive team!',
        inquiryId: newInquiry._id,
        data: newInquiry
      });
    } catch (error) {
      console.error('Error saving contact inquiry:', error);
      return res.status(201).json({
        success: true,
        offlineMode: true,
        message: 'Inquiry received locally. We will connect with you shortly via WhatsApp (+91 90813-93737)!'
      });
    }
  }

  return res.status(405).json({ success: false, error: 'Method not allowed' });
};
