(() => {
  const id = new URLSearchParams(location.search).get('id');
  const product = id === null ? products[0] : products.find(item => item.id === id);
  const detail = document.querySelector('#detail');

  if (!detail) return;

  if (!product) {
    detail.innerHTML = '<h1>Product unavailable</h1><p>Please select a model from the catalog.</p>';
    return;
  }

  const p = product;
  const headlines = {
    'hm-300':'A little mist beside your notebook.',
    'mw-24':'More time between sips.',
    'wh-350':'More room below the basin.',
    'wh-550':'A higher flow at the same temperature rise.',
    'tk-350':'One cup. One button.',
    'tk-450':'From green tea to a rolling boil.',
    'fh-600':'Warmth for one desk.',
    'fh-1200':'From one chair to a wider space.'
  };
  const views = ['Studio view', p.id === 'hm-300' ? 'Mist outlet detail' : 'Control detail', 'In context'];
  const comparisonKeys = {
    'Desk Collection': ['Rated power','Power input','Dimensions (W × D × H)','Net weight'],
    'Instant Water Heaters': [
      'Rated power',
      'Control',
      'Flow at a 20 °C temperature rise',
      'Dimensions (W × D × H)'
    ],
    'Travel Kettles': [
      'Capacity',
      'Rated power',
      'Heating modes',
      'Dimensions (W × D × H)'
    ],
    'Space Heaters': [
      'Heat settings',
      'Oscillation',
      'Controls',
      'Dimensions (W × D × H)'
    ]
  };
  const related = products.filter(item => item.category === p.category);
  const keys = (comparisonKeys[p.category] || Object.keys(p.specifications)).filter(key =>
    related.every(item => Object.prototype.hasOwnProperty.call(item.specifications, key))
  );

  document.title = p.model + ' · ' + p.name + ' | NESTORA';

  detail.innerHTML = `<div class="detail-hero">
    <div class="detail-gallery">
      <img id="photo" src="${p.images[0]}" alt="${p.name} — ${views[0]}">
      <div class="thumbs" role="group" aria-label="Product views">
        ${p.images.map((src, i) => `<button type="button" aria-label="${views[i]}" aria-pressed="${i === 0}"><img src="${src}" alt="${p.name} thumbnail ${i + 1}"></button>`).join('')}
      </div>
    </div>
    <div class="detail-purchase">
      <div class="eyebrow">${p.model} · ${p.category}</div>
      <h1>${p.name}</h1>
      <p class="detail-summary">${p.summary}</p>
      <div class="detail-price">US$${p.price.toFixed(2)} / unit</div>
      <div class="detail-moq">MOQ ${p.moq} units</div>
      <p class="detail-price-basis">${p.priceBasis}</p><ul class="detail-feature-list">${p.features.map(feature => `<li>${feature}</li>`).join("")}</ul>

      <a class="detail-cta" href="inquiry.html?product=${p.id}">Request a Quote <span aria-hidden="true">→</span></a>
    </div>
  </div>

  <hr class="detail-rule">

  <section class="detail-lifestyle" aria-labelledby="detail-lifestyle-title">
    <div class="detail-lifestyle-image"><img src="${p.images[2]}" alt="${p.name} — ${views[2]}"></div>
    <div class="detail-lifestyle-copy">
      <div class="eyebrow">In context</div>
      <h2 id="detail-lifestyle-title">${headlines[p.id]}</h2>
      <p>${p.description}</p>

    </div>
  </section>

  <section id="compare" class="detail-compare" aria-labelledby="detail-compare-title">
    <div class="detail-section-heading">
      <div class="eyebrow">Choose your fit</div>
      <h2 id="detail-compare-title">${p.category === 'Desk Collection' ? 'Two designs for the desk.' : 'Compare ' + p.category.toLowerCase() + '.'}</h2>
    </div>
    <div class="detail-compare-grid">${related.map(item => `<article class="detail-compare-card${item.id === p.id ? ' is-current' : ''}">
      <img class="compare-photo" src="${item.images[0]}" alt=""><div class="eyebrow">${item.model}</div>
      <h3>${item.name}</h3>
      <p>${item.summary}</p>
      <div class="detail-compare-price">US$${item.price.toFixed(2)} / unit</div>
      <div class="detail-compare-moq">MOQ ${item.moq} units</div>
      <div class="detail-compare-specs">${keys.map(key => `<div class="detail-compare-row"><span>${key}</span><strong>${item.specifications[key]}</strong></div>`).join('')}</div>
      <a class="detail-compare-link" href="product.html?id=${item.id}">View ${item.model} details <span aria-hidden="true">→</span></a>
    </article>`).join('')}</div>
  </section>

  <section class="detail-logistics" aria-labelledby="detail-logistics-title">
    <div class="detail-section-heading">
      <div class="eyebrow">Plan the order</div>
      <h2 id="detail-logistics-title">From sample to shipment.</h2>
    </div>
    <div class="detail-logistics-grid">
      <div><div class="eyebrow">Production lead time</div><p>${p.leadTime}</p></div>
      <div><div class="eyebrow">Packaging &amp; delivery</div><p>${p.packaging}</p></div>
      <div><div class="eyebrow">Private label options</div><p>${p.customization}</p></div>
    </div>
    <div class="detail-order-note"><p>For a freight estimate, include the destination and order quantity in your inquiry.</p><a class="detail-cta" href="inquiry.html?product=${p.id}">Discuss this model <span aria-hidden="true">→</span></a></div>
  </section>

  <section class="detail-specs" aria-labelledby="detail-specs-title">
    <div class="detail-section-heading">
      <div class="eyebrow">Technical details</div>
      <h2 id="detail-specs-title">Complete specifications.</h2>
    </div>
    <table class="detail-specs-table"><tbody>${Object.entries(p.specifications).map(([key, value]) => `<tr><th scope="row">${key}</th><td>${value}</td></tr>`).join('')}</tbody></table>
  </section>`;

  const buttons = detail.querySelectorAll('.thumbs button');
  const photo = detail.querySelector('#photo');
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      photo.src = p.images[i];
      photo.alt = p.name + ' — ' + views[i];
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
    });
  });
})();


