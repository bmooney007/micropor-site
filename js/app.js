function getProductPath(slug) {
  // Adjust relative path based on current location
  const path = window.location.pathname;
  if (path.includes('/categories/') || path.includes('/products/')) {
    return '../products/' + slug + '.html';
  }
  return 'products/' + slug + '.html';
}

function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!list || list.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try a different search or call us at 801-975-7650.</p></div>';
    return;
  }
  container.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-img-placeholder">
        <span>Image</span>
      </div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <div>
          <span class="price">$${p.price}</span>
          ${p.listPrice ? `<span class="list-price">$${p.listPrice}</span>` : ''}
        </div>
        <p class="code">Code: ${p.code}</p>
        <div class="card-actions">
          <a href="${getProductPath(p.slug)}" class="btn-details">View Details →</a>
          <button class="btn-add-cart" data-slug="${p.slug}" data-title="${p.title.replace(/"/g, '"')}" data-price="${p.price}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');

  // Attach cart buttons
  container.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart({
        slug: btn.dataset.slug,
        title: btn.dataset.title,
        price: btn.dataset.price
      });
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

// Simple cart using localStorage
function getCart() {
  return JSON.parse(localStorage.getItem('micropor-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('micropor-cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(i => i.slug === item.slug);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart(cart);
  alert(`Added "${item.title}" to cart`);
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

  // Featured products on homepage
  if (document.getElementById('featured') && typeof products !== 'undefined') {
    const featured = products
      .filter(p => p.listPrice && parseFloat(p.listPrice) > parseFloat(p.price) * 1.15)
      .slice(0, 8);
    renderProducts(featured.length ? featured : products.slice(0, 6), 'featured');
  }

  // Search functionality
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
