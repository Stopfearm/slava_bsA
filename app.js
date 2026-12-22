// Shared data & helpers for Близко demo site

const PRODUCTS_BU = [
  { id: 'bu1', type: 'bu', title: 'iPhone 12 128GB, отличное состояние', price: 28500, dist: '320 м', when: 'Сегодня', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop', desc: 'Телефон в идеальном состоянии, батарея 87%. Полный комплект. Встреча рядом с метро.' },
  { id: 'bu2', type: 'bu', title: 'Диван угловой, почти новый', price: 12000, dist: '1.2 км', when: 'Вчера', cat: 'Мебель', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop', desc: 'Отдам недорого, переезд. Цвет серый, без пятен.' },
  { id: 'bu3', type: 'bu', title: 'Nike Air Max, размер 43', price: 4200, dist: '450 м', when: '2 часа назад', cat: 'Одежда', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop', desc: 'Носил аккуратно, подошва в порядке.' },
  { id: 'bu4', type: 'bu', title: 'MacBook Air 2019, 8/256', price: 35000, dist: '800 м', when: 'Сегодня', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop', desc: 'Рабочий ноут, все работает. Чехол в подарок.' },
  { id: 'bu5', type: 'bu', title: 'Письменный стол белый', price: 3500, dist: '1.5 км', when: 'Вчера', cat: 'Мебель', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop', desc: 'Самовывоз, разобран.' },
  { id: 'bu6', type: 'bu', title: 'Sony WH-1000XM3', price: 2800, dist: '600 м', when: '3 часа назад', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop', desc: 'Шумодав работает, амбушюры целые.' },
  { id: 'bu7', type: 'bu', title: 'Apple Watch SE, 44mm', price: 7500, dist: '2.1 км', when: 'Сегодня', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop', desc: 'GPS-версия, ремешок оригинал.' },
  { id: 'bu8', type: 'bu', title: 'Зимняя куртка The North Face', price: 5900, dist: '900 м', when: 'Вчера', cat: 'Одежда', img: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&h=600&fit=crop', desc: 'Размер M, тёплая, без дефектов.' },
];

const PRODUCTS_MARKET = [
  { id: 'm1', type: 'market', title: 'Солнцезащитные очки UV400', price: 1890, shop: 'OpticStore', rating: '4.9', cat: 'Красота', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop', desc: 'Новые, с чехлом. Доставка 1–2 дня.' },
  { id: 'm2', type: 'market', title: 'Полароид камера + кассеты', price: 24900, shop: 'PhotoLab', rating: '4.8', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=600&fit=crop', desc: 'Официальная гарантия 12 месяцев.' },
  { id: 'm3', type: 'market', title: 'Кожаная сумка через плечо', price: 3450, shop: 'BagStyle', rating: '4.7', cat: 'Одежда', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=600&fit=crop', desc: 'Натуральная кожа, несколько цветов.' },
  { id: 'm4', type: 'market', title: 'Bluetooth колонка JBL Flip 6', price: 5990, shop: 'SoundMax', rating: '4.9', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop', desc: 'Влагозащита, мощный звук.' },
  { id: 'm5', type: 'market', title: 'Парфюм унисекс, 50 мл', price: 4200, shop: 'AromaShop', rating: '4.6', cat: 'Красота', img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&h=600&fit=crop', desc: 'Оригинал, запечатан.' },
  { id: 'm6', type: 'market', title: 'Кроссовки Nike Dunk Low', price: 8700, shop: 'SneakerHub', rating: '4.8', cat: 'Одежда', img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop', desc: 'Новые в коробке, размеры 40–45.' },
  { id: 'm7', type: 'market', title: 'AirPods Pro 2-го поколения', price: 12500, shop: 'GadgetPro', rating: '4.9', cat: 'Электроника', img: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop', desc: 'Официальная поставка.' },
  { id: 'm8', type: 'market', title: 'Набор декоративной косметики', price: 1350, shop: 'BeautyBox', rating: '4.7', cat: 'Красота', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=600&fit=crop', desc: 'Подарочный набор, 6 позиций.' },
];

function allProducts() {
  return [...PRODUCTS_BU, ...PRODUCTS_MARKET];
}

function getProduct(id) {
  return allProducts().find(p => p.id === id);
}

function formatPrice(n) {
  return n.toLocaleString('ru-RU') + ' ₽';
}

function getFavs() {
  try { return JSON.parse(localStorage.getItem('blizko_favs') || '[]'); }
  catch { return []; }
}

function setFavs(arr) {
  localStorage.setItem('blizko_favs', JSON.stringify(arr));
}

function toggleFav(id) {
  const favs = getFavs();
  const i = favs.indexOf(id);
  if (i >= 0) favs.splice(i, 1);
  else favs.push(id);
  setFavs(favs);
  return favs.includes(id);
}

function isFav(id) {
  return getFavs().includes(id);
}

function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2200);
}

function cardHTML(p) {
  const fav = isFav(p.id);
  const badge = p.type === 'bu'
    ? `<span class="badge">${p.dist}</span>`
    : `<span class="badge badge-shop">Магазин</span>`;
  const meta = p.type === 'bu'
    ? `<span class="dot"></span> Частное · ${p.when}`
    : `★ ${p.rating} · ${p.shop}`;
  return `
  <a class="card" href="product.html?id=${p.id}">
    <div class="card-img">
      <img src="${p.img}" alt="" loading="lazy">
      ${badge}
      <button class="fav-btn ${fav ? 'active' : ''}" type="button" data-fav="${p.id}" onclick="event.preventDefault(); event.stopPropagation(); onFav(this)">
        <svg width="16" height="16" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
      </button>
    </div>
    <div class="card-body">
      <div class="price">${formatPrice(p.price)}</div>
      <div class="title">${p.title}</div>
      <div class="meta">${meta}</div>
    </div>
  </a>`;
}

function onFav(btn) {
  const id = btn.getAttribute('data-fav');
  const on = toggleFav(id);
  btn.classList.toggle('active', on);
  const svg = btn.querySelector('svg');
  if (svg) svg.setAttribute('fill', on ? 'currentColor' : 'none');
  toast(on ? 'Добавлено в избранное' : 'Убрано из избранного');
}

function renderGrid(el, list) {
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<div class="empty">Ничего не найдено</div>';
    return;
  }
  el.innerHTML = list.map(cardHTML).join('');
}

function qs(name) {
  return new URLSearchParams(location.search).get(name);
}
