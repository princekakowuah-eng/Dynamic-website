const axios = require('axios');
const qs = require('querystring');

const BASE = 'https://sandbox.expresspaygh.com/api';

exports.submit = async (payload) => {
  const amountFloat = payload.amount && payload.amount.toFixed ? payload.amount.toFixed(2) : (payload.amount/100).toFixed(2);
  const body = qs.stringify({
    'merchant-id': process.env.EXPRESSPAY_MERCHANT_ID,
    'api-key': process.env.EXPRESSPAY_API_KEY,
    'firstname': payload.firstName,
    'lastname': payload.lastName,
    'email': payload.email,
    'phonenumber': payload.phone,
    'username': payload.email,
    'accountnumber': '36',
    'currency': 'GHS',
    'amount': amountFloat,
    'order-id': 'glowup-'+Date.now(),
    'order-desc':'Makeup order',
    'redirect-url': process.env.EXPRESSPAY_REDIRECT_URL,
    'post-url': process.env.EXPRESSPAY_POST_URL
  });
  const resp = await axios.post(`${BASE}/submit.php`, body, { headers:{ 'Content-Type':'application/x-www-form-urlencoded' } });
  return resp.data;
};

exports.checkoutUrl = (token) => `${BASE}/checkout.php?token=${encodeURIComponent(token)}`;

exports.query = async (token) => {
  const body = qs.stringify({
    'merchant-id': process.env.EXPRESSPAY_MERCHANT_ID,
    'api-key': process.env.EXPRESSPAY_API_KEY,
    'token': token
  });
  const resp = await axios.post(`${BASE}/query.php`, body, { headers:{ 'Content-Type':'application/x-www-form-urlencoded' } });
  return resp.data;
};