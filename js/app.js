function renderProducts(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!list || list.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No products listed yet</h3><p>Call us at 801-975-7650 for availability and special orders.</p></div>';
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

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('featured') && typeof products !== 'undefined') {
    const featured = products
      .filter(p => p.listPrice && parseFloat(p.listPrice) > parseFloat(p.price) * 1.2)
      .slice(0, 8);
    renderProducts(featured.length ? featured : products.slice(0, 6), 'featured');
  }
});
