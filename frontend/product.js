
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

loadProduct();
