
const API = window.SITE.api.replace(/\/$/, '');

const container = document.querySelector('#product-details');

const esc = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));

const money = (amount) =>
    '₹' + Number(amount).toLocaleString('en-IN');



async function loadProduct() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        container.innerHTML = '<p class="note">Product ID is missing.</p>';
        return;
    }

    try {
        const response = await fetch(`${API}/api/products/${encodeURIComponent(id)}`);

        if (!response.ok) {
            throw new Error('Product not found');
        }

        const product = await response.json();

        const image = product.image_url
            ? `<img src="${esc(product.image_url)}"
                   alt="${esc(product.name)}"
                   class="product-detail-image">`
            : '<div class="product-no-image">Image not available</div>';

        container.innerHTML = `
            <div class="product-detail-layout">

                <div class="product-detail-picture">
                    ${image}
                </div>

                <div class="product-detail-info">
                    <p class="product-category">
                        ${esc(product.subcategory || product.category)}
                    </p>

                    <h1>${esc(product.name)}</h1>

                    <p class="product-detail-price">
                        ${money(product.price)}
                    </p>

                    <p class="product-description">
                        ${esc(product.description || 'No description available.')}
                    </p>

                    <p class="product-stock">
                        ${product.in_stock ? 'In Stock' : 'Currently Sold Out'}
                    </p>

                    <a href="index.html#shop" class="btn">
                        Continue Shopping
                    </a>
                </div>

            </div>
        `;

        document.title = `${product.name} | Madhura Sarees`;

    } catch (error) {
        console.error('Error loading product:', error);
        container.innerHTML = `
            <p class="note">
                Unable to load this product. Please try again later.
            </p>
            <a href="index.html#shop" class="btn">Back to Collection</a>
        `;
    }
}
function render(p) {
    document.title = `${p.name} | Madhura Sarees`;
    const images = p.images?.length ? p.images : [p.imageUrl];
    const msg = encodeURIComponent(`Hi, I'm interested in ${p.name} (ID ${p.id})`);

    box.innerHTML = `
    <div class="detail-grid">
      <div class="gallery">
        <img id="main-img" class="main-img" src="${images[0]}" alt="${p.name}">
        <div class="thumbs">
          ${images.map((src, i) => `
            <img src="${src}" class="${i === 0 ? "active" : ""}" data-src="${src}" alt="">
          `).join("")}
        </div>
      </div>

      <div class="info">
        <span class="category">${p.category}</span>
        <h1>${p.name}</h1>
        <p class="price">₹${p.price}</p>
        <p class="desc">${p.description ?? ""}</p>
        <ul class="specs">
          ${p.fabric ? `<li><b>Fabric:</b> ${p.fabric}</li>` : ""}
          ${p.color ? `<li><b>Color:</b> ${p.color}</li>` : ""}
          ${p.careInstructions ? `<li><b>Care:</b> ${p.careInstructions}</li>` : ""}
        </ul>
        <a class="btn" target="_blank" rel="noreferrer"
           href="https://wa.me/91XXXXXXXXXX?text=${msg}">Enquire on WhatsApp</a>
      </div>
    </div>`;

    // thumbnail click swaps the main image
    box.querySelectorAll(".thumbs img").forEach(t => {
        t.addEventListener("click", () => {
            document.getElementById("main-img").src = t.dataset.src;
            box.querySelectorAll(".thumbs img").forEach(x => x.classList.remove("active"));
            t.classList.add("active");
        });
    });
}
loadProduct();
