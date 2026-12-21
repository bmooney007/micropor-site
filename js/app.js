function getProductPath(slug) {
  const path = window.location.pathname;
  if (path.includes('/categories/') || path.includes('/products/')) {
    return '../products/product.html?slug=' + encodeURIComponent(slug);
  }
  return 'products/product.html?slug=' + encodeURIComponent(slug);
}


function inCategory(product, cat) {
  if (!product) return false;
  if (product.categories && Array.isArray(product.categories)) {
    return product.categories.includes(cat);
  }
  return product.category === cat;
}

function getProductCodes(product) {
  if (product.codes && Array.isArray(product.codes) && product.codes.length) {
    return product.codes.join(" / ");
  }
  return product.code || "";
}

function getImageBasePath() {
  const path = window.location.pathname;
  if (path.includes('/categories/') || path.includes('/products/')) {
    return '../images/products/';
  }
  return 'images/products/';
}

function getProductImage(product) {
  // Prefer local image named by slug
  const base = getImageBasePath();
  const local = base + product.slug.toLowerCase() + '.jpg';
  return local;
}

function extractUoM(product) {
  const text = ((product.title || '') + ' ' + (product.description || '')).toLowerCase();

  const patterns = [
    { re: /(\d+)\s*ea\s*\/?\s*case|(\d+)\s*\/\s*case|(\d+)\s*per\s*case|case\s*of\s*(\d+)/i, label: 'Case' },
    { re: /(\d+)\s*\/\s*cs|(\d+)\s*cs\b|case\s*of\s*(\d+)/i, label: 'Case' },
    { re: /box\s*of\s*(\d+)|(\d+)\s*\/\s*box|(\d+)\s*per\s*box/i, label: 'Box' },
    { re: /(\d+)\s*pr\s*\/?\s*bx|(\d+)\s*pairs?\s*\/?\s*box|(\d+)\s*pr\/bx/i, label: 'Box' },
    { re: /(\d+)\s*\/\s*bag|(\d+)\s*each\s*\/?\s*bag|(\d+)\s*ea\s*\/?\s*bag/i, label: 'Bag' },
    { re: /(\d+)\s*roll/i, label: 'Roll' },
    { re: /pair|\bpr\b/i, label: 'Pair' },
    { re: /\bkit\b/i, label: 'Kit' },
    { re: /\boz\b|ounce/i, label: 'Each' },
    { re: /\bea\b|each/i, label: 'Each' }
  ];

  for (const p of patterns) {
    const m = text.match(p.re);
    if (m) {
      const qty = m[1] || m[2] || m[3] || m[4];
      if (qty && (p.label === 'Case' || p.label === 'Box' || p.label === 'Bag')) {
        return `${qty} / ${p.label}`;
      }
      return p.label;
    }
  }

  if (/glove/i.test(product.title)) return 'Pair';
  if (/vest|hard hat|respirator|flashlight|goggle|glass|cap|cover|towel|stick|strap|backpack|bag|ear muff|earmuff|sanitizer/i.test(product.title)) return 'Each';

  return 'Each';
}

function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!list || list.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try a different search or call us at 801-975-7650.</p></div>';
    return;
  }

  container.innerHTML = list.map(p => {
    const uom = extractUoM(p);
    const imgUrl = getProductImage(p);
    const imgHtml = `<img src="${imgUrl}" alt="${p.title.replace(/"/g, '"')}" style="width:100%;height:160px;object-fit:contain;background:#f8fafc;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
         <div class="card-img-placeholder" style="display:none;"><span>Image</span></div>`;

    return `
    <div class="card">
      ${imgHtml}
      <div class="card-body">
        <h3>${p.title}</h3>
        <div>
          <span class="price">$${p.price}</span>
          ${p.listPrice ? `<span class="list-price">$${p.listPrice}</span>` : ''}
        </div>
        <p class="code">Code: ${getProductCodes(p)}</p>
        <p class="uom" style="font-size:0.9rem;color:#64748b;margin:0.25rem 0;">UoM: ${uom}</p>
        <div class="card-actions" style="display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
          <a href="${getProductPath(p.slug)}" class="btn-details">View Details →</a>
          <div style="display:flex;align-items:center;gap:0.35rem;">
            <input type="number" class="qty-bubble" min="1" value="1" data-slug="${p.slug}" style="width:52px;padding:0.35rem;text-align:center;border:1px solid #e2e8f0;border-radius:6px;">
            <button class="btn-add-cart" data-slug="${p.slug}" data-title="${p.title.replace(/"/g, '"')}" data-price="${p.price}">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  container.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const slug = btn.dataset.slug;
      const qtyInput = container.querySelector(`.qty-bubble[data-slug="${slug}"]`);
      let qty = parseInt(qtyInput && qtyInput.value) || 1;
      if (qty < 1) qty = 1;
      addToCart({
        slug: slug,
        title: btn.dataset.title,
        price: btn.dataset.price
      }, qty);
    });
  });
}

function searchProducts(query) {
  if (!query || !products) return [];
  const q = query.toLowerCase().trim();
  return products.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.code.toLowerCase().includes(q) ||
    (p.description && p.description.toLowerCase().includes(q)) ||
    (p.category && p.category.toLowerCase().includes(q))
  );
}

function getCart() {
  return JSON.parse(localStorage.getItem('micropor-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('micropor-cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(item, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.slug === item.slug);
  if (existing) {
    existing.qty = (existing.qty || 1) + qty;
  } else {
    cart.push({ ...item, qty: qty });
  }
  saveCart(cart);
  alert(`Added ${qty} × "${item.title}" to cart`);
}

function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    const total = getCart().reduce((sum, i) => sum + (i.qty || 1), 0);
    countEl.textContent = total;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  if (document.getElementById('featured') && typeof products !== 'undefined') {
    const featured = products
      .filter(p => p.listPrice && parseFloat(p.listPrice) > parseFloat(p.price) * 1.15)
      .slice(0, 8);
    renderProducts(featured.length ? featured : products.slice(0, 6), 'featured');
  }

  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value;
      if (query.length < 2) {
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
        return;
      }
      const results = searchProducts(query).slice(0, 12);
      searchResults.style.display = 'block';
      renderProducts(results, 'searchResults');
    });
  }
});
