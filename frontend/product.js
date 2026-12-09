const API = window.SITE.api.replace(/\/$/, '');
const container = document.querySelector('#product-details');

const esc = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

const money = (amount) => '₹' + Number(amount).toLocaleString('en-IN');

async function loadProduct() {
    const id = new URLSearchParams(window.location.search).get('id');

    if (!id) {
        container.innerHTML = '<p class="note">Product ID is missing.</p>';
        return;
    }

    try {
        const res = await fetch(`${API}/api/products/${encodeURIComponent(id)}`);
        if (!res.ok) throw new Error('Product not found');
        const p = await res.json();

        const image = p.image_url
            ? `<img src="${esc(p.image_url)}" alt="${esc(p.name)}" class="product-detail-image">`
            : '<div class="product-no-image">Image not available</div>';

        // optional enquiry button, only shown if the owner's phone is set in config.js
        const phone = String(window.SITE.owner?.phone ?? '').replace(/\D/g, '');
        const msg = encodeURIComponent(`Hi, I'm interested in ${p.name} (ID ${p.id})`);
        const enquiry = phone
            ? `<a class="btn" target="_blank" rel="noreferrer"
            href="https://wa.me/${phone}?text=${msg}">Enquire on WhatsApp</a>`
            : '';

        container.innerHTML = `
      <div class="product-detail-layout">
        <div class="product-detail-picture">${image}</div>
        <div class="product-detail-info">
          <p class="product-category">${esc(p.subcategory || p.category)}</p>
          <h1>${esc(p.name)}</h1>
          <p class="product-detail-price">${money(p.price)}</p>
          <p class="product-description">${esc(p.description || 'No description available.')}</p>
          <p class="product-stock">${p.in_stock ? 'In Stock' : 'Currently Sold Out'}</p>
          ${enquiry}
          <a href="index.html#shop" class="btn line">Continue Shopping</a>
        </div>
      </div>`;

        document.title = `${p.name} | Madhura Sarees`;
    } catch (err) {
        console.error('Error loading product:', err);
        container.innerHTML = `
      <p class="note">Unable to load this product. Please try again later.</p>
      <a href="index.html#shop" class="btn">Back to Collection</a>`;
    }
}

loadProduct();