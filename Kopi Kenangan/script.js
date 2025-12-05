// Data
const categories = [
  { id: 'c1', name: 'Dreamy Choco Series', desc: 'Seri coklat dengan tekstur lembut dan manis.' },
  { id: 'c2', name: 'Kenangan Beans', desc: 'Biji kopi single origin pilihan.' },
  { id: 'c3', name: 'Petualangan Rasa - One Piece x Tahilalats', desc: 'Kolaborasi rasa unik, edisi terbatas.' },
  { id: 'c4', name: 'KISS & Food Selection', desc: 'Pasangan kopi dan makanan ringan.' },
  { id: 'c5', name: 'Pasangan Ideal', desc: 'Kombinasi kopi yang serasi.' },
  { id: 'c6', name: 'Pesta Cashback', desc: 'Promo dan cashback untuk pembelian tertentu.' },
  { id: 'c7', name: 'Outlets', desc: 'Daftar gerai resmi Kopi Kenangan.' },
  { id: 'c8', name: 'Big Order', desc: 'Pesanan besar untuk event dan korporat.' }
];

const products = [
  {
    id: 'p1',
    name: 'Kopi Kenangan Mantan',
    desc: 'Espresso single shot dengan sirup karamel.',
    price: 28000,
    img: null
  },
  {
    id: 'p2',
    name: 'Cappuccino Kenangan',
    desc: 'Foam lembut dan sentuhan cocoa dust.',
    price: 30000,
    img: null
  },
  {
    id: 'p3',
    name: 'Iced Latte Kenangan',
    desc: 'Susu segar dan espresso dengan es.',
    price: 32000,
    img: null
  }
];

const stores = [
  {name: 'Kopi Kenangan - Senayan', city: 'Jakarta', maps: 'https://www.google.com/maps/search/?api=1&query=Kopi+Kenangan+Senayan'},
  {name: 'Kopi Kenangan - Bandung CF', city: 'Bandung', maps: 'https://www.google.com/maps/search/?api=1&query=Kopi+Kenangan+Bandung'},
  {name: 'Kopi Kenangan - Surabaya', city: 'Surabaya', maps: 'https://www.google.com/maps/search/?api=1&query=Kopi+Kenangan+Surabaya'}
];

// DOM
const categoriesEl = document.getElementById('categories');
const productsEl = document.getElementById('products');
const storeListEl = document.getElementById('storeList');
const yearEl = document.getElementById('year');
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
const orderModal = document.getElementById('orderModal');
const modalProductName = document.getElementById('modalProductName');
const modalClose = document.getElementById('modalClose');
const confirmOrderBtn = document.getElementById('confirmOrder');
let selectedProduct = null;

// render categories
function renderCategories(){
  categoriesEl.innerHTML = '';
  categories.forEach(cat=>{
    const card = document.createElement('article');
    card.className = 'cat-card';
    card.innerHTML = `
      <span class="cat-badge">${cat.name.split(' ')[0]}</span>
      <h4 style="margin:.4rem 0 0 0;font-family:'Poppins';font-size:1rem">${cat.name}</h4>
      <p>${cat.desc}</p>
    `;
    // quick click behavior: if Outlets or Big Order or Pesta Cashback -> jump to section or alert
    card.addEventListener('click', ()=>{
      if(cat.name.toLowerCase().includes('outlet')){
        document.getElementById('locator').scrollIntoView({behavior:'smooth'});
      } else if(cat.name.toLowerCase().includes('big order')){
        alert('Fitur Big Order: Hubungi (021) 123-4567 atau kirim email ke corporate@kopikenangan.id');
      } else if(cat.name.toLowerCase().includes('pesta cashback')){
        alert('Promo Pesta Cashback: Cek halaman promo untuk syarat & ketentuan.');
      } else {
        // smooth scroll to products and highlight
        document.getElementById('products').scrollIntoView({behavior:'smooth'});
      }
    });
    categoriesEl.appendChild(card);
  });
}

// render products
function formatPrice(n){ return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function renderProducts(){
  productsEl.innerHTML = '';
  products.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div style="height:150px;background:linear-gradient(180deg,#f5e9df,#efe5dc);display:flex;align-items:center;justify-content:center;border-radius:8px;color:var(--coffee-700);font-weight:700">
        <div style="text-align:center">
          <div style="font-size:1.1rem">${p.name}</div>
          <div style="font-size:.85rem;color:var(--muted);margin-top:.4rem">${p.desc}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="price">${formatPrice(p.price)}</div>
        </div>
        <div style="display:flex;gap:.5rem">
          <button class="btn btn-outline" data-id="${p.id}">Detail</button>
          <button class="btn btn-primary" data-id="${p.id}">Order</button>
        </div>
      </div>
    `;
    productsEl.appendChild(card);
  });

  // attach event
  productsEl.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-id');
      const p = products.find(x=>x.id===id);
      if(!p) return;
      if(e.currentTarget.classList.contains('btn-primary')){
        openOrderModal(p);
      } else {
        alert(`${p.name}\n\n${p.desc}\nHarga: ${formatPrice(p.price)}`);
      }
    });
  });
}

// render stores
function renderStores(filter=''){
  storeListEl.innerHTML = '';
  const filtered = stores.filter(s=>s.city.toLowerCase().includes(filter.toLowerCase()) || s.name.toLowerCase().includes(filter.toLowerCase()));
  if(filtered.length === 0){
    storeListEl.innerHTML = '<li class="muted">Tidak ada gerai yang cocok.</li>';
    return;
  }
  filtered.forEach(s=>{
    const li = document.createElement('li');
    li.innerHTML = `<strong>${s.name}</strong><div class="muted small">${s.city}</div><div style="margin-top:.5rem"><a class="btn btn-outline" href="${s.maps}" target="_blank">Buka di Maps</a></div>`;
    storeListEl.appendChild(li);
  });
}

// modal
function openOrderModal(product){
  selectedProduct = product;
  modalProductName.textContent = `${product.name} — ${formatPrice(product.price)}`;
  orderModal.setAttribute('aria-hidden','false');
}
function closeOrderModal(){ orderModal.setAttribute('aria-hidden','true'); selectedProduct = null; }

// events
document.getElementById('searchBtn').addEventListener('click', ()=>{
  const q = document.getElementById('searchCity').value.trim();
  renderStores(q);
});
document.getElementById('searchCity').addEventListener('keyup', (e)=>{
  if(e.key === 'Enter'){ document.getElementById('searchBtn').click(); }
});
modalClose.addEventListener('click', closeOrderModal);
document.getElementById('cancelOrder').addEventListener('click', closeOrderModal);
confirmOrderBtn.addEventListener('click', ()=>{
  if(!selectedProduct) return;
  alert(`Pesanan dikonfirmasi: ${selectedProduct.name}\nTotal: ${formatPrice(selectedProduct.price)}\n\n(Tampilan demo — integrasikan payment gateway pada implementasi nyata)`);
  closeOrderModal();
});

// small accessibility: hide modal on ESC
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape'){ closeOrderModal(); }});

// nav toggle mobile
navToggle.addEventListener('click', ()=> {
  if(nav.style.display === 'block'){ nav.style.display = ''; }
  else { nav.style.display = 'block'; }
});

// order Now header button scroll to menu
document.getElementById('orderNow').addEventListener('click', ()=> {
  document.getElementById('menu').scrollIntoView({behavior:'smooth', block:'start'});
});

// Career apply button (demo)
const applyBtn = document.getElementById('applyBtn');
applyBtn.addEventListener('click', (e)=>{
  e.preventDefault();
  alert('Terima kasih minatmu! Untuk melamar, kirim CV ke: hr@kopikenangan.id atau kunjungi outlet terdekat untuk informasi lebih lanjut.');
});

// init
renderCategories();
renderProducts();
renderStores();
yearEl.textContent = new Date().getFullYear();
