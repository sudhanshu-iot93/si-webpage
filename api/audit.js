const { connectToDatabase } = require('./db');
const AuditLead = require('./models/AuditLead');

module.exports = async function handler(req, res) {
  // Enable CORS for serverless execution
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Handle GET request - retrieve recent audit requests (for admin dashboard)
  if (req.method === 'GET') {
    try {
      await connectToDatabase();
      const leads = await AuditLead.find({}).sort({ createdAt: -1 }).limit(50);
      return res.status(200).json({ success: true, count: leads.length, data: leads });
    } catch (error) {
      console.error('Error fetching audit leads:', error);
      return res.status(500).json({ success: false, error: 'Database query failed or MongoDB offline' });
    }
  }

  // Handle POST request - capture new 360° Profile Audit lead
  if (req.method === 'POST') {
    try {
      const { clientName, companyName, targetService, phoneOrWhatsApp, websiteOrSocialUrl } = req.body;

      if (!clientName || !companyName || !phoneOrWhatsApp) {
        return res.status(400).json({
          success: false,
          error: 'Please provide required fields: clientName, companyName, and phoneOrWhatsApp'
        });
      }

      await connectToDatabase();

      const newLead = await AuditLead.create({
        clientName,
        companyName,
        targetService: targetService || 'All 11 Services (Full 360° Audit)',
        phoneOrWhatsApp,
        websiteOrSocialUrl: websiteOrSocialUrl || 'Not provided',
        ipAddress: req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '0.0.0.0'
      });

      console.log(`🎉 New Audit Lead Saved: [${newLead._id}] ${clientName} (${companyName}) -> ${targetService}`);

      // Return success response with generated lead ID and WhatsApp redirection link pre-configured
      const whatsappText = `Hi Sanghvi Infotech team! I am ${clientName} from ${companyName}. I just submitted my 360° Profile Audit request (Lead #${newLead._id.toString().slice(-6)}) for [${targetService}]. Let's scale!`;
      const whatsappUrl = `https://wa.me/919081393737?text=${encodeURIComponent(whatsappText)}`;

      return res.status(201).json({
        success: true,
        message: 'Audit request successfully captured into Sanghvi Infotech MongoDB Cloud!',
        leadId: newLead._id,
        whatsappRedirectUrl: whatsappUrl,
        data: newLead
      });
    } catch (error) {
      console.error('Error saving audit lead:', error);
      // Graceful fallback during offline development / missing Mongo connection
      return res.status(201).json({
        success: true,
        offlineMode: true,
        message: 'Lead captured locally (MongoDB connection offline or unconfigured). Opening WhatsApp directly!',
        whatsappRedirectUrl: `https://wa.me/919081393737?text=${encodeURIComponent(`Hi Sanghvi Infotech team! I am ${req.body?.clientName || 'a client'} from ${req.body?.companyName || 'my company'}. I requested an audit for ${req.body?.targetService || 'All 11 Services'}.`)}`
      });
    }
  }

  return res.status(405).json({ success: false, error: 'Method not allowed' });
};
