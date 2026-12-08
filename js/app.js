function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!list || list.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No products found</h3><p>Try a different search or call us at 801-975-7650.</p></div>';
    return;
  }
  container.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-body">
        <h3>${p.title}</h3>
        <div>
          <span class="price">$${p.price}</span>
          ${p.listPrice ? `<span class="list-price">$${p.listPrice}</span>` : ''}
        </div>
        <p class="code">Code: ${p.code}</p>
        <a href="products/${p.slug}.html" class="btn-details">View Details →</a>
      </div>
    </div>
  `).join('');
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

document.addEventListener('DOMContentLoaded', () => {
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
