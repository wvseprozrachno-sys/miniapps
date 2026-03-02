// ═══ DATA ═══
const PROMOS = [
  {id:1,badge:'Акция',title:'Скидка на уходовую линейку',desc:'Весенние скидки до 25% на всю линейку продуктов по уходу за волосами.',fullDesc:'Весенние скидки до 25% на всю линейку продуктов по уходу за волосами. Специальное предложение действует на шампуни, кондиционеры, маски и масла. Успейте воспользоваться выгодным предложением до окончания акции.',cat:'Актуальные акции'},
  {id:2,badge:'Акция',title:'Купи 3 — получи 4',desc:'При покупке трёх товаров четвёртый в подарок.',fullDesc:'При покупке любых трёх товаров из нашего каталога четвёртый товар вы получите абсолютно бесплатно. Акция распространяется на все категории товаров. Подарочный товар выбирается автоматически как наименее дорогой из четырёх.',cat:'Спецпредложения'},
  {id:3,badge:'Акция',title:'Новинки со скидкой',desc:'Все новинки сезона по специальной цене при первом заказе.',fullDesc:'Все новинки сезона доступны по специальной цене при первом заказе. Откройте для себя лучшие профессиональные средства по уходу за волосами со скидкой. Предложение действует постоянно для новых клиентов.',cat:'Актуальные акции'},
  {id:4,badge:'Анонс',title:'Мастер-класс по окрашиванию',desc:'Приглашаем на профессиональный мастер-класс по технике окрашивания.',fullDesc:'Приглашаем всех мастеров на профессиональный мастер-класс по современным техникам окрашивания волос. Мероприятие пройдёт в апреле 2025 года. Количество мест ограничено — зарегистрируйтесь заранее.',cat:'Анонсы мероприятий'},
];

let currentPromoTab = 'Актуальные акции';

function renderPromos() {
  const list = document.getElementById('promo-list');
  const filtered = PROMOS.filter(p => p.cat === currentPromoTab);
  if (!filtered.length) {
    list.innerHTML = `<div class="empty-state"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/></svg><div class="empty-title">Акций нет</div></div>`;
    return;
  }
  list.innerHTML = filtered.map(p => `
    <div class="promo-list-card" onclick="openPromo(${p.id})">
      <div class="promo-list-badge">${p.badge}</div>
      <div class="promo-list-title">${p.title}</div>
      <div class="promo-list-desc">${p.desc}</div>
      <button class="btn-outline-sm" onclick="event.stopPropagation();openPromo(${p.id})">Подробнее</button>
    </div>
  `).join('');
}

function selectPromoTab(el, tab) {
  document.querySelectorAll('#promos-subtags .subtag').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  currentPromoTab = tab;
  renderPromos();
}

function openPromo(id) {
  const p = PROMOS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('promo-det-title').textContent = p.title;
  document.getElementById('promo-det-desc').textContent = p.fullDesc;
  showPage('promo-detail');
}

const PRODUCTS = [
  {id:1,name:'Шампунь для волос интенсивный',brand:'Эксперт-уход',price:2990,old:4000,badge:'Новинка',stock:true,cat:'Уход',sub:'Шампуни',vol:200},
  {id:2,name:'Маска восстанавливающая',brand:'Эксперт-уход',price:3490,old:4500,badge:'Новинка',stock:true,cat:'Уход',sub:'Маски',vol:300},
  {id:3,name:'Кондиционер питательный',brand:'Эксперт-уход',price:1990,old:2500,badge:'Хит',stock:true,cat:'Уход',sub:'Кондиционеры',vol:250},
  {id:4,name:'Масло аргановое для волос',brand:'Premium',price:4200,old:null,badge:null,stock:true,cat:'Уход',sub:'Масла',vol:100},
  {id:5,name:'Спрей термозащита',brand:'Стайлинг',price:1500,old:1800,badge:'Акция',stock:false,cat:'Стайлинг',sub:'Спреи',vol:150},
  {id:6,name:'Краска для волос №5',brand:'Окрашивание',price:890,old:null,badge:null,stock:true,cat:'Окрашивание',sub:'Краски',vol:60},
  {id:7,name:'Бальзам восстанавливающий',brand:'Natural',price:2100,old:2800,badge:'Новинка',stock:true,cat:'Уход',sub:'Кондиционеры',vol:200},
  {id:8,name:'Лак сильной фиксации',brand:'Стайлинг',price:1200,old:null,badge:null,stock:true,cat:'Стайлинг',sub:'Спреи',vol:400},
  {id:9,name:'Мусс для укладки',brand:'Стайлинг',price:980,old:1200,badge:'Хит',stock:true,cat:'Стайлинг',sub:'Муссы',vol:200},
  {id:10,name:'Шампунь мужской',brand:'Premium',price:1800,old:null,badge:'Новинка',stock:true,cat:'Мужская косметика',sub:'Шампуни',vol:250},
];

const CAT_SUBTAGS = {
  'Уход':['Все','Шампуни','Кондиционеры','Маски','Масла'],
  'Стайлинг':['Все','Спреи','Муссы','Лаки'],
  'Окрашивание':['Все','Краски','Осветлители','Тоники'],
  'Мужская косметика':['Все','Шампуни','Гели','Маски'],
};

// STATE
let pageHistory = ['home'];
let currentCat = '';
let currentSubtag = 'Все';
let qtyVal = 1;
let currentDot = 0;
let currentProductId = null;

// favorites: Set of product ids
const favorites = new Set();
// cart: Map of id -> qty
const cart = new Map();

// ═══ CARD HTML ═══
function pcHTML(p, full=false, context='') {
  const isFav = favorites.has(p.id);
  return `<div class="prod-card${full?' full':''}" onclick="openProduct(${p.id})">
    <div class="pc-top">
      ${p.badge?`<span class="pc-badge">${p.badge}</span>`:''}
      <button class="pc-fav${isFav?' on':''}" onclick="event.stopPropagation();toggleFav(${p.id},this)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <div class="pc-img"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
    </div>
    <div class="pc-info">
      <div class="pc-meta"><span>${p.brand}</span><span class="${p.stock?'stk':''}">${p.stock?'В наличии':'Нет в наличии'}</span></div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-price">${p.old?`<span class="p-old">${p.old.toLocaleString('ru')} ₽</span>`:''}<span class="p-new">${p.price.toLocaleString('ru')} ₽</span></div>
    </div>
  </div>`;
}

// ═══ FAVORITES ═══
function toggleFav(id, btn) {
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  if(favorites.has(id)) {
    favorites.delete(id);
    cart.delete(id);
    btn && btn.classList.remove('on');
    showToast('Убрано из избранного и корзины');
  } else {
    favorites.add(id);
    cart.set(id, 1);
    btn && btn.classList.add('on');
    showToast('❤️ Добавлено в избранное и корзину');
  }
  updateCartBadge();
  updateFavPage();
  updateCartPage();
  // sync det fav buttons
  if(currentProductId===id) {
    const detFav = document.getElementById('det-fav-btn');
    const addFav2 = document.getElementById('add-fav2');
    if(favorites.has(id)){detFav.classList.add('on');addFav2.classList.add('on');}
    else{detFav.classList.remove('on');addFav2.classList.remove('on');}
  }
}

function toggleDetFav() {
  if(!currentProductId) return;
  toggleFav(currentProductId, null);
  const isFav = favorites.has(currentProductId);
  document.getElementById('det-fav-btn').classList.toggle('on', isFav);
  document.getElementById('add-fav2').classList.toggle('on', isFav);
}

function updateFavPage() {
  const grid = document.getElementById('fav-grid');
  const count = document.getElementById('fav-count');
  const favProds = PRODUCTS.filter(p=>favorites.has(p.id));
  count.textContent = `Товаров в избранном: ${favProds.length}`;
  if(!favProds.length) {
    grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><div class="empty-title">Пока пусто</div><div class="empty-sub">Нажмите ❤️ на карточке товара</div></div>`;
  } else {
    grid.innerHTML = favProds.map(p=>pcHTML(p,true)).join('');
  }
}

// ═══ CART ═══
function updateCartBadge() {
  const total = cart.size;
  const badge = document.getElementById('cart-badge');
  const fbadge = document.getElementById('float-badge');
  badge.textContent = total;
  fbadge.textContent = total;
  badge.classList.toggle('show', total>0);
}

function updateCartPage() {
  const list = document.getElementById('cart-items-list');
  const emptyState = document.getElementById('cart-empty-state');
  const totalWrap = document.getElementById('cart-total-wrap');
  const footer = document.getElementById('cart-footer');
  const alsoBlock = document.getElementById('cart-also');

  if(cart.size===0) {
    list.innerHTML='';
    emptyState.style.display='';
    totalWrap.style.display='none';
    footer.style.display='none';
    alsoBlock.style.display='none';
    return;
  }
  emptyState.style.display='none';
  totalWrap.style.display='';
  footer.style.display='';
  alsoBlock.style.display='';

  let total=0;
  let html='';
  cart.forEach((qty,id)=>{
    const p=PRODUCTS.find(x=>x.id===id);
    if(!p) return;
    total+=p.price*qty;
    html+=`<div class="cart-item">
      <div class="cart-item-img"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${p.price.toLocaleString('ru')} ₽</div>
        <div class="cart-item-qty">
          <button class="cart-qty-btn" onclick="cartChangeQty(${id},-1)">−</button>
          <span class="cart-qty-num" id="cartqty-${id}">${qty}</span>
          <button class="cart-qty-btn" onclick="cartChangeQty(${id},1)">+</button>
        </div>
      </div>
      <button class="cart-item-del" onclick="cartRemove(${id})"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button>
    </div>`;
  });
  list.innerHTML=html;
  document.getElementById('cart-total-price').textContent=total.toLocaleString('ru')+' ₽';
  document.getElementById('checkout-total').textContent=total.toLocaleString('ru')+' ₽';

  // also rec
  const alsoList = document.getElementById('cart-also-list');
  alsoList.innerHTML=PRODUCTS.filter(p=>!cart.has(p.id)).slice(0,5).map(p=>pcHTML(p)).join('');
}

function cartChangeQty(id,d){
  const cur=cart.get(id)||0;
  const nw=Math.max(1,cur+d);
  cart.set(id,nw);
  const el=document.getElementById('cartqty-'+id);
  if(el) el.textContent=nw;
  updateCartPage();
}

function cartRemove(id){
  cart.delete(id);
  favorites.delete(id);
  updateCartBadge();
  updateCartPage();
  updateFavPage();
  // update all fav buttons
  document.querySelectorAll('.pc-fav').forEach(b=>{
    const m=b.getAttribute('onclick');
    if(m&&m.includes(`toggleFav(${id},`)) b.classList.remove('on');
  });
}

// ═══ NAVIGATION ═══
function showPage(name, push=true) {
  if(push && pageHistory[pageHistory.length-1]!==name) pageHistory.push(name);
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  document.querySelectorAll('.bn-item').forEach(b=>b.classList.remove('active'));
  const bn=document.getElementById('bn-'+name);
  if(bn) bn.classList.add('active');
  window.scrollTo(0,0);
  document.getElementById('back-label').textContent=name==='home'?'Закрыть':'Назад';
  document.getElementById('float-cart-btn').classList.toggle('hidden',name!=='catprod');
  if(name==='cart') updateCartPage();
  if(name==='favorites') updateFavPage();
  if(name==='promos') renderPromos();
}

function goBack(){
  if(pageHistory.length>1){pageHistory.pop();showPage(pageHistory[pageHistory.length-1],false);}
}
document.getElementById('btn-back').addEventListener('click',goBack);

function openCategory(cat){
  currentCat=cat;currentSubtag='Все';
  document.getElementById('catprod-title').textContent=cat;
  const tags=CAT_SUBTAGS[cat]||['Все'];
  document.getElementById('subtags-row').innerHTML=tags.map(t=>`<button class="subtag${t==='Все'?' active':''}" onclick="selectSubtag(this,'${t}')">${t}</button>`).join('');
  renderCatProds();showPage('catprod');
}

function selectSubtag(el,tag){
  document.querySelectorAll('.subtag').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');currentSubtag=tag;renderCatProds();
}

function renderCatProds(){
  let f;
  if(currentCat==='Новинки') f=PRODUCTS.filter(p=>p.badge==='Новинка');
  else if(currentCat==='Бестселлеры') f=PRODUCTS.filter(p=>p.badge==='Хит');
  else f=PRODUCTS.filter(p=>p.cat===currentCat);
  if(currentSubtag!=='Все') f=f.filter(p=>p.sub===currentSubtag);
  const g=document.getElementById('catprod-grid');
  g.innerHTML=f.length?f.map(p=>pcHTML(p,true)).join(''):
    `<div class="empty-state" style="grid-column:1/-1"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><div class="empty-title">Товаров нет</div></div>`;
}

function openProduct(id){
  const p=PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  currentProductId=id;
  document.getElementById('det-name').textContent=p.name;
  document.getElementById('det-brand').textContent=p.brand;
  document.getElementById('det-price-new').textContent=p.price.toLocaleString('ru')+' ₽';
  document.getElementById('det-price-old').textContent=p.old?p.old.toLocaleString('ru')+' ₽':'';
  document.getElementById('det-vol').textContent=p.vol;
  document.getElementById('det-badge').textContent=p.badge||'';
  document.getElementById('det-badge').style.display=p.badge?'':'none';
  document.getElementById('det-stock').textContent=p.stock?'В наличии':'Нет в наличии';
  qtyVal=1;document.getElementById('qty-val').textContent=1;
  const isFav=favorites.has(id);
  document.getElementById('det-fav-btn').classList.toggle('on',isFav);
  document.getElementById('add-fav2').classList.toggle('on',isFav);
  setDot(0);
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab')[0].classList.add('active');
  document.getElementById('tab-desc').classList.add('active');
  showPage('product');
}

// SEARCH
document.getElementById('search-trigger').addEventListener('click',()=>{showPage('search');setTimeout(()=>document.getElementById('search-input').focus(),100);});
function handleSearch(q){
  const c=document.getElementById('search-results');
  const query=q.trim().toLowerCase();
  if(!query){c.innerHTML=`<div class="empty-state"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><p class="empty-sub">Введите название товара</p></div>`;return;}
  const res=PRODUCTS.filter(p=>p.name.toLowerCase().includes(query)||p.brand.toLowerCase().includes(query));
  if(!res.length){c.innerHTML=`<div class="empty-state"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><div class="empty-title">Найдено товаров: 0</div><div class="empty-sub">Попробуйте изменить текст запроса</div></div>`;return;}
  c.innerHTML=`<div class="search-res-hdr"><div class="search-res-count">Найдено: <span>${res.length} товара</span></div><button class="btn-dark" onclick="showPage('catalog')">В каталог</button></div><div class="search-res-grid">${res.map(p=>pcHTML(p,true)).join('')}</div>`;
}

// SORT / MENU
function openSort(){document.getElementById('sort-overlay').classList.add('open');}
function closeSort(){document.getElementById('sort-overlay').classList.remove('open');}
function selectSort(el){document.querySelectorAll('.sort-opt .radio-c').forEach(r=>r.classList.remove('on'));el.querySelector('.radio-c').classList.add('on');setTimeout(closeSort,300);}
document.getElementById('open-menu').addEventListener('click',()=>document.getElementById('menu-overlay').classList.add('open'));
function closeMenu(){document.getElementById('menu-overlay').classList.remove('open');}

// FILTERS
function toggleFilter(header){header.nextElementSibling.classList.toggle('open');}

// PRODUCT DETAIL
function changeQty(d){qtyVal=Math.max(1,qtyVal+d);document.getElementById('qty-val').textContent=qtyVal;}
function switchTab(el,id){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');document.getElementById('tab-'+id).classList.add('active');
}
function setDot(i){currentDot=i;document.querySelectorAll('.dot').forEach((d,idx)=>d.classList.toggle('active',idx===i));}

// SUPPORT
function submitSupport(){
  showToast('✅ Заявка отправлена! Мы свяжемся с вами');
  goBack();
}

// CHECKOUT
function placeOrder(){
  cart.clear();favorites.clear();
  updateCartBadge();updateCartPage();updateFavPage();
  showToast('✅ Заказ оформлен! Менеджер свяжется с вами');
  showPage('home');
}

// PAYMENT OPT
function selectPayment(el){document.querySelectorAll('.payment-opt').forEach(o=>{o.classList.remove('active');o.querySelector('input').checked=false;});el.classList.add('active');el.querySelector('input').checked=true;}

// TOAST
let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),2500);
}

// INIT
document.getElementById('home-novelties').innerHTML=PRODUCTS.filter(p=>p.badge==='Новинка').map(p=>pcHTML(p)).join('');
document.getElementById('also-rec-list').innerHTML=PRODUCTS.slice(0,4).map(p=>pcHTML(p)).join('');
updateCartPage();
renderPromos();
