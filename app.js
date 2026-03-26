/**
 * ============================================
 * ROUHY WEARS PWA - Main Application Script
 * ============================================
 */

// ============================================
// PRODUCT CATALOG - Easy Upload System
// Add your 13 products here following this structure
// ============================================

const productCatalog = [
    {
        id: 1,
        imageUrl: 'assets/img1.jpg',
        title: 'Elegant Floral Kurti',
        description: 'Premium cotton kurti with intricate floral embroidery',
        sizes: ['S', 'M', 'L', 'XL'],
        price: 699,
        category: 'kurtis'
    },
    {
        id: 2,
        imageUrl: 'assets/img2.jpg',
        title: 'Blush Co-ord Set',
        description: 'Trendy matching set perfect for casual outings',
        sizes: ['S', 'M', 'L'],
        price: 799,
        category: 'co-ord'
    },
    {
        id: 3,
        imageUrl: 'assets/img3.jpg',
        title: 'Party Wear Gown',
        description: 'Stunning evening gown with elegant draping',
        sizes: ['M', 'L', 'XL'],
        price: 749,
        category: 'party'
    },
    {
        id: 4,
        imageUrl: 'assets/img4.jpg',
        title: 'Premium Hijab',
        description: 'Soft, breathable fabric with elegant fall',
        sizes: ['One Size'],
        price: 499,
        category: 'hijabs'
    },
    {
        id: 5,
        imageUrl: 'assets/img5.jpg',
        title: 'Anarkali Kurti Set',
        description: 'Traditional Anarkali with matching dupatta',
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        price: 899,
        category: 'kurtis'
    },
    {
        id: 6,
        imageUrl: 'assets/img6.jpg',
        title: 'Western Crop Top',
        description: 'Stylish crop top for modern looks',
        sizes: ['S', 'M', 'L'],
        price: 549,
        category: 'western'
    },
    {
        id: 7,
        imageUrl: 'assets/img7.jpg',
        title: 'Sharara Suit',
        description: 'Elegant sharara with intricate work',
        sizes: ['M', 'L', 'XL'],
        price: 1299,
        category: 'sharara'
    },
    {
        id: 8,
        imageUrl: 'assets/img8.jpg',
        title: 'Printed Co-ord Set',
        description: 'Comfortable matching set with geometric print',
        sizes: ['S', 'M', 'L'],
        price: 749,
        category: 'co-ord'
    },
    {
        id: 9,
        imageUrl: 'assets/img9.jpg',
        title: 'Kids Frocks',
        description: 'Adorable party wear frock for little ones',
        sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
        price: 599,
        category: 'kids'
    },
    {
        id: 10,
        imageUrl: 'assets/img10.jpg',
        title: 'Silk Kurti',
        description: 'Luxurious silk blend kurti for special occasions',
        sizes: ['S', 'M', 'L', 'XL'],
        price: 999,
        category: 'kurtis'
    },
    {
        id: 11,
        imageUrl: 'assets/img11.jpg',
        title: 'Party Dress',
        description: 'Glamorous dress perfect for night parties',
        sizes: ['S', 'M', 'L'],
        price: 899,
        category: 'party'
    },
    {
        id: 12,
        imageUrl: 'assets/img12.jpg',
        title: 'Casual Western Set',
        description: 'Comfortable everyday western wear',
        sizes: ['M', 'L', 'XL'],
        price: 649,
        category: 'western'
    },
    {
        id: 13,
        imageUrl: 'assets/img13.jpg',
        title: 'Designer Hijab',
        description: 'Premium designer hijab with embellishments',
        sizes: ['One Size'],
        price: 699,
        category: 'hijabs'
    }
];

// ============================================
// SHOPPING CART STATE
// ============================================

let cart = [];
let currentFilter = 'all';

// ============================================
// DOM ELEMENTS
// ============================================

const productContainer = document.getElementById('productContainer');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const toast = document.getElementById('toast');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryItems = document.querySelectorAll('.category-item');

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productCatalog);
    setupEventListeners();
    registerServiceWorker();
    loadCartFromStorage();
});

// ============================================
// PRODUCT RENDERING
// ============================================

function renderProducts(products) {
    if (!productContainer) return;
    
    productContainer.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.imageUrl}" alt="${product.title}" onerror="this.src='assets/placeholder.jpg'">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-sizes">
                    ${product.sizes.map(size => `<span class="size-tag">${size}</span>`).join('')}
                </div>
                <div class="product-footer">
                    <span class="product-price">₹${product.price.toLocaleString()}</span>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// FILTER FUNCTIONALITY
// ============================================

function filterProducts(category) {
    currentFilter = category;
    
    // Update active button state
    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
    
    if (category === 'all') {
        renderProducts(productCatalog);
    } else {
        const filtered = productCatalog.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// ============================================
// CART FUNCTIONALITY
// ============================================

function addToCart(productId) {
    const product = productCatalog.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    saveCartToStorage();
    showToast(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
        saveCartToStorage();
    }
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart modal
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '₹0';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.imageUrl}" alt="${item.title}">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <p class="cart-item-price">₹${item.price.toLocaleString()} × ${item.quantity}</p>
                    <div class="quantity-controls">
                        <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `₹${total.toLocaleString()}`;
    }
}

function saveCartToStorage() {
    localStorage.setItem('rouhyCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('rouhyCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Cart modal
    cartBtn?.addEventListener('click', () => cartModal.classList.add('active'));
    closeCartBtn?.addEventListener('click', () => cartModal.classList.remove('active'));
    cartModal?.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.classList.remove('active');
    });
    
    // Mobile menu
    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
    });
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => filterProducts(btn.dataset.filter));
    });
    
    // Category items
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            filterProducts(category);
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ============================================
// SERVICE WORKER REGISTRATION (PWA)
// ============================================

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration.scope);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        });
        
        // Listen for install prompt
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            showInstallPrompt();
        });
        
        function showInstallPrompt() {
            const prompt = document.createElement('div');
            prompt.className = 'install-prompt';
            prompt.innerHTML = `
                <h4>Install Rouhy App</h4>
                <p>Get quick access to our latest collection!</p>
                <button class="btn-install" id="installBtn">Install</button>
                <button class="btn-dismiss" id="dismissBtn">Later</button>
            `;
            document.body.appendChild(prompt);
            prompt.classList.add('show');
            
            document.getElementById('installBtn')?.addEventListener('click', () => {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then(choice => {
                    if (choice.outcome === 'accepted') {
                        console.log('User accepted install');
                    }
                    prompt.remove();
                });
            });
            
            document.getElementById('dismissBtn')?.addEventListener('click', () => {
                prompt.remove();
            });
        }
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu if open
            mobileMenu?.classList.remove('active');
            mobileMenuBtn.textContent = '☰';
        }
    });
});

// Add hover effect to product cards
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            productCards.forEach(c => {
                if (c !== this) c.style.opacity = '0.7';
            });
        });
        card.addEventListener('mouseleave', function() {
            productCards.forEach(c => c.style.opacity = '1');
        });
    });
});
