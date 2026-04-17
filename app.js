// ====================================
// TRADELINKS - PREMIUM CUSTOMER WEBSITE
// Complete JavaScript Functionality
// ==================================== 

// ====================================
// PRODUCT DATABASE
// ====================================

const productsData = [
    // SPICES
    { id: 1, name: 'Ajwain Seed Premium', category: 'Spices', brand: 'WB', packSize: '20x200GM', cost: 120, stock: 450, icon: '🌿', image: 'images/ajwain.jpg' },
    { id: 2, name: 'Black Cumin Seed', category: 'Spices', brand: 'WB', packSize: '15x250GM', cost: 185, stock: 320, icon: '🌿', image: 'images/black-cumin.jpg' },
    { id: 3, name: 'Coriander Powder', category: 'Spices', brand: 'Premium Select', packSize: '10x500GM', cost: 245, stock: 200, icon: '🌿', image: 'images/coriander.jpg' },
    { id: 4, name: 'Turmeric Root', category: 'Spices', brand: 'WB', packSize: '25x100GM', cost: 95, stock: 580, icon: '🌿', image: 'images/turmeric.jpg' },
    { id: 5, name: 'Cumin Seeds', category: 'Spices', brand: 'Standard', packSize: '20x150GM', cost: 105, stock: 400, icon: '🌿', image: 'images/cumin.jpg' },
    { id: 6, name: 'Fennel Seeds Premium', category: 'Spices', brand: 'Premium Select', packSize: '15x200GM', cost: 165, stock: 280, icon: '🌿', image: 'images/fennel.jpg' },
    
    // DRY GOODS
    { id: 7, name: 'White Rice Premium', category: 'Dry Goods', brand: 'Standard', packSize: '5x5KG', cost: 320, stock: 1200, icon: '🌾', image: 'images/white-rice.jpg' },
    { id: 8, name: 'Basmati Rice Deluxe', category: 'Dry Goods', brand: 'Premium Select', packSize: '4x5KG', cost: 450, stock: 850, icon: '🌾', image: 'images/basmati-rice.jpg' },
    { id: 9, name: 'Whole Wheat Flour', category: 'Dry Goods', brand: 'WB', packSize: '10x2KG', cost: 180, stock: 600, icon: '🌾', image: 'images/wheat-flour.jpg' },
    { id: 10, name: 'Chick Peas Kabuli', category: 'Dry Goods', brand: 'Standard', packSize: '20x1KG', cost: 220, stock: 400, icon: '🌾', image: 'images/chickpeas.jpg' },
    { id: 11, name: 'Yellow Lentils Moong', category: 'Dry Goods', brand: 'WB', packSize: '25x500GM', cost: 145, stock: 750, icon: '🌾', image: 'images/yellow-lentils.jpg' },
    { id: 12, name: 'Split Red Lentils', category: 'Dry Goods', brand: 'Premium Select', packSize: '20x800GM', cost: 175, stock: 500, icon: '🌾', image: 'images/red-lentils.jpg' },
    
    // BEVERAGES
    { id: 13, name: 'Black Tea Premium', category: 'Beverages', brand: 'Premium Select', packSize: '50x25GM', cost: 380, stock: 150, icon: '☕', image: 'images/black-tea.jpg' },
    { id: 14, name: 'Green Tea Organic', category: 'Beverages', brand: 'WB', packSize: '40x30GM', cost: 420, stock: 180, icon: '☕', image: 'images/green-tea.jpg' },
    { id: 15, name: 'Masala Chai Mix', category: 'Beverages', brand: 'Standard', packSize: '30x50GM', cost: 280, stock: 320, icon: '☕', image: 'images/masala-chai.jpg' },
    { id: 16, name: 'Herbal Tea Blend', category: 'Beverages', brand: 'Premium Select', packSize: '25x35GM', cost: 350, stock: 200, icon: '☕', image: 'images/herbal-tea.jpg' },
    
    // CONDIMENTS
    { id: 17, name: 'Chili Powder Red', category: 'Condiments', brand: 'WB', packSize: '15x500GM', cost: 165, stock: 500, icon: '🌶️', image: 'images/chili-powder.jpg' },
    { id: 18, name: 'Garam Masala Premium', category: 'Condiments', brand: 'Premium Select', packSize: '12x250GM', cost: 210, stock: 280, icon: '🌶️', image: 'images/garam-masala.jpg' },
    { id: 19, name: 'Black Pepper Powder', category: 'Condiments', brand: 'Standard', packSize: '18x100GM', cost: 140, stock: 350, icon: '🌶️', image: 'images/black-pepper.jpg' },
    { id: 20, name: 'Mixed Spice Powder', category: 'Condiments', brand: 'WB', packSize: '20x200GM', cost: 125, stock: 420, icon: '🌶️', image: 'images/mixed-spice.jpg' },
];

// ====================================
// STATE MANAGEMENT
// ====================================

let cart = [];
let wishlist = [];
let filteredProducts = [...productsData];

// ====================================
// INITIALIZATION
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    displayProducts(productsData);
    setupEventListeners();
    loadCartFromStorage();
    loadWishlistFromStorage();
});

function setupEventListeners() {
    // Search functionality
    document.getElementById('headerSearch').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchProducts(this.value);
        }
    });

    document.getElementById('productSearch').addEventListener('keyup', function() {
        filterProducts();
    });
}

// ====================================
// NAVIGATION & MENU
// ====================================

function toggleMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
    document.getElementById('overlay').classList.add('active');
}

function closeAllSidebars() {
    document.getElementById('mobileMenu').classList.remove('active');
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('wishlistSidebar').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    closeAllSidebars();
}

function scrollToAbout() {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
}

function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    filterProducts();
    scrollToProducts();
}

// ====================================
// PRODUCT DISPLAY & FILTERING
// ====================================

function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');

    if (products.length === 0) {
        productsGrid.innerHTML = '';
        noProducts.style.display = 'flex';
        return;
    }

    noProducts.style.display = 'none';
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.image 
                    ? `<img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                       <span class="product-icon-fallback" style="display:none;">${product.icon}</span>`
                    : `<span class="product-icon-fallback">${product.icon}</span>`
                }
                ${product.stock < 50 ? '<div class="product-badge">Limited Stock</div>' : 
                  product.stock < 100 ? '<div class="product-badge">Low Stock</div>' : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-brand">Brand: ${product.brand}</div>
                <div class="product-details">
                    <strong>Pack:</strong> ${product.packSize}<br>
                    <strong>Stock:</strong> ${product.stock} units
                </div>
                <div class="product-price">${'$'}${product.cost}</div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="wishlist-btn ${wishlist.some(w => w.id === product.id) ? 'active' : ''}" 
                            onclick="toggleWishlistItem(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    const category = document.getElementById('categoryFilter').value;
    const brand = document.getElementById('brandFilter').value;
    const priceRange = document.getElementById('priceFilter').value;
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();

    filteredProducts = productsData.filter(product => {
        const matchCategory = !category || product.category === category;
        const matchBrand = !brand || product.brand === brand;
        const matchSearch = !searchTerm || 
                          product.name.toLowerCase().includes(searchTerm) ||
                          product.category.toLowerCase().includes(searchTerm) ||
                          product.brand.toLowerCase().includes(searchTerm);
        
        let matchPrice = true;
        if (priceRange) {
            if (priceRange === '0-100') matchPrice = product.cost >= 0 && product.cost <= 100;
            else if (priceRange === '100-250') matchPrice = product.cost >= 100 && product.cost <= 250;
            else if (priceRange === '250-500') matchPrice = product.cost >= 250 && product.cost <= 500;
            else if (priceRange === '500+') matchPrice = product.cost >= 500;
        }

        return matchCategory && matchBrand && matchSearch && matchPrice;
    });

    displayProducts(filteredProducts);
}

function searchProducts(term) {
    document.getElementById('productSearch').value = term;
    filterProducts();
    scrollToProducts();
}

// ====================================
// SHOPPING CART FUNCTIONS
// ====================================

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            showToast('Maximum stock reached for this product');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            packSize: product.packSize,
            cost: product.cost,
            quantity: 1,
            icon: product.icon
        });
    }

    saveCartToStorage();
    updateCartCount();
    showToast(`✓ ${product.name} added to cart`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
    showToast('Product removed from cart');
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    const product = productsData.find(p => p.id === productId);
    
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    if (newQuantity > product.stock) {
        showToast(`Only ${product.stock} units available`);
        return;
    }

    item.quantity = newQuantity;
    saveCartToStorage();
    updateCartCount();
    updateCartDisplay();
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        totalPrice.textContent = '$0';
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(item => {
        const itemTotal = item.cost * item.quantity;
        total += itemTotal;

        return `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.cost}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" onchange="updateCartQuantity(${item.id}, this.value)" style="width: 40px; text-align: center; border: 1px solid #ecf0f1; border-radius: 4px;">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    totalPrice.textContent = '$' + total.toLocaleString('en-US');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = totalItems;
}

function saveCartToStorage() {
    localStorage.setItem('tradelinks_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('tradelinks_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCartToStorage();
        updateCartCount();
        updateCartDisplay();
        showToast('Cart cleared');
    }
}

// ====================================
// WISHLIST FUNCTIONS
// ====================================

function toggleWishlist() {
    const wishlistSidebar = document.getElementById('wishlistSidebar');
    wishlistSidebar.classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
    updateWishlistDisplay();
}

function toggleWishlistItem(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingItem = wishlist.find(item => item.id === productId);

    if (existingItem) {
        wishlist = wishlist.filter(item => item.id !== productId);
        showToast('Removed from wishlist');
    } else {
        wishlist.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            cost: product.cost,
            icon: product.icon
        });
        showToast('✓ Added to wishlist');
    }

    saveWishlistToStorage();
    updateWishlistCount();
    displayProducts(filteredProducts);
}

function updateWishlistDisplay() {
    const wishlistItems = document.getElementById('wishlistItems');

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="empty-wishlist">
                <i class="far fa-heart"></i>
                <p>Your wishlist is empty</p>
            </div>
        `;
        return;
    }

    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.icon}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.cost}</div>
                <button class="btn-primary btn-small" style="width: 100%; margin-top: 10px;" onclick="addToCart(${item.id})">Add to Cart</button>
                <button class="remove-btn" onclick="toggleWishlistItem(${item.id})" style="margin-top: 10px; width: 100%; text-align: center;">Remove</button>
            </div>
        </div>
    `).join('');
}

function updateWishlistCount() {
    document.querySelector('.wishlist-count').textContent = wishlist.length;
}

function saveWishlistToStorage() {
    localStorage.setItem('tradelinks_wishlist', JSON.stringify(wishlist));
}

function loadWishlistFromStorage() {
    const savedWishlist = localStorage.getItem('tradelinks_wishlist');
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
        updateWishlistCount();
    }
}

// ====================================
// CHECKOUT & ORDER
// ====================================

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }

    document.getElementById('checkoutModal').classList.add('active');
    updateOrderSummary();
    document.getElementById('overlay').classList.add('active');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

function updateOrderSummary() {
    const orderItems = document.getElementById('orderItems');
    let subtotal = 0;

    orderItems.innerHTML = cart.map(item => {
        const itemTotal = item.cost * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="summary-line">
                <span>${item.name} x${item.quantity}</span>
                <span>$${itemTotal.toLocaleString('en-US')}</span>
            </div>
        `;
    }).join('');

    const shipping = subtotal >= 500 ? 0 : 50;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = '$' + subtotal.toLocaleString('en-US');
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : '$' + shipping;
    document.getElementById('orderTotal').textContent = '$' + total.toLocaleString('en-US');
}

function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }

    const form = event.target;
    const fullName = form.querySelector('input[placeholder="Full Name"]').value;
    const phone = form.querySelector('input[placeholder="Phone Number"]').value;
    const address = form.querySelector('input[placeholder="Street Address"]').value;
    const city = form.querySelector('input[placeholder="City"]').value;
    const state = form.querySelector('input[placeholder="State"]').value;
    const postalCode = form.querySelector('input[placeholder="Postal Code"]').value;
    const paymentMethod = form.querySelector('input[name="payment"]:checked').value;

    const orderId = 'TL-' + Date.now();
    const subtotal = cart.reduce((sum, item) => sum + (item.cost * item.quantity), 0);
    const shipping = subtotal >= 500 ? 0 : 50;
    const total = subtotal + shipping;

    const orderDetails = {
        orderId: orderId,
        date: new Date().toLocaleDateString(),
        name: fullName,
        phone: phone,
        address: `${address}, ${city}, ${state} ${postalCode}`,
        items: cart,
        paymentMethod: paymentMethod,
        subtotal: subtotal,
        shipping: shipping,
        total: total
    };

    console.log('Order Submitted:', orderDetails);

    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('tradelinks_orders') || '[]');
    orders.push(orderDetails);
    localStorage.setItem('tradelinks_orders', JSON.stringify(orders));

    // Show success message
    showOrderConfirmation(orderDetails);
    
    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
    closeCheckout();
    closeAllSidebars();
}

function showOrderConfirmation(order) {
    const message = `
Order #${order.orderId} Confirmed!

Customer: ${order.name}
Phone: ${order.phone}
Address: ${order.address}

Items: ${order.items.length} product(s)
Subtotal: $${order.subtotal.toLocaleString('en-US')}
Shipping: ${order.shipping === 0 ? 'Free' : '$' + order.shipping}
Total: $${order.total.toLocaleString('en-US')}

Payment Method: ${order.paymentMethod.toUpperCase()}

Thank you for your order! We'll contact you soon with delivery details.
    `;

    alert(message);
    showToast('✓ Order placed successfully!');
}

// ====================================
// CONTACT & FORMS
// ====================================

function handleContactForm(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('input[placeholder="Your Name"]').value;
    const email = form.querySelector('input[placeholder="Your Email"]').value;
    const phone = form.querySelector('input[placeholder="Your Phone"]').value;
    const message = form.querySelector('textarea').value;

    console.log('Contact Form:', { name, email, phone, message });

    showToast(`✓ Thank you ${name}! We'll contact you soon.`);
    form.reset();
}

function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    console.log('Newsletter Signup:', email);
    showToast('✓ Successfully subscribed to newsletter!');
    event.target.reset();
}

// ====================================
// MODALS
// ====================================

function closeModal() {
    document.getElementById('quickViewModal').classList.remove('active');
    document.getElementById('overlay').classList.remove('active');
}

// ====================================
// NOTIFICATIONS
// ====================================

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ====================================
// UTILITY FUNCTIONS
// ====================================

function formatPrice(price) {
    return '$' + price.toLocaleString('en-US');
}

// Close sidebars when clicking on links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a, .mobile-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', closeAllSidebars);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ====================================
// END OF SCRIPT
// ====================================
