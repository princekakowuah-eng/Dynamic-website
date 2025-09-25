async function payWithPaystack({email, amount, metadata}) {
  const res = await fetch('/api/paystack/initialize', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({ email, amount, currency:'GHS', metadata })
  });
  const data = await res.json();
  if(!data.access_code) throw new Error('Paystack init failed');
  const popup = new PaystackPop();
  popup.resumeTransaction(data.access_code);
}
window.payWithPaystack = payWithPaystack;