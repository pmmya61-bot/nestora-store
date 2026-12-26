const cards = document.querySelector('#cards');
function showProducts(items) {
  cards.innerHTML = items.map(p => `<a class="card" href="product.html?id=${p.id}">
    <div class="still"><img src="${p.images[0]}" alt=""><img src="${p.images[2]}" alt=""></div>
    <small>${p.model}</small><h3>${p.name}</h3>
    <div class="terms">US$${p.price.toFixed(2)} / unit <small>MOQ ${p.moq} units</small></div>
  </a>`).join('');
}
if (!document.querySelector('#filters')) showProducts(products.filter(p => p.featured));
const filters = document.querySelector('#filters');
if (filters) {
  const categories = {all:'All Products',wh:'Instant Water Heaters',tk:'Travel Kettles',fh:'Space Heaters',desk:'Desk Collection'};
  const initial = new URLSearchParams(location.search).get('category');
  for (const [code,label] of Object.entries(categories)) {
    const button = document.createElement('button');
    button.textContent = label;
    button.dataset.code = code;
    button.onclick = () => {
      for(const item of filters.children) item.setAttribute('aria-pressed',item===button);
      showProducts(products.filter(p=>code==='all'||p.category===label));
    };
    filters.append(button);
  }
  const selected = Array.from(filters.children).find(b=>b.dataset.code===initial);
  (selected || filters.firstElementChild).click();
}
