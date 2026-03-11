/* ==========================================
   TRANEX Landing Page - Main JavaScript
   ========================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // SMOOTH SCROLLING FOR NAVIGATION LINKS
    // ==========================================
    
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }
    
    // ==========================================
    // SCROLL ANIMATIONS
    // ==========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
    
    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ==========================================
    // NAVBAR BACKGROUND ON SCROLL
    // ==========================================
    
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(255, 140, 0, 0.2)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // ==========================================
    // GALLERY LIGHTBOX (SIMPLE PLACEHOLDER)
    // ==========================================
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            // Placeholder alert - replace with actual lightbox when images are added
            alert('سيتم عرض الصورة رقم ' + index + ' في معرض الصور الكامل قريباً!');
        });
    });
    
    // ==========================================
    // VIDEO PLACEHOLDER INTERACTION
    // ==========================================
    
    const playButtons = document.querySelectorAll('.play-button');
    
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Placeholder alert - replace with actual video player when videos are added
            alert('سيتم تشغيل الفيديو التوضيحي قريباً!');
        });
    });
    
    // ==========================================
    // PRODUCT CARD ANIMATION ON SCROLL
    // ==========================================
    
    const productCards = document.querySelectorAll('.product-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        cardObserver.observe(card);
    });
    
    // ==========================================
    // WHATSAPP BUTTON TRACKING (OPTIONAL)
    // ==========================================
    
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const productName = this.closest('.product-card').querySelector('.product-name').textContent;
            console.log('WhatsApp button clicked for: ' + productName);
            // Add analytics tracking here if needed
        });
    });
    
    // ==========================================
    // DYNAMIC YEAR IN FOOTER
    // ==========================================
    
    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) {
        const currentYear = new Date().getFullYear();
        footerBottom.innerHTML = `&copy; ${currentYear} TRANEX Sports. جميع الحقوق محفوظة.`;
    }
    
    // ==========================================
    // PREVENT DIAGONAL LINE OVERFLOW
    // ==========================================
    
    const diagonalLine = document.querySelector('.diagonal-line');
    if (diagonalLine) {
        // Ensure diagonal line stays within viewport
        const adjustDiagonalLine = () => {
            const windowWidth = window.innerWidth;
            diagonalLine.style.width = (windowWidth * 2) + 'px';
        };
        
        adjustDiagonalLine();
        window.addEventListener('resize', adjustDiagonalLine);
    }
    
    // ==========================================
    // PERFORMANCE: LAZY LOADING IMAGES (WHEN ADDED)
    // ==========================================
    
    // This will be useful when you add actual images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        // Observe all images with data-src attribute
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // ==========================================
    // ACCESSIBILITY: KEYBOARD NAVIGATION
    // ==========================================
    
    // Allow Enter key to trigger clicks on interactive elements
    const interactiveElements = document.querySelectorAll('.gallery-item, .play-button');
    
    interactiveElements.forEach(element => {
        element.setAttribute('tabindex', '0');
        
        element.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // ==========================================
    // CONSOLE MESSAGE
    // ==========================================
    
    console.log('%c🚀 TRANEX Sports Website', 'font-size: 20px; color: #FF8C00; font-weight: bold;');
    console.log('%cProfessional Flywheel Training Equipment', 'font-size: 12px; color: #F5F5F5;');
    
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll to element (can be called from anywhere)
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = element.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
