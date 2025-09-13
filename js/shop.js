// Shop functionality
class ShopManager {
    constructor() {
        this.products = [];
        this.cart = [];
        this.favorites = [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        
        this.init();
    }

    init() {
        this.loadProducts();
        this.setupEventListeners();
        this.loadCart();
        this.loadFavorites();
    }

    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Search functionality
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.setSearchQuery(e.target.value);
            });
        }

        // Sort functionality
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.sortProducts(e.target.value);
            });
        }

        // Cart functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-add-cart')) {
                const productId = parseInt(e.target.dataset.productId);
                this.addToCart(productId);
            }
            
            if (e.target.classList.contains('btn-favorite')) {
                const productId = parseInt(e.target.dataset.productId);
                this.toggleFavorite(productId);
            }
        });
    }

    loadProducts() {
        // Mock product data - in a real app, this would come from an API
        this.products = [
            {
                id: 1,
                name: 'Starter Algonova Kit',
                description: 'Everything you need to get started with algae farming. Perfect for beginners.',
                longDescription: 'This comprehensive starter kit includes a micro-photobioreactor, high-yield algae culture, nutrient solution, water testing kit, and detailed instruction manual. Ideal for home use and small-scale farming.',
                price: 4500,
                originalPrice: 5000,
                image: '🌱',
                category: 'kits',
                subcategory: 'starter',
                farmSize: 'small',
                badge: 'Sale',
                rating: 4.8,
                reviews: 156,
                inStock: true,
                features: [
                    'Micro-photobioreactor (5L capacity)',
                    'High-yield algae culture',
                    'Liquid nutrient solution (500ml)',
                    'Water quality test kit',
                    'Detailed instruction manual',
                    '1-year warranty'
                ],
                specifications: {
                    capacity: '5L',
                    dimensions: '30x20x15 cm',
                    weight: '2.5 kg',
                    power: '12V DC',
                    warranty: '1 year'
                }
            },
            {
                id: 2,
                name: 'Advanced Algonova Kit',
                description: 'For medium-scale operations with automated sensors and smart controls.',
                longDescription: 'The Advanced Kit features automated pH and temperature monitoring, smart controller, larger bioreactor, and advanced filtration system. Perfect for serious hobbyists and small commercial operations.',
                price: 12000,
                originalPrice: 15000,
                image: '🔬',
                category: 'kits',
                subcategory: 'advanced',
                farmSize: 'medium',
                badge: 'Popular',
                rating: 4.9,
                reviews: 89,
                inStock: true,
                features: [
                    'Automated pH monitoring',
                    'Temperature control system',
                    'Smart controller with app',
                    'Larger bioreactor (15L)',
                    'Advanced filtration',
                    '2-year warranty'
                ],
                specifications: {
                    capacity: '15L',
                    dimensions: '50x30x25 cm',
                    weight: '8 kg',
                    power: '24V DC',
                    warranty: '2 years'
                }
            },
            {
                id: 3,
                name: 'Commercial-Scale System',
                description: 'Fully automated system for large-scale, high-yield algae farms.',
                longDescription: 'Our top-tier Commercial System offers complete automation with multiple bioreactors, integrated harvester, AI-driven management dashboard, and climate control. Designed for maximum efficiency and yield.',
                price: 50000,
                image: '🏭',
                category: 'systems',
                subcategory: 'commercial',
                farmSize: 'large',
                rating: 5.0,
                reviews: 23,
                inStock: true,
                features: [
                    'Multiple bioreactors (100L total)',
                    'Automated harvesting system',
                    'AI management dashboard',
                    'Climate control system',
                    'Industrial filtration',
                    '5-year warranty'
                ],
                specifications: {
                    capacity: '100L',
                    dimensions: '200x100x80 cm',
                    weight: '150 kg',
                    power: '220V AC',
                    warranty: '5 years'
                }
            },
            {
                id: 4,
                name: 'Liquid Algae Nutrients',
                description: 'Premium nutrient solution that boosts algae growth and biomass production.',
                longDescription: 'Our specially formulated nutrient blend contains all essential micronutrients for vigorous algae growth. One bottle can last for several harvest cycles and is suitable for all algae species.',
                price: 800,
                image: '💧',
                category: 'supplies',
                subcategory: 'nutrients',
                farmSize: 'any',
                rating: 4.7,
                reviews: 234,
                inStock: true,
                features: [
                    'Essential micronutrients',
                    'Suitable for all algae species',
                    'Long-lasting formula',
                    'Easy to use',
                    'No harmful chemicals',
                    'Made in India'
                ],
                specifications: {
                    volume: '1L',
                    shelfLife: '2 years',
                    pH: '6.5-7.0',
                    application: 'Weekly',
                    coverage: '50L water'
                }
            },
            {
                id: 5,
                name: 'Water Quality Test Kit',
                description: 'Comprehensive testing kit to ensure optimal conditions for your algae.',
                longDescription: 'This easy-to-use test kit provides accurate readings for pH, salinity, dissolved oxygen, and nutrient levels. Essential for maintaining perfect growing conditions and troubleshooting problems.',
                price: 1500,
                originalPrice: 1800,
                image: '🧪',
                category: 'supplies',
                subcategory: 'testing',
                farmSize: 'any',
                badge: 'Sale',
                rating: 4.6,
                reviews: 178,
                inStock: true,
                features: [
                    'pH testing strips',
                    'Salinity meter',
                    'Dissolved oxygen test',
                    'Nutrient level indicators',
                    'Color-coded results',
                    'Instruction manual'
                ],
                specifications: {
                    tests: '100+',
                    accuracy: '±0.1 pH',
                    range: 'pH 4-10',
                    shelfLife: '1 year',
                    madeIn: 'India'
                }
            },
            {
                id: 6,
                name: 'Automated Harvester',
                description: 'Efficiently collect your algae with minimal effort using this automated system.',
                longDescription: 'The Automated Harvester separates algae biomass from water using gentle filtration, reducing manual labor and improving yield efficiency. Perfect for medium to large-scale operations.',
                price: 25000,
                image: '⚙️',
                category: 'equipment',
                subcategory: 'harvesting',
                farmSize: 'medium',
                rating: 4.8,
                reviews: 67,
                inStock: true,
                features: [
                    'Gentle filtration system',
                    'Adjustable mesh sizes',
                    'Automatic water recycling',
                    'Easy cleaning',
                    'Stainless steel construction',
                    '3-year warranty'
                ],
                specifications: {
                    capacity: '50L/hour',
                    dimensions: '80x40x30 cm',
                    weight: '25 kg',
                    power: '110V AC',
                    warranty: '3 years'
                }
            },
            {
                id: 7,
                name: 'LED Grow Lights',
                description: 'Energy-efficient LED lights optimized for algae photosynthesis.',
                longDescription: 'These specialized LED grow lights provide the perfect spectrum for algae growth, with adjustable intensity and timer functions. Energy-efficient and long-lasting.',
                price: 3500,
                image: '💡',
                category: 'equipment',
                subcategory: 'lighting',
                farmSize: 'small',
                rating: 4.5,
                reviews: 145,
                inStock: true,
                features: [
                    'Full spectrum LED',
                    'Adjustable intensity',
                    'Timer function',
                    'Energy efficient',
                    'Waterproof design',
                    '2-year warranty'
                ],
                specifications: {
                    power: '50W',
                    spectrum: '400-700nm',
                    coverage: '2x2 feet',
                    lifespan: '50,000 hours',
                    warranty: '2 years'
                }
            },
            {
                id: 8,
                name: 'Storage Containers Set',
                description: 'Food-grade containers for storing harvested algae safely.',
                longDescription: 'Set of 5 food-grade plastic containers with airtight lids, perfect for storing fresh or dried algae. BPA-free and dishwasher safe.',
                price: 1200,
                image: '📦',
                category: 'supplies',
                subcategory: 'storage',
                farmSize: 'any',
                rating: 4.4,
                reviews: 98,
                inStock: true,
                features: [
                    'Food-grade plastic',
                    'Airtight lids',
                    'BPA-free',
                    'Dishwasher safe',
                    'Stackable design',
                    'Various sizes'
                ],
                specifications: {
                    capacity: '1L, 2L, 5L',
                    material: 'Food-grade plastic',
                    lids: 'Airtight',
                    dishwasher: 'Safe',
                    bpa: 'Free'
                }
            }
        ];

        this.renderProducts();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        
        this.renderProducts();
    }

    setSearchQuery(query) {
        this.searchQuery = query.toLowerCase();
        this.renderProducts();
    }

    sortProducts(sortBy) {
        switch (sortBy) {
            case 'price-low':
                this.products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.products.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                this.products.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                this.products.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                this.products.sort((a, b) => a.id - b.id);
        }
        
        this.renderProducts();
    }

    renderProducts() {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        // Filter products
        let filteredProducts = this.products;
        
        // Apply category filter
        if (this.currentFilter !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === this.currentFilter);
        }
        
        // Apply search filter
        if (this.searchQuery) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(this.searchQuery) ||
                product.description.toLowerCase().includes(this.searchQuery) ||
                product.features.some(feature => feature.toLowerCase().includes(this.searchQuery))
            );
        }

        // Render products
        grid.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            grid.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            `;
            return;
        }

        filteredProducts.forEach(product => {
            const card = this.createProductCard(product);
            grid.appendChild(card);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        const isFavorite = this.favorites.includes(product.id);
        const favoriteIcon = isFavorite ? 'fas fa-heart' : 'far fa-heart';
        const favoriteStyle = isFavorite ? 'background: var(--accent-red); color: var(--white);' : '';
        
        card.innerHTML = `
            <div class="product-image">
                <div class="product-emoji">${product.image}</div>
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                ${!product.inStock ? '<div class="product-badge out-of-stock">Out of Stock</div>' : ''}
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-rating">
                    <div class="stars">
                        ${this.generateStars(product.rating)}
                    </div>
                    <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
                </div>
                
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                
                <div class="product-actions">
                    <button class="btn-add-cart" 
                            data-product-id="${product.id}" 
                            ${!product.inStock ? 'disabled' : ''}>
                        ${!product.inStock ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <button class="btn-favorite" 
                            data-product-id="${product.id}"
                            style="${favoriteStyle}">
                        <i class="${favoriteIcon}"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Add click handler for product details
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.btn-add-cart') && !e.target.closest('.btn-favorite')) {
                this.showProductDetails(product);
            }
        });
        
        return card;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let stars = '';
        
        // Full stars
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        // Half star
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        // Empty stars
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    showProductDetails(product) {
        // Create modal for product details
        const modal = document.createElement('div');
        modal.className = 'product-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.closest('.product-modal').remove()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="this.closest('.product-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="product-detail-header">
                    <div class="product-detail-image">
                        <div class="product-emoji-large">${product.image}</div>
                    </div>
                    <div class="product-detail-info">
                        <h2>${product.name}</h2>
                        <p class="product-detail-description">${product.longDescription}</p>
                        
                        <div class="product-detail-rating">
                            <div class="stars">
                                ${this.generateStars(product.rating)}
                            </div>
                            <span>${product.rating} (${product.reviews} reviews)</span>
                        </div>
                        
                        <div class="product-detail-price">
                            <span class="price-current">₹${product.price.toLocaleString()}</span>
                            ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                        </div>
                    </div>
                </div>
                
                <div class="product-detail-content">
                    <div class="product-features">
                        <h3>Key Features</h3>
                        <ul>
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="product-specifications">
                        <h3>Specifications</h3>
                        <table>
                            ${Object.entries(product.specifications).map(([key, value]) => 
                                `<tr><td>${key.charAt(0).toUpperCase() + key.slice(1)}</td><td>${value}</td></tr>`
                            ).join('')}
                        </table>
                    </div>
                </div>
                
                <div class="product-detail-actions">
                    <button class="btn-add-cart-large" 
                            data-product-id="${product.id}" 
                            ${!product.inStock ? 'disabled' : ''}>
                        ${!product.inStock ? 'Out of Stock' : 'Add to Cart - ₹' + product.price.toLocaleString()}
                    </button>
                    <button class="btn-favorite-large" 
                            data-product-id="${product.id}"
                            style="${this.favorites.includes(product.id) ? 'background: var(--accent-red); color: var(--white);' : ''}">
                        <i class="${this.favorites.includes(product.id) ? 'fas' : 'far'} fa-heart"></i>
                        ${this.favorites.includes(product.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners for modal buttons
        modal.querySelector('.btn-add-cart-large').addEventListener('click', (e) => {
            e.stopPropagation();
            this.addToCart(product.id);
        });
        
        modal.querySelector('.btn-favorite-large').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleFavorite(product.id);
            modal.remove();
        });
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product || !product.inStock) return;
        
        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.showNotification(`${product.name} added to cart!`, 'success');
        this.updateCartUI();
    }

    toggleFavorite(productId) {
        const index = this.favorites.indexOf(productId);
        
        if (index > -1) {
            this.favorites.splice(index, 1);
            this.showNotification('Removed from favorites', 'info');
        } else {
            this.favorites.push(productId);
            this.showNotification('Added to favorites', 'success');
        }
        
        this.saveFavorites();
        this.renderProducts();
    }

    loadCart() {
        const savedCart = localStorage.getItem('algonova_cart');
        if (savedCart) {
            this.cart = JSON.parse(savedCart);
        }
    }

    saveCart() {
        localStorage.setItem('algonova_cart', JSON.stringify(this.cart));
    }

    loadFavorites() {
        const savedFavorites = localStorage.getItem('algonova_favorites');
        if (savedFavorites) {
            this.favorites = JSON.parse(savedFavorites);
        }
    }

    saveFavorites() {
        localStorage.setItem('algonova_favorites', JSON.stringify(this.favorites));
    }

    updateCartUI() {
        // Update cart count in header
        const cartCount = this.cart.reduce((total, item) => total + item.quantity, 0);
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.textContent = cartCount;
        }
    }

    showNotification(message, type) {
        if (window.app && window.app.showNotification) {
            window.app.showNotification(message, type);
        } else {
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }
}

// Initialize shop manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.shopManager = new ShopManager();
});

// Add CSS for product modal
const modalStyle = document.createElement('style');
modalStyle.textContent = `
    .product-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
    }
    
    .modal-content {
        position: relative;
        background: white;
        border-radius: 1rem;
        max-width: 800px;
        max-height: 90vh;
        overflow-y: auto;
        margin: 1rem;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    }
    
    .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        background: var(--gray-100);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
    }
    
    .product-detail-header {
        display: grid;
        grid-template-columns: 200px 1fr;
        gap: 2rem;
        padding: 2rem;
        border-bottom: 1px solid var(--gray-200);
    }
    
    .product-detail-image {
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--gray-50);
        border-radius: 1rem;
        height: 200px;
    }
    
    .product-emoji-large {
        font-size: 4rem;
    }
    
    .product-detail-info h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--gray-800);
        margin-bottom: 1rem;
    }
    
    .product-detail-description {
        color: var(--gray-600);
        line-height: 1.6;
        margin-bottom: 1rem;
    }
    
    .product-detail-rating {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
    
    .product-detail-price {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .product-detail-content {
        padding: 2rem;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
    }
    
    .product-features h3,
    .product-specifications h3 {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 1rem;
    }
    
    .product-features ul {
        list-style: none;
        padding: 0;
    }
    
    .product-features li {
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--gray-100);
        position: relative;
        padding-left: 1.5rem;
    }
    
    .product-features li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--primary-green);
        font-weight: bold;
    }
    
    .product-specifications table {
        width: 100%;
        border-collapse: collapse;
    }
    
    .product-specifications td {
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--gray-100);
    }
    
    .product-specifications td:first-child {
        font-weight: 500;
        color: var(--gray-700);
    }
    
    .product-detail-actions {
        padding: 2rem;
        border-top: 1px solid var(--gray-200);
        display: flex;
        gap: 1rem;
    }
    
    .btn-add-cart-large {
        flex: 1;
        padding: 1rem 2rem;
        background: var(--gradient-primary);
        color: white;
        border: none;
        border-radius: 0.5rem;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: var(--transition-normal);
    }
    
    .btn-add-cart-large:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
    }
    
    .btn-add-cart-large:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .btn-favorite-large {
        padding: 1rem 1.5rem;
        background: var(--gray-100);
        color: var(--gray-700);
        border: 2px solid var(--gray-300);
        border-radius: 0.5rem;
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition-normal);
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .btn-favorite-large:hover {
        border-color: var(--accent-red);
        color: var(--accent-red);
    }
    
    .no-products {
        grid-column: 1 / -1;
        text-align: center;
        padding: 4rem 2rem;
        color: var(--gray-500);
    }
    
    .no-products i {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .no-products h3 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
    }
    
    @media (max-width: 768px) {
        .product-detail-header {
            grid-template-columns: 1fr;
            text-align: center;
        }
        
        .product-detail-content {
            grid-template-columns: 1fr;
        }
        
        .product-detail-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(modalStyle);


