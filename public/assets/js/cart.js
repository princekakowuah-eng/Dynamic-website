function readCart(){ return JSON.parse(localStorage.getItem('cart')||'[]') }
function writeCart(c){ localStorage.setItem('cart', JSON.stringify(c)); updateCartCount(); }

function addToCart(id, qty=1, goCart=false){
  const p = getProduct(id);
  let cart = readCart();
  const ix = cart.findIndex(i=>i.id===id);
  if(ix>-1) cart[ix].qty += qty;
  else cart.push({id, name:p.name, price:p.price, img:p.img, qty});
  writeCart(cart);
  if(goCart) location.href='cart.html';
}

function removeFromCart(id){
  writeCart(readCart().filter(i=>i.id!==id));
  renderCart();
}

function updateQty(id,qty){
  qty = Math.max(1, +qty||1);
  let cart=readCart();
  const ix=cart.findIndex(i=>i.id===id);
  if(ix>-1){ cart[ix].qty = qty; writeCart(cart); renderCart(); }
}

function cartTotals(){
  const cart=readCart();
  const subtotal=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const shipping=cart.length?15:0;
  return {subtotal, shipping, total:subtotal+shipping};
}

function updateCartCount(){
  const el=document.getElementById('cart-count');
  if(el) el.textContent=readCart().reduce((s,i)=>s+i.qty,0);
}
updateCartCount();

function renderCart(){
  const wrap = document.getElementById('cart-table');
  if(!wrap) return;
  const cart = readCart();
  if(cart.length===0){ wrap.innerHTML = '<p>Your cart is empty.</p>'; return; }
  wrap.innerHTML = `
    <table class="table">
      <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th></th></tr></thead>
      <tbody>
        ${cart.map(i=>`
          <tr>
            <td><img src="${i.img}" width="40" height="40" style="border-radius:6px;margin-right:8px;vertical-align:middle"/> ${i.name}</td>
            <td><input type="number" min="1" value="${i.qty}" onchange="updateQty('${i.id}',this.value)"/></td>
            <td>${money(i.price*i.qty)}</td>
            <td><button class="btn" onclick="removeFromCart('${i.id}')">Remove</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  const {subtotal} = cartTotals();
  const elSubtotal = document.getElementById('subtotal');
  if(elSubtotal) elSubtotal.textContent = money(subtotal);
}
renderCart();

// Expose globally
window.readCart = readCart;
window.cartTotals = cartTotals;