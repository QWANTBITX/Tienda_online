import api from './api.js';

const productsGrid = document.getElementById('products-grid');
const cartCountBadge = document.getElementById('cart-count-badge');

// State management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    if (cartCountBadge) cartCountBadge.textContent = totalItems;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product, event) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();

    // Toast notification (minimalist)
    alert(`Added ${product.nombre} to cart!`);
}

async function renderProducts() {
    try {
        const products = await api.getProducts();

        if (!productsGrid) return;

        if (products.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No products found.</p>';
            return;
        }

        productsGrid.innerHTML = products.map(product => `
            <article class="product-card" data-id="${product.id}">
                <div class="product-image-container">
                    ${product.is_sale ? '<span class="sale-tag">SALE</span>' : ''}
                    <img src="${product.imagen_url || 'https://via.placeholder.com/400'}" alt="${product.nombre}" class="product-image">
                </div>
                <div class="product-info">
                    <h3>${product.nombre}</h3>
                    <p class="product-meta">${product.categoria || 'General'} • ${product.subcategoria || 'Regular'}</p>
                    <p class="product-price">$${product.precio.toFixed(2)}</p>
                </div>
            </article>
        `).join('');

        // Attach events
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const id = parseInt(card.dataset.id);
                const product = products.find(p => p.id === id);
                addToCart(product, e);
            });
        });

    } catch (error) {
        console.error(error);
        if (productsGrid) productsGrid.innerHTML = `<p style="color: red;">Error loading products.</p>`;
    }
}

// Navigation logic
const profileBtn = document.querySelector('img[alt="Profile"]');
if (profileBtn) {
    profileBtn.style.cursor = 'pointer';
    profileBtn.addEventListener('click', () => {
        const user = localStorage.getItem('user');
        window.location.href = user ? 'perfil.html' : 'login.html';
    });
}

// Init
renderProducts();
updateCartUI();
