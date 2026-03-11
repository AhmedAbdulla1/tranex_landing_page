/* ==========================================
   TRANEX Landing Page - Data & Cart Manager
   ========================================== */

// Global data storage
let siteData = null;
let cart = [];

// Load data from JSON
async function loadData() {
    try {
        const response = await fetch('data.json');
        siteData = await response.json();
        return siteData;
    } catch (error) {
        console.error('Error loading data:', error);
        return null;
    }
}

// ==========================================
// CART MANAGEMENT
// ==========================================

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('tranex_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('tranex_cart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems(); // Re-render cart items after save
}

// Add item to cart
function addToCart(productId, model = 'Standard Model') {
    const product = siteData.products.find(p => p.id === productId);
    if (!product) return;

    // Get price for selected model
    const modelPrice = getModelPrice(product, model);

    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === productId && item.model === model);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            model: model,
            price: modelPrice,
            currency: product.currency,
            quantity: 1,
            icon: product.icon
        });
    }
    
    saveCart();
    showNotification('Product added to cart!');
    
    // Meta Pixel - Track AddToCart Event
    if (typeof fbq !== 'undefined') {
        fbq('track', 'AddToCart', {
            content_name: product.name,
            content_category: 'Flywheel Equipment',
            content_ids: [productId],
            content_type: 'product',
            value: modelPrice,
            currency: 'EGP'
        });
    }
}

// Get price for specific model
function getModelPrice(product, model) {
    if (!product.modelPrices) {
        return product.price; // Default price if no model prices defined
    }
    
    const modelData = product.modelPrices.find(m => m.name === model);
    return modelData ? modelData.price : product.price;
}

// Remove item from cart
function removeFromCart(productId, model) {
    cart = cart.filter(item => !(item.id === productId && item.model === model));
    saveCart();
    showNotification('Product removed from cart');
}

// Update item quantity
function updateQuantity(productId, model, quantity) {
    const item = cart.find(item => item.id === productId && item.model === model);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId, model);
        } else {
            item.quantity = quantity;
            saveCart();
        }
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Get cart item count
function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
}

// ==========================================
// UI UPDATES
// ==========================================

// Update cart UI
function updateCartUI() {
    const cartCount = getCartCount();
    const cartBadge = document.getElementById('cartBadge');
    
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'flex' : 'none';
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// ==========================================
// CART MODAL
// ==========================================

// Open cart modal
function openCart() {
    const modal = document.getElementById('cartModal');
    const overlay = document.getElementById('cartOverlay');
    if (modal) {
        renderCartItems();
        modal.classList.add('active');
        if (overlay) overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Meta Pixel - Track InitiateCheckout Event
        if (typeof fbq !== 'undefined' && cart.length > 0) {
            fbq('track', 'InitiateCheckout', {
                content_ids: cart.map(item => item.id),
                contents: cart.map(item => ({
                    id: item.id,
                    quantity: item.quantity
                })),
                num_items: getCartCount(),
                value: getCartTotal(),
                currency: 'EGP'
            });
        }
    }
}

// Close cart modal
function closeCart() {
    const modal = document.getElementById('cartModal');
    const overlay = document.getElementById('cartOverlay');
    if (modal) {
        modal.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Render cart items in modal
function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        if (cartTotal) cartTotal.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-icon">${item.icon}</div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${item.model}</p>
                <span class="cart-item-price">${item.currency}${item.price}</span>
            </div>
            <div class="cart-item-quantity">
                <button onclick="updateQuantity('${item.id}', '${item.model}', ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity('${item.id}', '${item.model}', ${item.quantity + 1})">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}', '${item.model}')">×</button>
        </div>
    `).join('');
    
    if (cartTotal) {
        const total = getCartTotal();
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

// Send order to WhatsApp
function sendToWhatsApp() {
    if (cart.length === 0) {
        showNotification('Your cart is empty');
        return;
    }
    
    // Build WhatsApp message
    let message = 'Hello! I would like to order:\n\n';
    
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.model})\n`;
        message += `   Quantity: ${item.quantity}\n`;
        message += `   Price: ${item.currency}${item.price} × ${item.quantity} = ${item.currency}${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    
    message += `Total: EGP ${getCartTotal().toFixed(2)}`;
    
    const whatsappNumber = siteData.company.contact.whatsapp;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Meta Pixel - Track Purchase Event (Lead/Contact)
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact', {
            content_ids: cart.map(item => item.id),
            contents: cart.map(item => ({
                id: item.id,
                quantity: item.quantity,
                item_price: item.price
            })),
            num_items: getCartCount(),
            value: getCartTotal(),
            currency: 'EGP'
        });
        
        // Also track as Lead
        fbq('track', 'Lead', {
            content_name: 'WhatsApp Order',
            value: getCartTotal(),
            currency: 'EGP'
        });
    }
    
    window.open(whatsappUrl, '_blank');
    
    // Optionally clear cart after sending
    // clearCart();
    // closeCart();
}

// ==========================================
// INITIALIZE
// ==========================================

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', async function() {
    // Load data
    await loadData();
    
    // Load cart
    loadCart();
    
    // Render content from JSON
    if (siteData) {
        renderProducts();
        renderExercises();
        renderGallery();
        renderAbout();
        renderFooter();
    }
});
