/* ==========================================
   TRANEX Landing Page - Content Renderer
   ========================================== */

// Render products from JSON
function renderProducts() {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid || !siteData) return;
    
    productsGrid.innerHTML = siteData.products.map(product => {
        // Get default price (Standard Model price)
        const defaultPrice = product.modelPrices ? product.modelPrices[0].price : product.price;
        
        return `
        <div class="product-card fade-in" data-product-id="${product.id}">
            <div class="product-badge ${product.badge.type}">${product.badge.text}</div>
            <div class="product-image">
                <div class="placeholder-icon">${product.icon}</div>
                <div class="coming-soon">Coming Soon</div>
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-features">
                    ${product.features.map(feature => `
                        <div class="feature">✓ ${feature}</div>
                    `).join('')}
                </div>
                <div class="product-price">
                    <span class="price-amount" id="price-${product.id}">${product.currency} ${defaultPrice}</span>
                </div>
                <div class="product-actions">
                    <select class="model-select" id="model-${product.id}" onchange="updateProductPrice('${product.id}')">
                        ${product.models.map((model, index) => {
                            const modelPrice = product.modelPrices ? 
                                product.modelPrices.find(m => m.name === model) : null;
                            const price = modelPrice ? modelPrice.price : product.price;
                            return `<option value="${model}" data-price="${price}">${model}</option>`;
                        }).join('')}
                    </select>
                    <button class="add-to-cart-btn" onclick="handleAddToCart('${product.id}')">
                        🛒 Add to Cart
                    </button>
                    <a href="https://wa.me/${siteData.company.contact.whatsapp}?text=Hello, I want to inquire about ${product.name}" 
                       class="whatsapp-btn-small" target="_blank">
                        📱 WhatsApp
                    </a>
                </div>
            </div>
        </div>
        `;
    }).join('');
    
    // Re-observe for animations
    observeFadeElements();
}

// Update product price display when model changes
function updateProductPrice(productId) {
    const modelSelect = document.getElementById(`model-${productId}`);
    const priceElement = document.getElementById(`price-${productId}`);
    
    if (!modelSelect || !priceElement) return;
    
    const selectedOption = modelSelect.options[modelSelect.selectedIndex];
    const price = selectedOption.getAttribute('data-price');
    
    // Find product to get currency
    const product = siteData.products.find(p => p.id === productId);
    if (product) {
        priceElement.textContent = `${product.currency} ${price}`;
    }
}

// Handle add to cart button click
function handleAddToCart(productId) {
    const modelSelect = document.getElementById(`model-${productId}`);
    const selectedModel = modelSelect ? modelSelect.value : 'Standard Model';
    addToCart(productId, selectedModel);
}

// Render exercises from JSON
function renderExercises() {
    const exercisesGrid = document.querySelector('.exercises-grid');
    if (!exercisesGrid || !siteData) return;
    
    exercisesGrid.innerHTML = siteData.exercises.map(exercise => {
        // Check if it's a placeholder video URL
        const isPlaceholder = exercise.videoUrl.includes('VIDEO_ID_');
        
        return `
        <div class="exercise-card fade-in">
            <div class="exercise-video">
                ${!isPlaceholder ? `
                    <iframe 
                        width="100%" 
                        height="100%" 
                        src="${exercise.videoUrl}?rel=0&modestbranding=1" 
                        title="${exercise.title}"
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowfullscreen>
                    </iframe>
                ` : `
                    <div class="video-placeholder">
                        <div class="play-button">▶</div>
                        <p>Tutorial Video</p>
                    </div>
                `}
            </div>
            <div class="exercise-info">
                <h3 class="exercise-title">${exercise.title}</h3>
                <p class="exercise-description">${exercise.description}</p>
                <div class="exercise-tags">
                    ${exercise.tags.map(tag => `
                        <span class="tag">${tag}</span>
                    `).join('')}
                </div>
            </div>
        </div>
        `;
    }).join('');
    
    observeFadeElements();
}

// Render gallery from JSON
function renderGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid || !siteData) return;
    
    galleryGrid.innerHTML = siteData.gallery.map((item, index) => `
        <div class="gallery-item fade-in" data-index="${index + 1}">
            <div class="gallery-placeholder">
                <span class="gallery-icon">${item.icon}</span>
                <p>${item.title}</p>
            </div>
        </div>
    `).join('');
    
    observeFadeElements();
}

// Render about section from JSON
function renderAbout() {
    const aboutSection = document.querySelector('#about .about-content');
    if (!aboutSection || !siteData) return;
    
    const about = siteData.company.about;
    
    aboutSection.innerHTML = `
        <div class="about-text">
            ${about.paragraphs.map(p => `<p>${p}</p>`).join('')}
            <div class="about-stats">
                ${about.stats.map(stat => `
                    <div class="stat-item">
                        <div class="stat-number">${stat.number}</div>
                        <div class="stat-label">${stat.label}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Render footer from JSON
function renderFooter() {
    if (!siteData) return;
    
    const footerDescription = document.querySelector('.footer-description');
    if (footerDescription) {
        footerDescription.textContent = siteData.company.description;
    }
    
    const footerContact = document.querySelector('.footer-contact');
    if (footerContact) {
        footerContact.innerHTML = `
            <li>📱 WhatsApp: ${siteData.company.contact.whatsapp}</li>
            <li>📧 Email: ${siteData.company.contact.email}</li>
            <li>📍 Location: ${siteData.company.contact.location}</li>
        `;
    }
    
    const socialLinks = document.querySelectorAll('.social-link');
    if (socialLinks.length > 0) {
        socialLinks[0].href = siteData.company.social.facebook;
        socialLinks[1].href = siteData.company.social.instagram;
        socialLinks[2].href = siteData.company.social.youtube;
        socialLinks[3].href = siteData.company.social.twitter || '#';
    }
}

// Re-observe fade elements after rendering
function observeFadeElements() {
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
    
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
}
