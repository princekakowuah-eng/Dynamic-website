require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const paystack = require('./utils/paystack');
const flw = require('./utils/flutterwave');
const expresspay = require('./utils/expresspay');
const mtn = require('./utils/mtnmomo');

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname,'../public')));

// ---------- Paystack ----------
app.post('/api/paystack/initialize', async (req,res)=>{
  try{
    const {email, amount, metadata} = req.body;
    const callback_url = `${process.env.PAYSTACK_CALLBACK_BASE}/success.html`;
    const data = await paystack.initTransaction({ email, amount, metadata, callback_url });
    res.json({ access_code:data.access_code, authorization_url:data.authorization_url, reference:data.reference });
  }catch(e){ res.status(500).json({error:e.message}); }
});

app.post('/webhooks/paystack', (req,res)=>{
  if(!paystack.verifyWebhook(req)) return res.sendStatus(400);
  // TODO: verify reference via paystack.verifyTransaction(...) + fulfill order
  res.sendStatus(200);
});

// ---------- Flutterwave ----------
app.post('/api/flutterwave/charge-momo-ghana', async (req,res)=>{
  try{
    const { phone, network, amount, email } = req.body;
    const tx_ref = 'glowup_'+Date.now();
    const data = await flw.chargeMoMoGhana({ phone_number:phone, network, amount: (amount/100), email, tx_ref });
    res.json({ status:data.status, message:data.message, tx_ref });
  }catch(e){ res.status(500).json({error:e.message}); }
});

app.post('/webhooks/flutterwave', (req,res)=>{
  if(!flw.verifyWebhook(req)) return res.sendStatus(400);
  // TODO: verify transaction by querying FLW /transactions/:id/verify
  res.sendStatus(200);
});

// ---------- expressPay ----------
app.post('/api/expresspay/submit', async (req,res)=>{
  try{
    const data = await expresspay.submit({ 
      ...req.body,
      amount: req.body.amount/100
    });
    if(data.status===1 && data.token){
      return res.json({ checkout_url: expresspay.checkoutUrl(data.token), token:data.token });
    }
    res.status(400).json({error:'expressPay failed', details:data});
  }catch(e){ res.status(500).json({error:e.message}); }
});

app.post('/api/expresspay/postback', async (req,res)=>{
  // expressPay posts when status becomes final. You must query to confirm.
  // const { token } = req.body
  // const status = await expresspay.query(token)
  res.sendStatus(200);
});

// ---------- MTN MoMo (Direct) ----------
app.post('/api/mtn/collection/requesttopay', async (req,res)=>{
  try{
    const { amount, phone } = req.body;
    const out = await mtn.requestToPay({ amount, phone });
    res.json(out);
  }catch(e){ res.status(500).json({error:e.message}); }
});

// Health check
app.get('/health', (req,res)=>res.json({ok:true}))

const PORT = process.env.PORT || 5173;
app.listen(PORT, ()=> console.log('Server listening on http://localhost:'+PORT));