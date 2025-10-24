const axios = require('axios');

module.exports = async function sendWhatsApp(toPhoneNumber, message) {
  if (!process.env.WHATSAPP_TOKEN || !process.env.WHATSAPP_PHONE_NUMBER_ID) {
    throw new Error('Missing WhatsApp env vars (WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID)');
  }

  // Expect numbers like "918056645757" (country code + number, no leading +)
  const url = `https://graph.facebook.com/v16.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  const body = {
    messaging_product: 'whatsapp',
    to: toPhoneNumber,
    type: 'text',
    text: { body: message }
  };
  const resp = await axios.post(url, body, {
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' }
  });
  return resp.data;
};
