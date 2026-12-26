const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
menu.onclick = () => menu.setAttribute('aria-expanded', navigation.classList.toggle('open'));
const box = document.querySelector('#searchBox');
const field = document.querySelector('#search');
function searchProducts(){
  const query = field.value.trim().toLowerCase();
  const matches = products.filter(p => [p.model,p.category,p.name].join(' ').toLowerCase().includes(query));
  document.querySelector('#results').innerHTML = matches.map(p =>
    `<a href="product.html?id=${p.id}"><img width="50" height="50" src="${p.images[0]}" alt="">${p.model} · ${p.name}</a>`
  ).join('') || '<p>No products found. Try a model number or category.</p>';
}
document.querySelector('#searchOpen').onclick = () => { searchProducts(); box.showModal(); field.focus(); };
document.querySelector('#closeSearch').onclick = () => box.close();
field.oninput = searchProducts;
