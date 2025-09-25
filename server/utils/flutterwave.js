const axios = require('axios');
const FLW_API = 'https://api.flutterwave.com/v3';

exports.initPayment = async ({tx_ref, amount, email, phone_number, redirect_url})=>{
  const resp = await axios.post(`${FLW_API}/payments`, {
    tx_ref, amount, currency:'GHS', redirect_url,
    customer:{ email, phonenumber: phone_number }
  }, { headers:{ Authorization:`Bearer ${process.env.FLW_SECRET_KEY}` }});
  return resp.data;
};

exports.chargeMoMoGhana = async ({phone_number, network, amount, email, tx_ref})=>{
  const resp = await axios.post(`${FLW_API}/charges?type=mobile_money_ghana`, {
    phone_number, network, amount, currency:'GHS', email, tx_ref
  }, { headers:{ Authorization:`Bearer ${process.env.FLW_SECRET_KEY}`, 'Content-Type':'application/json' }});
  return resp.data;
};

exports.verifyWebhook = (req) => {
  const sig = req.headers['verif-hash'];
  if(process.env.FLW_WEBHOOK_HASH){
    return sig === process.env.FLW_WEBHOOK_HASH;
  }
  return true; // fallback if no hash set (not recommended for production)
};