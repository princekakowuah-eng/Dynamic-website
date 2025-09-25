const axios = require('axios');
const { v4:uuid } = require('uuid');

const BASE = process.env.MTN_MOMO_BASE;
const SUBKEY = process.env.MTN_MOMO_SUBSCRIPTION_KEY;
const TARGET_ENV = process.env.MTN_MOMO_TARGET_ENV || 'sandbox';

async function getToken(){
  const creds = Buffer.from(`${process.env.MTN_MOMO_API_USER}:${process.env.MTN_MOMO_API_KEY}`).toString('base64');
  const resp = await axios.post(`${BASE}/collection/token/`, null, {
    headers:{ 'Authorization':`Basic ${creds}`, 'Ocp-Apim-Subscription-Key': SUBKEY }
  });
  return resp.data.access_token;
}

exports.requestToPay = async ({amount, phone, payerMessage='GlowUp GH Order', payeeNote='GlowUp GH'})=>{
  const token = await getToken();
  const referenceId = uuid();
  await axios.post(`${BASE}/collection/v1_0/requesttopay`, {
    amount: String((amount/100).toFixed(2)), currency:'GHS',
    externalId: 'glowup-'+Date.now(),
    payer: { partyIdType:'MSISDN', partyId: phone.replace(/^0/,'233') },
    payerMessage, payeeNote
  }, {
    headers:{
      'Authorization':`Bearer ${token}`,
      'X-Reference-Id': referenceId,
      'X-Target-Environment': TARGET_ENV,
      'Ocp-Apim-Subscription-Key': SUBKEY,
      'Content-Type':'application/json'
    }
  });
  return { request_id: referenceId, status:'accepted' };
};

exports.getPaymentStatus = async (referenceId)=>{
  const token = await getToken();
  const resp = await axios.get(`${BASE}/collection/v1_0/requesttopay/${referenceId}`, {
    headers:{
      'Authorization':`Bearer ${token}`,
      'X-Target-Environment': TARGET_ENV,
      'Ocp-Apim-Subscription-Key': SUBKEY
    }
  });
  return resp.data; // {status: PENDING|SUCCESSFUL|FAILED}
};