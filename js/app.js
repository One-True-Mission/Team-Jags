// ---------- app.js ----------
// Placeholder links. Paste your real URLs later.
const AMOUNT_LINKS = {
  custom: '',          // e.g., 'https://give.example.com/custom'
  1: '',               // e.g., 'https://give.example.com/1'
  5: '',               // e.g., 'https://give.example.com/5'
  10: ''               // e.g., 'https://give.example.com/10'
};

const SHOP_URL = '';    // e.g., 'https://yourshop.com/collections/jaguars'

function showToast(msg){
  const t = document.getElementById('toast');
  const tt = document.getElementById('toast-text');
  if(!t || !tt) return;
  tt.textContent = msg;
  t.hidden = false;
  setTimeout(()=>{ t.hidden = true; }, 2400);
}

function init(){
  document.querySelectorAll('[data-key]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const key = btn.getAttribute('data-key');
      const link = AMOUNT_LINKS[key] || '';
      if(!link){ showToast('Donation link not connected yet.'); return; }
      window.location.href = link;
    });
  });

  const shop = document.getElementById('shopBtn');
  shop?.addEventListener('click', ()=>{
    if(!SHOP_URL){ showToast('Shop link not connected yet.'); return; }
    window.location.href = SHOP_URL;
  });
}

document.addEventListener('DOMContentLoaded', init);
