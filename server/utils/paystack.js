const axios = require('axios');
const crypto = require('crypto');

const PAYSTACK_API = 'https://api.paystack.co';

exports.initTransaction = async ({email, amount, metadata, callback_url}) => {
  const resp = await axios.post(`${PAYSTACK_API}/transaction/initialize`, 
    { email, amount, currency: 'GHS', metadata, callback_url }, 
    { headers:{ Authorization:`Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
  );
  return resp.data.data; // access_code, authorization_url, reference
};

exports.verifyTransaction = async (reference) => {
  const resp = await axios.get(`${PAYSTACK_API}/transaction/verify/${reference}`,
    { headers:{ Authorization:`Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
  );
  return resp.data.data;
};

exports.verifyWebhook = (req) => {
  const signature = req.headers['x-paystack-signature'];
  const hmac = crypto.createHmac('sha512', process.env.PAYSTACK_SECRET_KEY).update(JSON.stringify(req.body)).digest('hex');
  return hmac === signature;
};