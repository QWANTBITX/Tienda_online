const cartItemsList = document.getElementById('cart-items-list');
const cartCountBadge = document.getElementById('cart-count-badge');
const cartItemsCountHeader = document.getElementById('cart-items-count-header');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalAmountEl = document.getElementById('total-amount');
const emptyCartView = document.getElementById('empty-cart-view');
const cartLayout = document.querySelector('.cart-layout');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartUI() {
    localStorage.setItem('cart', JSON.stringify(cart));
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    if (cartCountBadge) cartCountBadge.textContent = totalItems;
    if (cartItemsCountHeader) cartItemsCountHeader.textContent = `(${totalItems} items)`;
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function renderCart() {
    if (cart.length === 0) {
        if (cartLayout) cartLayout.style.display = 'none';
        if (emptyCartView) emptyCartView.style.display = 'block';
        return;
    }

    if (cartLayout) cartLayout.style.display = 'grid';
    if (emptyCartView) emptyCartView.style.display = 'none';

    cartItemsList.innerHTML = cart.map(item => `
        <article class="cart-item">
            <img src="${item.imagen_url || 'https://via.placeholder.com/400'}" alt="${item.nombre}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.nombre}</h4>
                <p class="cart-item-details">Size: M | Color: Arctic White</p>
                <button class="btn-remove" data-id="${item.id}" style="background: none; border: none; color: var(--text-muted); font-size: 0.75rem; cursor: pointer; margin-top: 0.5rem; display: flex; align-items: center; gap: 0.25rem;">
                    <img src="https://api.iconify.design/heroicons:trash.svg" width="14"> Remove
                </button>
            </div>
            <div class="cart-qty-controls">
                <button class="qty-btn" data-id="${item.id}" data-delta="-1">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
            </div>
            <div class="cart-item-price">$${(item.precio * item.quantity).toFixed(2)}</div>
        </article>
    `).join('');

    // Calculate totals
    const subtotal = cart.reduce((acc, item) => acc + (item.precio * item.quantity), 0);
    const tax = subtotal * 0.05; // 5% example tax
    const total = subtotal + tax;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalAmountEl.textContent = `$${total.toFixed(2)}`;

    // Events
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.onclick = (e) => {
            const id = parseInt(btn.dataset.id);
            const delta = parseInt(btn.dataset.delta);
            updateQuantity(id, delta);
        };
    });

    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.onclick = (e) => {
            const id = parseInt(btn.dataset.id);
            removeFromCart(id);
        };
    });
}

// Profile navigation
const profileBtn = document.querySelector('img[alt="Profile"]');
if (profileBtn) {
    profileBtn.onclick = () => {
        const user = localStorage.getItem('user');
        window.location.href = user ? 'perfil.html' : 'login.html';
    };
}

// Init
renderCart();
const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
if (cartCountBadge) cartCountBadge.textContent = totalItems;
if (cartItemsCountHeader) cartItemsCountHeader.textContent = `(${totalItems} items)`;
