const CURRENCY = 'GHS';
const CURRENCY_SYMBOL = 'GH₵';

const PRODUCTS = [
  {id:'lip-velvet-01', name:'Velvet Matte Lipstick', price:85, category:'lip', img:'https://picsum.photos/seed/lip1/640/480'},
  {id:'foundation-pro-02', name:'Pro Wear Foundation', price:190, category:'face', img:'https://picsum.photos/seed/face1/640/480'},
  {id:'blush-glow-03', name:'Glow Blush', price:120, category:'face', img:'https://picsum.photos/seed/face2/640/480'},
  {id:'mascara-max-04', name:'Max Volume Mascara', price:95, category:'eyes', img:'https://picsum.photos/seed/eyes1/640/480'},
  {id:'brush-set-05', name:'10pc Brush Set', price:210, category:'tools', img:'https://picsum.photos/seed/tools1/640/480'},
];

const money = (n) => `${CURRENCY_SYMBOL}${n.toFixed(2)}`;

function renderProducts() {
  const el = document.getElementById('products');
  if(!el) return;
  el.innerHTML = PRODUCTS.map(p => `
    <article class="card">
      <a href="product.html?id=${p.id}">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <h3>${p.name}</h3>
      </a>
      <div class="price">${money(p.price)}</div>
      <button class="btn" onclick="addToCart('${p.id}')">Add to Cart</button>
    </article>
  `).join('');
}

function getProduct(id){return PRODUCTS.find(p=>p.id===id)}

function loadProductPage() {
  const el = document.getElementById('product-detail');
  if(!el) return;
  const id = new URLSearchParams(location.search).get('id');
  const p = getProduct(id) || PRODUCTS[0];
  el.innerHTML = `
    <img src="${p.img}" alt="${p.name}"/>
    <div>
      <h1>${p.name}</h1>
      <p class="price">${money(p.price)}</p>
      <p>Shade: Universal • Weight: 30ml</p>
      <button class="btn primary" onclick="addToCart('${p.id}',1,true)">Add to Cart</button>
    </div>
  `;
}

window.addEventListener('DOMContentLoaded', ()=>{
  renderProducts();
  loadProductPage();
});

// Expose helpers globally
window.money = money;
window.getProduct = getProduct;