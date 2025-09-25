async function computeOrder(){
  const {subtotal, shipping, total} = cartTotals();
  const cart = readCart();
  document.getElementById('summary-items').textContent = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('summary-subtotal').textContent = money(subtotal);
  document.getElementById('summary-shipping').textContent = money(shipping);
  document.getElementById('summary-total').textContent = money(total);
  return { cart, subtotal, shipping, total };
}

window.addEventListener('DOMContentLoaded', computeOrder);

document.getElementById('checkout-form')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const order = await computeOrder();
  const payload = {
    firstName: fd.get('firstName'), lastName: fd.get('lastName'),
    email: fd.get('email'), phone: fd.get('phone'),
    address: fd.get('address'), city: fd.get('city'), country: fd.get('country'),
    network: fd.get('network'),
    amount: Math.round(order.total*100), // pesewas
    amountFloat: order.total,
    cart: order.cart
  };

  const method = fd.get('payMethod');

  try{
    if(method==='paystack_momo' || method==='paystack_card'){
      await payWithPaystack({ email: payload.email, amount: payload.amount, metadata: { phone: payload.phone, cart: order.cart } });
    } else if(method==='flutterwave_momo'){
      payWithFlutterwave({ tx_ref: 'glowup_'+Date.now(), amount: payload.amountFloat, email: payload.email, phone: payload.phone, name: payload.firstName+' '+payload.lastName });
    } else if(method==='expresspay'){
      const resp = await fetch('/api/expresspay/submit', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
      const data = await resp.json();
      if(!data.checkout_url) throw new Error('expressPay init failed');
      location.href = data.checkout_url;
    } else if(method==='mtn_momo_direct'){
      const resp = await fetch('/api/mtn/collection/requesttopay', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
      const {status, request_id} = await resp.json();
      if(status==='accepted'){ location.href='/success.html?ref='+encodeURIComponent(request_id); }
      else location.href='/cancel.html';
    }
  }catch(err){
    console.error(err);
    alert('Payment could not be started. Please try again.');
  }
});