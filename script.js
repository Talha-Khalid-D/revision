const products = [
    {
        id: 1,
        title: "Premium Wireless Headphones",
        price: 299.99,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
    },
    {
        id: 2,
        title: "Minimalist Leather Watch",
        price: 189.00,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
    },
    {
        id: 3,
        title: "Smart Home Speaker",
        price: 129.50,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=500&q=80"
    },
    {
        id: 4,
        title: "Ergonomic Office Chair",
        price: 450.00,
        category: "Furniture",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
    },
    {
        id: 5,
        title: "Glass Coffee Brewer",
        price: 45.00,
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1544200175-ca6e80a7b325?w=500&q=80"
    },
    {
        id: 6,
        title: "Portable Projector",
        price: 320.00,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=500&q=80"
    }
];

let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartDrawer = document.getElementById('cart-drawer');
const cartIcon = document.getElementById('cart-icon');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total-amount');
const cartCountElement = document.querySelector('.cart-count');

// Initialize Products
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-footer">
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    // Update Cart Items
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div style="width: 60px; height: 60px; background: var(--glass); border-radius: 8px; overflow: hidden;">
                <img src="${item.image}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="item-info">
                <h4>${item.title}</h4>
                <p style="font-size: 0.9rem; color: var(--text-muted);">$${item.price.toFixed(2)} x ${item.quantity}</p>
                <span class="remove-item" onclick="removeFromCart(${item.id})">Remove</span>
            </div>
        </div>
    `).join('');

    // Update Totals
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `$${total.toFixed(2)}`;
    
    // Update Cart Count
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = count;
}

function openCart() {
    cartDrawer.classList.add('active');
    overlay.classList.add('active');
}

function closeCartDrawer() {
    cartDrawer.classList.remove('active');
    overlay.classList.remove('active');
}

// Event Listeners
cartIcon.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartDrawer);
overlay.addEventListener('click', closeCartDrawer);

// Initial Render
renderProducts();
