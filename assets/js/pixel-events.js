/* ==========================================
   TRANEX Landing Page - Meta Pixel Events Helper
   ========================================== */

// Track product view
function trackProductView(product) {
    if (typeof fbq !== 'undefined') {
        fbq('track', 'ViewContent', {
            content_name: product.name,
            content_category: 'Flywheel Equipment',
            content_ids: [product.id],
            content_type: 'product',
            value: product.price,
            currency: 'EGP'
        });
    }
}

// Track when user scrolls to products section
function setupProductViewTracking() {
    const productsSection = document.getElementById('products');
    if (!productsSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && siteData) {
                // Track that user viewed products section
                if (typeof fbq !== 'undefined') {
                    fbq('trackCustom', 'ViewedProducts', {
                        num_products: siteData.products.length
                    });
                }
                // Unobserve after first view
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });
    
    observer.observe(productsSection);
}

// Initialize tracking after data loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        if (siteData) {
            setupProductViewTracking();
        }
    }, 1000);
});
