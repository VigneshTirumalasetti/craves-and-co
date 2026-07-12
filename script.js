/* ==========================================================================
   CRAVE & CO. - CORE JAVASCRIPT APP LOGIC
   ========================================================================== */

// --- PRODUCT DATABASE ---
const PRODUCTS = [
    {
        id: 'food-burger-1',
        name: 'Signature Truffle Burger',
        category: 'Burger',
        description: 'Double Wagyu beef patty, molten English cheddar, fresh micro-greens, heirloom tomatoes, and custom black truffle aioli.',
        rating: 4.9,
        calories: 520,
        time: '15-20 min',
        price: 499,
        image: 'assets/images/hero_burger.jpg',
        tags: ['nonveg', 'popular']
    },
    {
        id: 'food-pizza-1',
        name: 'Wood-fired Margherita Pizza',
        category: 'Pizza',
        description: 'Imported San Marzano tomatoes, fresh buffalo mozzarella, hand-torn basil leaves, finished with cold-pressed olive oil.',
        rating: 4.8,
        calories: 610,
        time: '20-25 min',
        price: 599,
        image: 'assets/images/hero_pizza.jpg',
        tags: ['veg', 'popular']
    },
    {
        id: 'food-fries-1',
        name: 'Rosemary Truffle Wedges',
        category: 'Healthy Meals',
        description: 'Thick hand-cut sweet potato wedges tossed in wild rosemary sea salt and black truffle flakes.',
        rating: 4.6,
        calories: 250,
        time: '10-15 min',
        price: 249,
        image: 'assets/images/hero_fries.jpg',
        tags: ['veg']
    },
    {
        id: 'drink-berry',
        name: 'Wild Berry Spark Soda',
        category: 'Soft Drinks',
        description: 'Bespoke carbonated sparkling extract infused with wild mountain blueberries and raspberries.',
        rating: 4.9,
        calories: 95,
        time: '5-10 min',
        price: 149,
        image: 'assets/images/can_berry.jpg',
        tags: ['veg']
    },
    {
        id: 'drink-lemon',
        name: 'Lime Zest Spark Soda',
        category: 'Soft Drinks',
        description: 'Artisanal carbonated premium hydration containing organic lemon extracts and cold-pressed lime juice.',
        rating: 4.8,
        calories: 80,
        time: '5-10 min',
        price: 129,
        image: 'assets/images/can_lemon.jpg',
        tags: ['veg', 'popular']
    },
    {
        id: 'drink-orange',
        name: 'Blood Orange Spark Soda',
        category: 'Soft Drinks',
        description: 'Rich organic carbonated blood orange tonic with subtle highlights of sweet yellow peaches.',
        rating: 4.7,
        calories: 90,
        time: '5-10 min',
        price: 149,
        image: 'assets/images/can_orange.jpg',
        tags: ['veg']
    },
    {
        id: 'food-pasta-1',
        name: 'Slow Roasted Tuscan Pasta',
        category: 'Pasta',
        description: 'Artisanal Tagliatelle pasta tossed in roasted cherry tomato passata, kalamata olives, and shaved parmesan.',
        rating: 4.7,
        calories: 420,
        time: '20-30 min',
        price: 499,
        image: 'assets/images/hero_pizza.jpg',
        tags: ['veg']
    },
    {
        id: 'food-chicken-1',
        name: 'Crispy Rosemary Tenders',
        category: 'Chicken',
        description: 'Premium organic buttermilk chicken tenders seasoned with rosemary, garlic, and hot cayenne pepper.',
        rating: 4.8,
        calories: 480,
        time: '15-20 min',
        price: 349,
        image: 'assets/images/hero_fries.jpg',
        tags: ['nonveg', 'spicy']
    },
    {
        id: 'food-coffee-1',
        name: 'Smoked Nitro Cold Brew',
        category: 'Coffee',
        description: 'Nitrogen-charged single-origin Ethiopian coffee beans cold-steeped for 24 hours with oakwood smoke highlights.',
        rating: 4.9,
        calories: 10,
        time: '5-10 min',
        price: 199,
        image: 'assets/images/hero_drink.jpg',
        tags: ['veg']
    },
    {
        id: 'food-dessert-1',
        name: 'Pistachio Raspberry Tart',
        category: 'Desserts',
        description: 'Rich Sicilian pistachio creme and fresh raspberry jam in an organic butter shortbread crust.',
        rating: 4.9,
        calories: 310,
        time: '10-15 min',
        price: 299,
        image: 'assets/images/hero_burger.jpg',
        tags: ['veg']
    },
    {
        id: 'food-seafood-1',
        name: 'Flame Grilled Salmon Bowl',
        category: 'Seafood',
        description: 'Tender Atlantic salmon grilled over cherry wood coals, served with wild brown rice and avocado cubes.',
        rating: 4.9,
        calories: 380,
        time: '15-20 min',
        price: 699,
        image: 'assets/images/hero_pizza.jpg',
        tags: ['nonveg']
    }
];

// --- APP STATE ---
let state = {
    cart: [],
    wishlist: [],
    recentlyViewed: [],
    currentCategory: 'all',
    activeFilters: new Set(),
    priceSort: 'default',
    ratingSort: 'default',
    searchQuery: '',
    currentTheme: 'light',
    appliedPromo: null
};

// --- DOM ELEMENTS ---
const DOM = {
    loadingScreen: document.getElementById('loading-screen'),
    cursorGlow: document.getElementById('cursor-glow'),
    scrollBar: document.getElementById('scroll-bar'),
    header: document.getElementById('header'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    backToTopBtn: document.getElementById('back-to-top'),
    foodSearch: document.getElementById('food-search'),
    categoryTrack: document.getElementById('category-track'),
    menuGrid: document.getElementById('menu-grid'),
    priceFilter: document.getElementById('price-filter'),
    ratingFilter: document.getElementById('rating-filter'),
    filterPills: document.querySelectorAll('.filter-pill'),
    
    // Cart elements
    cartDrawer: document.getElementById('cart-drawer'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartToggleBtn: document.getElementById('cart-toggle-btn'),
    cartCloseBtn: document.getElementById('cart-close'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartCounter: document.getElementById('cart-counter'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartTax: document.getElementById('cart-tax'),
    cartDelivery: document.getElementById('cart-delivery'),
    cartDiscount: document.getElementById('cart-discount'),
    promoDiscountRow: document.getElementById('promo-discount-row'),
    cartGrandTotal: document.getElementById('cart-grand-total'),
    promoInput: document.getElementById('promo-code-input'),
    promoApplyBtn: document.getElementById('promo-apply-btn'),
    
    // Wishlist elements
    wishlistBtn: document.getElementById('wishlist-btn'),
    wishlistCounter: document.getElementById('wishlist-counter'),
    
    // Checkout elements
    checkoutTriggerBtn: document.getElementById('checkout-trigger-btn'),
    checkoutModalOverlay: document.getElementById('checkout-modal-overlay'),
    checkoutCloseBtn: document.getElementById('checkout-close'),
    checkoutForm: document.getElementById('checkout-form'),
    checkoutItemsTotal: document.getElementById('checkout-items-total'),
    checkoutGrandTotal: document.getElementById('checkout-grand-total'),
    
    // Tracker elements
    trackerModalOverlay: document.getElementById('tracker-modal-overlay'),
    trackerCloseBtn: document.getElementById('tracker-close'),
    trackerOkBtn: document.getElementById('tracker-ok-btn'),
    trackerProgressLine: document.getElementById('tracker-progress-line'),
    trackerSteps: {
        prepare: document.getElementById('step-prepare'),
        cook: document.getElementById('step-cook'),
        transit: document.getElementById('step-transit'),
        deliver: document.getElementById('step-deliver')
    },
    
    // Mobile navigation
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
    mobileNavOverlay: document.getElementById('mobile-nav-overlay'),
    mobileNavClose: document.getElementById('mobile-nav-close'),
    
    toastContainer: document.getElementById('toast-container')
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Check
    initTheme();

    // 2. Load LocalStorage State
    loadStateFromStorage();

    // 3. Render Menu Grid
    setTimeout(() => {
        DOM.loadingScreen.classList.add('hidden');
        renderMenu();
        updateCartUI();
        updateWishlistCounter();
    }, 1500); // Luxury loader delay

    // 4. Setup Event Listeners
    setupEventListeners();
    initHeroParallax();
    initCursorGlow();
    initReviewsCarousel();
});

// --- THEME MANAGEMENT ---
function initTheme() {
    const savedTheme = localStorage.getItem('crave_theme');
    if (savedTheme) {
        state.currentTheme = savedTheme;
    } else {
        // Check system preference
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        state.currentTheme = systemPrefersDark ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', state.currentTheme);
}

function toggleTheme() {
    state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.currentTheme);
    localStorage.setItem('crave_theme', state.currentTheme);
    showToast(`Switched to ${state.currentTheme} mode`, '🌓');
}

// --- LOCAL STORAGE STATE MANAGEMENT ---
function loadStateFromStorage() {
    try {
        const savedCart = localStorage.getItem('crave_cart');
        if (savedCart) state.cart = JSON.parse(savedCart);

        const savedWishlist = localStorage.getItem('crave_wishlist');
        if (savedWishlist) state.wishlist = JSON.parse(savedWishlist);

        const savedRecent = localStorage.getItem('crave_recent');
        if (savedRecent) state.recentlyViewed = JSON.parse(savedRecent);
    } catch (e) {
        console.error('Error loading state from localStorage:', e);
    }
}

function saveCartToStorage() {
    localStorage.setItem('crave_cart', JSON.stringify(state.cart));
}

function saveWishlistToStorage() {
    localStorage.setItem('crave_wishlist', JSON.stringify(state.wishlist));
}

// --- CURSOR GLOW EFFECT ---
function initCursorGlow() {
    document.addEventListener('mousemove', (e) => {
        DOM.cursorGlow.style.left = `${e.clientX}px`;
        DOM.cursorGlow.style.top = `${e.clientY}px`;
    });

    // Make glow interact with buttons and links
    const interactiveElements = document.querySelectorAll('button, a, .category-btn, .food-card, .combo-card, .can-showcase-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => DOM.cursorGlow.classList.add('active'));
        el.addEventListener('mouseleave', () => DOM.cursorGlow.classList.remove('active'));
    });
}

// --- HERO PARALLAX ---
function initHeroParallax() {
    const heroScene = document.getElementById('hero-scene');
    if (!heroScene) return;

    heroScene.addEventListener('mousemove', (e) => {
        const width = heroScene.offsetWidth;
        const height = heroScene.offsetHeight;
        const mouseX = e.offsetX - (width / 2);
        const mouseY = e.offsetY - (height / 2);

        const floaters = heroScene.querySelectorAll('[data-depth]');
        floaters.forEach(item => {
            const depth = parseFloat(item.getAttribute('data-depth'));
            const moveX = mouseX * depth * 0.15;
            const moveY = mouseY * depth * 0.15;
            item.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// --- RENDER CURATED MENU GRID ---
function renderMenu() {
    DOM.menuGrid.innerHTML = '';
    
    // Apply filters
    let filtered = PRODUCTS.filter(p => {
        // Category check
        if (state.currentCategory !== 'all' && p.category !== state.currentCategory) {
            return false;
        }

        // Search check
        if (state.searchQuery) {
            const query = state.searchQuery.toLowerCase();
            const matchesSearch = p.name.toLowerCase().includes(query) || 
                                  p.category.toLowerCase().includes(query) || 
                                  p.description.toLowerCase().includes(query);
            if (!matchesSearch) return false;
        }

        // Tag checks
        if (state.activeFilters.size > 0) {
            let matchesAllTags = true;
            state.activeFilters.forEach(tag => {
                if (!p.tags.includes(tag)) {
                    matchesAllTags = false;
                }
            });
            if (!matchesAllTags) return false;
        }

        return true;
    });

    // Apply Sorting
    if (state.priceSort === 'low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (state.priceSort === 'high-low') {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (state.ratingSort === 'highest') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        DOM.menuGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px 0;">
                <p style="font-size: 1.2rem; color: var(--text-light);">No gastronomic delights found matching your filters.</p>
                <button class="btn-premium btn-secondary" style="margin-top: 15px;" onclick="resetAllFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    // Render cards
    filtered.forEach(p => {
        const isFav = state.wishlist.includes(p.id);
        const card = document.createElement('div');
        card.className = 'food-card';
        card.setAttribute('data-id', p.id);
        
        card.innerHTML = `
            <button class="card-wishlist-btn ${isFav ? 'active' : ''}" onclick="toggleWishlist('${p.id}', event)" aria-label="Add to Wishlist">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </button>
            <div class="card-img-wrap" onclick="viewProductDetails('${p.id}')">
                <div class="card-img-bg"></div>
                <img src="${p.image}" alt="${p.name}" class="card-img">
            </div>
            <div class="card-meta">
                <span class="card-rating">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    ${p.rating}
                </span>
                <span>🔥 ${p.calories} Cal</span>
                <span>🕒 ${p.time}</span>
            </div>
            <h3 onclick="viewProductDetails('${p.id}')" style="cursor:pointer;">${p.name}</h3>
            <p class="card-desc">${p.description}</p>
            <div class="card-footer">
                <div class="card-price"><span>₹</span>${p.price}</div>
                <button class="card-add-btn" onclick="addToCart('${p.id}')" aria-label="Add ${p.name} to Cart">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
            </div>
        `;
        DOM.menuGrid.appendChild(card);
    });
}

function selectCategory(catName) {
    state.currentCategory = catName;
    
    // Update active category class
    const categoryBtns = DOM.categoryTrack.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        if (btn.getAttribute('data-category') === catName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderMenu();
}

function resetAllFilters() {
    state.searchQuery = '';
    DOM.foodSearch.value = '';
    state.currentCategory = 'all';
    state.activeFilters.clear();
    state.priceSort = 'default';
    state.ratingSort = 'default';
    
    DOM.priceFilter.value = 'default';
    DOM.ratingFilter.value = 'default';
    
    DOM.filterPills.forEach(pill => pill.classList.remove('active'));
    selectCategory('all');
}

// --- SHOPPING CART WORKFLOW ---
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`Added ${product.name} to cart`, '🛒');
    animateCartIcon();
}

function addComboToCart(comboName, price, image) {
    const existing = state.cart.find(item => item.name === comboName);
    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({
            id: `combo-${Date.now()}`,
            name: comboName,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`Added ${comboName} to cart`, '🍱');
    animateCartIcon();
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

function adjustQuantity(productId, amount) {
    const item = state.cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += amount;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCartToStorage();
        updateCartUI();
    }
}

function updateCartUI() {
    // 1. Counter badge
    const totalQty = state.cart.reduce((total, item) => total + item.quantity, 0);
    DOM.cartCounter.textContent = totalQty;
    
    // 2. Render Drawer list
    DOM.cartItemsContainer.innerHTML = '';
    if (state.cart.length === 0) {
        DOM.cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <h3>Your cart is empty</h3>
                <p style="color: var(--text-light);">Delicacies will appear here once added.</p>
            </div>
        `;
        DOM.cartSubtotal.textContent = '₹0';
        DOM.cartTax.textContent = '₹0';
        DOM.cartDelivery.textContent = '₹0';
        DOM.cartGrandTotal.textContent = '₹0';
        DOM.promoDiscountRow.style.display = 'none';
        return;
    }

    state.cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div class="cart-item-img-wrap">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="adjustQuantity('${item.id}', -1)" aria-label="Decrease quantity">-</button>
                    <span class="qty-num">${item.quantity}</span>
                    <button class="qty-btn" onclick="adjustQuantity('${item.id}', 1)" aria-label="Increase quantity">+</button>
                </div>
            </div>
            <div class="cart-item-right">
                <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" aria-label="Remove item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
                <div class="cart-item-price">₹${(item.price * item.quantity)}</div>
            </div>
        `;
        DOM.cartItemsContainer.appendChild(itemEl);
    });

    // 3. Perform calculations
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const delivery = subtotal > 499 || state.appliedPromo === 'FREEDEL' ? 0 : 40;
    
    let discount = 0;
    if (state.appliedPromo === 'CRAVE30' && subtotal >= 499) {
        discount = subtotal * 0.30;
    } else if (state.appliedPromo === 'BOGO50') {
        discount = subtotal * 0.10;
    }

    const grandTotal = subtotal + tax + delivery - discount;

    DOM.cartSubtotal.textContent = `₹${Math.round(subtotal)}`;
    DOM.cartTax.textContent = `₹${Math.round(tax)}`;
    DOM.cartDelivery.textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
    
    if (discount > 0) {
        DOM.cartDiscount.textContent = `-₹${Math.round(discount)}`;
        DOM.promoDiscountRow.style.display = 'flex';
    } else {
        DOM.promoDiscountRow.style.display = 'none';
    }

    DOM.cartGrandTotal.textContent = `₹${Math.round(grandTotal)}`;
}

function applyPromoCode() {
    const code = DOM.promoInput.value.trim().toUpperCase();
    if (!code) return;

    if (code === 'CRAVE30' || code === 'FREEDEL' || code === 'BOGO50') {
        state.appliedPromo = code;
        updateCartUI();
        showToast(`Promo ${code} applied successfully!`, '🏷️');
    } else {
        showToast('Invalid promo code', '❌');
    }
}

function animateCartIcon() {
    const counterBadge = DOM.cartToggleBtn.querySelector('.badge-counter');
    if (counterBadge) {
        counterBadge.style.animation = 'none';
        setTimeout(() => {
            counterBadge.style.animation = 'cartBounce 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }, 10);
    }
}

// --- WISHLIST MANAGEMENT ---
function toggleWishlist(productId, event) {
    if (event) event.stopPropagation();

    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) {
        state.wishlist.splice(idx, 1);
        showToast('Removed from favorites', '💔');
    } else {
        state.wishlist.push(productId);
        showToast('Added to favorites', '💖');
    }

    saveWishlistToStorage();
    updateWishlistCounter();
    renderMenu();
}

function updateWishlistCounter() {
    DOM.wishlistCounter.textContent = state.wishlist.length;
}

// --- REVIEWS CAROUSEL ---
function initReviewsCarousel() {
    const slides = document.querySelectorAll('.review-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    let currentIndex = 0;
    let timer;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function startAutoSlide() {
        timer = setInterval(() => {
            let nextIdx = (currentIndex + 1) % slides.length;
            showSlide(nextIdx);
        }, 5000);
    }

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            clearInterval(timer);
            showSlide(idx);
            startAutoSlide();
        });
    });

    startAutoSlide();
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, icon = '✨') {
    const toast = document.createElement('div');
    toast.className = 'toast glass-panel';
    toast.innerHTML = `
        <div class="toast-icon">${icon}</div>
        <div class="toast-msg">${message}</div>
        <div class="toast-close">×</div>
    `;

    DOM.toastContainer.appendChild(toast);

    // Fade up reveal
    setTimeout(() => toast.classList.add('show'), 10);

    // Auto removal
    const dismissTimer = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3500);

    // Close button click
    toast.querySelector('.toast-close').addEventListener('click', () => {
        clearTimeout(dismissTimer);
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    });
}

// --- ORDER TRACKER TIMELINE ANIMATION ---
function simulateOrderDelivery() {
    DOM.trackerProgressLine.style.width = '0%';
    
    // Reset steps
    Object.values(DOM.trackerSteps).forEach(step => {
        step.classList.remove('active', 'completed');
    });

    // Step 1: Preparing
    DOM.trackerSteps.prepare.classList.add('active');
    
    // Timed progressions
    // Prepare -> Cook (3s)
    setTimeout(() => {
        DOM.trackerSteps.prepare.classList.remove('active');
        DOM.trackerSteps.prepare.classList.add('completed');
        DOM.trackerSteps.cook.classList.add('active');
        DOM.trackerProgressLine.style.width = '33%';
        showToast('Chef started cooking your meal!', '🍳');
    }, 3000);

    // Cook -> Transit (6s)
    setTimeout(() => {
        DOM.trackerSteps.cook.classList.remove('active');
        DOM.trackerSteps.cook.classList.add('completed');
        DOM.trackerSteps.transit.classList.add('active');
        DOM.trackerProgressLine.style.width = '66%';
        showToast('Meal picked up by delivery concierge!', '🛵');
    }, 6000);

    // Transit -> Delivered (10s)
    setTimeout(() => {
        DOM.trackerSteps.transit.classList.remove('active');
        DOM.trackerSteps.transit.classList.add('completed');
        DOM.trackerSteps.deliver.classList.add('active');
        DOM.trackerProgressLine.style.width = '100%';
        showToast('Your gourmet meal has been delivered!', '🏠');
    }, 10000);
}

// --- PRODUCT DETAILS DIALOG (Recently Viewed tracker) ---
function viewProductDetails(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Track recently viewed
    const idx = state.recentlyViewed.indexOf(productId);
    if (idx > -1) {
        state.recentlyViewed.splice(idx, 1);
    }
    state.recentlyViewed.unshift(productId);
    if (state.recentlyViewed.length > 4) {
        state.recentlyViewed.pop();
    }
    localStorage.setItem('crave_recent', JSON.stringify(state.recentlyViewed));

    showToast(`Inspected details for ${product.name}`, '🔍');
}

// --- SETUP EVENT LISTENERS ---
function setupEventListeners() {
    // Navbar Shrink & Back-To-Top
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 50;
        if (scrolled) {
            DOM.header.classList.add('scrolled');
            DOM.backToTopBtn.classList.add('show');
        } else {
            DOM.header.classList.remove('scrolled');
            DOM.backToTopBtn.classList.remove('show');
        }

        // Calculate progress bar width
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        document.documentElement.style.setProperty('--scroll-progress', `${progress}%`);
    });

    DOM.backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Dark/Light toggle click
    DOM.themeToggleBtn.addEventListener('click', toggleTheme);

    // Search input typing
    DOM.foodSearch.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderMenu();
    });

    // Category button click
    const categoryBtns = DOM.categoryTrack.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.getAttribute('data-category');
            selectCategory(cat);
        });
    });

    // Advanced tag pills
    DOM.filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const filter = pill.getAttribute('data-filter');
            if (state.activeFilters.has(filter)) {
                state.activeFilters.delete(filter);
                pill.classList.remove('active');
            } else {
                state.activeFilters.add(filter);
                pill.classList.add('active');
            }
            renderMenu();
        });
    });

    // Select dropdown filters
    DOM.priceFilter.addEventListener('change', (e) => {
        state.priceSort = e.target.value;
        renderMenu();
    });

    DOM.ratingFilter.addEventListener('change', (e) => {
        state.ratingSort = e.target.value;
        renderMenu();
    });

    // Drawers & Modals
    DOM.cartToggleBtn.addEventListener('click', () => {
        DOM.cartDrawer.classList.add('active');
        DOM.cartOverlay.classList.add('active');
    });

    DOM.cartCloseBtn.addEventListener('click', () => {
        DOM.cartDrawer.classList.remove('active');
        DOM.cartOverlay.classList.remove('active');
    });

    DOM.cartOverlay.addEventListener('click', () => {
        DOM.cartDrawer.classList.remove('active');
        DOM.cartOverlay.classList.remove('active');
    });

    // Mobile nav
    DOM.mobileMenuBtn.addEventListener('click', () => {
        DOM.mobileNavDrawer.style.transform = 'translateX(0)';
        DOM.mobileNavOverlay.classList.add('active');
    });
    DOM.mobileNavClose.addEventListener('click', () => {
        DOM.mobileNavDrawer.style.transform = 'translateX(-100%)';
        DOM.mobileNavOverlay.classList.remove('active');
    });
    DOM.mobileNavOverlay.addEventListener('click', () => {
        DOM.mobileNavDrawer.style.transform = 'translateX(-100%)';
        DOM.mobileNavOverlay.classList.remove('active');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            DOM.mobileNavDrawer.style.transform = 'translateX(-100%)';
            DOM.mobileNavOverlay.classList.remove('active');
        });
    });

    // Coupon cards copy code
    document.querySelectorAll('.offer-card').forEach(card => {
        card.addEventListener('click', () => {
            const code = card.getAttribute('data-code');
            DOM.promoInput.value = code;
            applyPromoCode();
            showToast(`Promo ${code} applied!`, '🎫');
        });
    });

    DOM.promoApplyBtn.addEventListener('click', applyPromoCode);

    // Checkout Form Triggers
    DOM.checkoutTriggerBtn.addEventListener('click', () => {
        if (state.cart.length === 0) {
            showToast('Your cart is empty', '⚠️');
            return;
        }
        
        // Populate Checkout Summary
        const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        const tax = Math.round(subtotal * 0.05);
        const delivery = subtotal > 499 || state.appliedPromo === 'FREEDEL' ? 0 : 40;
        
        let discount = 0;
        if (state.appliedPromo === 'CRAVE30' && subtotal >= 499) {
            discount = subtotal * 0.30;
        } else if (state.appliedPromo === 'BOGO50') {
            discount = subtotal * 0.10;
        }
        
        const grandTotal = subtotal + tax + delivery - discount;
        
        DOM.checkoutItemsTotal.textContent = `₹${Math.round(subtotal)}`;
        DOM.checkoutGrandTotal.textContent = `₹${Math.round(grandTotal)}`;

        // Open checkout modal, close drawer
        DOM.checkoutModalOverlay.classList.add('active');
        DOM.cartDrawer.classList.remove('active');
        DOM.cartOverlay.classList.remove('active');
    });

    DOM.checkoutCloseBtn.addEventListener('click', () => {
        DOM.checkoutModalOverlay.classList.remove('active');
    });

    // Place Order submission
    DOM.checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide checkout modal
        DOM.checkoutModalOverlay.classList.remove('active');
        
        // Clear state
        state.cart = [];
        state.appliedPromo = null;
        DOM.promoInput.value = '';
        saveCartToStorage();
        updateCartUI();

        // Show order tracker and trigger simulation
        DOM.trackerModalOverlay.classList.add('active');
        simulateOrderDelivery();
    });

    DOM.trackerCloseBtn.addEventListener('click', () => {
        DOM.trackerModalOverlay.classList.remove('active');
    });

    DOM.trackerOkBtn.addEventListener('click', () => {
        DOM.trackerModalOverlay.classList.remove('active');
    });

    DOM.trackerModalOverlay.addEventListener('click', (e) => {
        if (e.target === DOM.trackerModalOverlay) {
            DOM.trackerModalOverlay.classList.remove('active');
        }
    });

    DOM.checkoutModalOverlay.addEventListener('click', (e) => {
        if (e.target === DOM.checkoutModalOverlay) {
            DOM.checkoutModalOverlay.classList.remove('active');
        }
    });

    // Newsletter submit
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input').value;
        showToast(`Subscribed ${email} successfully!`, '✉️');
        e.target.reset();
    });
}
