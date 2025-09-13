// Main Application JavaScript
class AlgonovaApp {
    constructor() {
        this.currentLanguage = 'en';
        this.selectedRole = null;
        this.currentPage = 'home';
        this.userProfile = null;
        this.isOffline = false;
        this.isLanguageModalOpen = false;
        
        // Initialize the app
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadUserPreferences();
        this.initializeAnimations();
        this.checkOnlineStatus();
        
        // Show loading screen for 2 seconds
        setTimeout(() => {
            this.hideLoadingScreen();
        }, 2000);
    }

    setupEventListeners() {
        // Language selection
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectLanguage(e.target.closest('.language-btn').dataset.lang);
            });
        });

        // Role selection
        document.querySelectorAll('.role-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.selectRole(e.target.closest('.role-card').dataset.role);
            });
        });

        // Continue button
        document.getElementById('continue-btn').addEventListener('click', () => {
            this.proceedToAuth();
        });

        // Auth tabs
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabType = e.target.closest('.auth-tab').dataset.tab;
                this.switchAuthTab(tabType);
            });
        });

        // Auth forms
        document.getElementById('signin-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignIn();
        });

        document.getElementById('signup-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignUp();
        });

        // Get Started button
        document.getElementById('get-started-btn').addEventListener('click', () => {
            this.openLanguageModal();
        });

        // Language button in header
        document.getElementById('language-btn').addEventListener('click', () => {
            if (this.userProfile) {
                // If user is logged in, show language modal only
                this.openLanguageModal();
            } else {
                // If user is not logged in, show language selection
                this.showLanguageSelection();
            }
        });

        // Close modal when clicking outside
        document.getElementById('language-modal').addEventListener('click', (e) => {
            if (e.target.id === 'language-modal') {
                this.closeLanguageModal();
            }
        });

        document.getElementById('role-modal').addEventListener('click', (e) => {
            if (e.target.id === 'role-modal') {
                this.closeRoleModal();
            }
        });

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.navigateToPage(e.target.closest('.nav-item').dataset.page);
            });
        });

        // Header buttons
        document.getElementById('language-btn').addEventListener('click', () => {
            this.showLanguageSelection();
        });

        document.getElementById('settings-btn').addEventListener('click', () => {
            this.navigateToPage('settings');
        });

        document.getElementById('flamingo-btn').addEventListener('click', () => {
            this.toggleFlamingoAssistant();
        });

        // Auth button
        document.getElementById('auth-btn').addEventListener('click', () => {
            this.handleAuthButtonClick();
        });

        // Logout button
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.handleLogout();
        });

        // Flamingo assistant
        document.getElementById('close-flamingo').addEventListener('click', () => {
            this.toggleFlamingoAssistant();
        });

        document.getElementById('send-message').addEventListener('click', () => {
            this.sendFlamingoMessage();
        });

        document.getElementById('flamingo-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendFlamingoMessage();
            }
        });

        // Quick actions
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(e.target.closest('.action-btn').dataset.action);
            });
        });

        // Shop filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterProducts(e.target.dataset.filter);
            });
        });

        // Location refresh
        document.getElementById('refresh-location').addEventListener('click', () => {
            this.getUserLocation();
        });

        // Settings
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.changeLanguage(e.target.value);
            });
        }

        // Online/offline status
        window.addEventListener('online', () => {
            this.isOffline = false;
            this.showNotification('You are back online!', 'success');
        });

        window.addEventListener('offline', () => {
            this.isOffline = true;
            this.showNotification('You are offline. Some features may be limited.', 'warning');
        });
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            app.style.display = 'block';
        }, 500);
    }

    selectLanguage(lang) {
        this.currentLanguage = lang;
        
        // Update UI
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
        
        // Update language selection in settings
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = lang;
        }
        
        // Update content with translations
        this.updateContent();
        
        // Save preference
        localStorage.setItem('algonova_language', lang);
        
        // Close language modal
        this.closeLanguageModal();
        
        // If user is not logged in, show role selection
        if (!this.userProfile) {
            setTimeout(() => {
                this.openRoleModal();
            }, 300);
        }
    }

    selectRole(role) {
        this.selectedRole = role;
        
        // Update UI
        document.querySelectorAll('.role-card').forEach(card => {
            card.classList.remove('selected');
        });
        document.querySelector(`[data-role="${role}"]`).classList.add('selected');
        
        // Enable continue button
        document.getElementById('continue-btn').disabled = false;
    }

    proceedToAuth() {
        if (!this.selectedRole) {
            this.showNotification('Please select a role first!', 'warning');
            return;
        }
        
        // Close role modal and navigate to authentication page
        this.closeRoleModal();
        setTimeout(() => {
            this.navigateToPage('auth');
        }, 300);
    }

    proceedToDashboard() {
        if (!this.selectedRole) return;
        
        // Save user profile
        this.userProfile = {
            role: this.selectedRole,
            language: this.currentLanguage,
            joinDate: new Date().toISOString(),
            stats: {
                algaeHarvested: 0,
                earnings: 0,
                co2Captured: 0
            }
        };
        
        localStorage.setItem('algonova_profile', JSON.stringify(this.userProfile));
        
        // Navigate to dashboard
        this.navigateToPage('dashboard');
        this.updateUserInfo();
        
        // Update auth buttons and show navigation
        this.updateAuthButtons();
        this.showBottomNavigation(true);
    }

    showBottomNavigation(show) {
        const bottomNav = document.getElementById('bottom-nav');
        if (bottomNav) {
            bottomNav.style.display = show ? 'flex' : 'none';
        }
    }

    switchAuthTab(tabType) {
        // Update tabs
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabType}"]`).classList.add('active');
        
        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        document.getElementById(`${tabType}-form`).classList.add('active');
    }

    handleSignIn() {
        const email = document.getElementById('signin-email').value;
        const password = document.getElementById('signin-password').value;
        
        if (!email || !password) {
            this.showNotification('Please fill in all fields!', 'warning');
            return;
        }
        
        // Simulate sign in process
        this.showNotification('Signing in...', 'info');
        
        setTimeout(() => {
            this.showNotification('Successfully signed in!', 'success');
            this.proceedToDashboard();
        }, 1500);
    }

    handleSignUp() {
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const phone = document.getElementById('signup-phone').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;
        const agreeTerms = document.getElementById('agree-terms').checked;
        
        if (!name || !email || !phone || !password || !confirmPassword) {
            this.showNotification('Please fill in all fields!', 'warning');
            return;
        }
        
        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match!', 'warning');
            return;
        }
        
        if (!agreeTerms) {
            this.showNotification('Please agree to the Terms and Conditions!', 'warning');
            return;
        }
        
        // Simulate sign up process
        this.showNotification('Creating account...', 'info');
        
        setTimeout(() => {
            this.showNotification('Account created successfully!', 'success');
            this.proceedToDashboard();
        }, 1500);
    }

    openLanguageModal() {
        const modal = document.getElementById('language-modal');
        modal.classList.add('active');
        this.isLanguageModalOpen = true;
    }

    closeLanguageModal() {
        const modal = document.getElementById('language-modal');
        modal.classList.remove('active');
        this.isLanguageModalOpen = false;
    }

    openRoleModal() {
        const modal = document.getElementById('role-modal');
        modal.classList.add('active');
    }

    closeRoleModal() {
        const modal = document.getElementById('role-modal');
        modal.classList.remove('active');
    }

    navigateToPage(page) {
        // Restrict access to dashboard, shop, hubs, settings if not logged in
        if (!this.userProfile && ['dashboard', 'shop', 'hubs', 'settings'].includes(page)) {
            this.showNotification('Please sign in to access this page!', 'warning');
            return;
        }
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        
        // Show selected page
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        const navItem = document.querySelector(`[data-page="${page}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }
        
        this.currentPage = page;
        
        // Update content with translations
        this.updateContent();
        
        // Load page-specific content
        this.loadPageContent(page);
    }

    loadPageContent(page) {
        switch (page) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'shop':
                this.loadShop();
                break;
            case 'hubs':
                this.loadHubs();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    }

    loadDashboard() {
        // Animate progress bars
        this.animateProgressBars();
        
        // Load user stats
        this.updateUserStats();
        
        // Load activity timeline
        this.loadActivityTimeline();
    }

    animateProgressBars() {
        const progressFills = document.querySelectorAll('.progress-fill');
        
        progressFills.forEach(fill => {
            const target = parseInt(fill.dataset.target);
            let current = 0;
            const increment = target / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                fill.style.width = current + '%';
                
                // Update percentage display
                const percentageEl = fill.closest('.progress-card').querySelector('.progress-percentage');
                percentageEl.textContent = Math.round(current) + '%';
                
                // Update current value
                const currentValueEl = fill.closest('.progress-card').querySelector('.current-value');
                const targetValue = parseInt(fill.closest('.progress-card').querySelector('.target-value').textContent.match(/\d+/)[0]);
                const currentValue = Math.round((current / 100) * targetValue);
                
                if (fill.closest('.progress-card').querySelector('h3').textContent.includes('Revenue')) {
                    currentValueEl.textContent = '₹' + currentValue.toLocaleString();
                } else {
                    currentValueEl.textContent = currentValue + ' kg';
                }
            }, 20);
        });
    }

    updateUserStats() {
        if (!this.userProfile) return;
        
        const stats = this.userProfile.stats;
        
        // Update dashboard stats
        document.querySelectorAll('.current-value').forEach(el => {
            const card = el.closest('.progress-card');
            const title = card.querySelector('h3').textContent;
            
            if (title.includes('Algae Growth')) {
                el.textContent = stats.algaeHarvested + ' kg';
            } else if (title.includes('Revenue')) {
                el.textContent = '₹' + stats.earnings.toLocaleString();
            } else if (title.includes('CO₂')) {
                el.textContent = stats.co2Captured + ' kg';
            }
        });
    }

    loadActivityTimeline() {
        // This would typically load from a database
        // For now, we'll use mock data
        const activities = [
            {
                title: 'Harvested 5 kg algae',
                time: '2 hours ago',
                type: 'harvest'
            },
            {
                title: 'Watered algae tanks',
                time: '6 hours ago',
                type: 'maintenance'
            },
            {
                title: 'First harvest completed!',
                time: '2 days ago',
                type: 'milestone'
            }
        ];
        
        const timeline = document.querySelector('.timeline');
        timeline.innerHTML = '';
        
        activities.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.innerHTML = `
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.time}</p>
                </div>
            `;
            timeline.appendChild(item);
        });
    }

    loadShop() {
        // Load products
        this.loadProducts();
    }

    loadProducts() {
        const products = [
            {
                id: 1,
                name: 'Starter Algonova Kit',
                description: 'Everything you need to get started with algae farming',
                price: 4500,
                originalPrice: 5000,
                image: '🌱',
                category: 'kits',
                badge: 'Sale'
            },
            {
                id: 2,
                name: 'Advanced Algonova Kit',
                description: 'For medium-scale operations with automated sensors',
                price: 12000,
                image: '🔬',
                category: 'kits'
            },
            {
                id: 3,
                name: 'Liquid Algae Nutrients',
                description: 'Boosts algae growth and biomass production',
                price: 800,
                image: '💧',
                category: 'supplies'
            },
            {
                id: 4,
                name: 'Water Quality Test Kit',
                description: 'Ensure optimal conditions for your algae',
                price: 1500,
                originalPrice: 1800,
                image: '🧪',
                category: 'supplies',
                badge: 'Sale'
            },
            {
                id: 5,
                name: 'Automated Harvester',
                description: 'Collects your algae efficiently with minimal effort',
                price: 25000,
                image: '⚙️',
                category: 'equipment'
            },
            {
                id: 6,
                name: 'Commercial-Scale System',
                description: 'Fully automated system for large-scale farms',
                price: 50000,
                image: '🏭',
                category: 'equipment'
            }
        ];
        
        this.products = products;
        this.renderProducts(products);
        
        // Translate dynamically added content
        setTimeout(() => {
            this.updateContent();
        }, 100);
    }

    renderProducts(products) {
        const grid = document.getElementById('products-grid');
        grid.innerHTML = '';
        
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image">
                    ${product.image}
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                </div>
                <div class="product-content">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">
                        <span class="price-current">₹${product.price.toLocaleString()}</span>
                        ${product.originalPrice ? `<span class="price-original">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="btn-add-cart" onclick="app.addToCart(${product.id})">
                            <span data-translate="add_to_cart">Add to Cart</span>
                        </button>
                        <button class="btn-favorite" onclick="app.toggleFavorite(${product.id})">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    filterProducts(category) {
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${category}"]`).classList.add('active');
        
        // Filter products
        let filteredProducts = this.products;
        if (category !== 'all') {
            filteredProducts = this.products.filter(product => product.category === category);
        }
        
        this.renderProducts(filteredProducts);
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            this.showNotification(`${product.name} added to cart!`, 'success');
            // Here you would typically add to a cart state or send to backend
        }
    }

    toggleFavorite(productId) {
        const btn = event.target.closest('.btn-favorite');
        const icon = btn.querySelector('i');
        
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            btn.style.background = 'var(--accent-red)';
            btn.style.color = 'var(--white)';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            btn.style.background = 'var(--gray-100)';
            btn.style.color = 'var(--gray-500)';
        }
    }

    loadHubs() {
        // Get user location
        this.getUserLocation();
        
        // Load collection hubs
        this.loadCollectionHubs();
    }

    getUserLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    this.loadCollectionHubs();
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    this.showNotification('Location access denied. Using default location.', 'warning');
                    this.loadCollectionHubs();
                }
            );
        } else {
            this.showNotification('Geolocation not supported by this browser.', 'error');
            this.loadCollectionHubs();
        }
    }

    loadCollectionHubs() {
        const hubs = [
            {
                id: 1,
                name: 'Central Algae Hub',
                status: 'open',
                hours: '9am - 5pm',
                distance: '2.5 km',
                phone: '+91 98765 43210',
                address: '123 Green Street, Mumbai'
            },
            {
                id: 2,
                name: 'North Village Depot',
                status: 'open',
                hours: '10am - 4pm',
                distance: '5.2 km',
                phone: '+91 98765 43211',
                address: '456 Eco Road, Mumbai'
            },
            {
                id: 3,
                name: 'East Side Collection Point',
                status: 'closed',
                hours: '11am - 3pm',
                distance: '7.8 km',
                phone: '+91 98765 43212',
                address: '789 Sustainable Lane, Mumbai'
            }
        ];
        
        this.renderHubs(hubs);
        
        // Translate dynamically added content
        setTimeout(() => {
            this.updateContent();
        }, 100);
    }

    renderHubs(hubs) {
        const list = document.getElementById('hubs-list');
        list.innerHTML = '';
        
        hubs.forEach(hub => {
            const card = document.createElement('div');
            card.className = 'hub-card';
            card.innerHTML = `
                <div class="hub-header">
                    <div>
                        <h3 class="hub-name">${hub.name}</h3>
                        <span class="hub-status ${hub.status}">${hub.status}</span>
                    </div>
                </div>
                <div class="hub-details">
                    <div class="hub-detail">
                        <i class="fas fa-clock"></i>
                        <span>${hub.hours}</span>
                    </div>
                    <div class="hub-detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${hub.distance} away</span>
                    </div>
                    <div class="hub-detail">
                        <i class="fas fa-phone"></i>
                        <span>${hub.phone}</span>
                    </div>
                    <div class="hub-detail">
                        <i class="fas fa-location-dot"></i>
                        <span>${hub.address}</span>
                    </div>
                </div>
                <div class="hub-actions">
                    <button class="btn-directions" onclick="app.getDirections('${hub.address}')">
                        <span data-translate="get_directions">Get Directions</span>
                    </button>
                    <button class="btn-call" onclick="app.callHub('${hub.phone}')">
                        <i class="fas fa-phone"></i>
                    </button>
                </div>
            `;
            list.appendChild(card);
        });
    }

    getDirections(address) {
        // Open in Google Maps
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        window.open(url, '_blank');
    }

    callHub(phone) {
        window.open(`tel:${phone}`, '_self');
    }

    loadSettings() {
        // Load current settings
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = this.currentLanguage;
        }
        
        // Load user profile if available
        if (this.userProfile) {
            // Update any other user-specific settings here
        }
    }

    changeLanguage(lang) {
        this.currentLanguage = lang;
        this.updateContent();
        localStorage.setItem('algonova_language', lang);
        
        // Update language selection in settings
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = lang;
        }
        
        // Update language button in top bar
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const langBtn = document.querySelector(`[data-lang="${lang}"]`);
        if (langBtn) {
            langBtn.classList.add('active');
        }
        
        this.showNotification('Language changed successfully!', 'success');
    }

    handleQuickAction(action) {
        switch (action) {
            case 'log-harvest':
                this.showNotification('Harvest logging feature coming soon!', 'info');
                break;
            case 'check-weather':
                this.showNotification('Weather feature coming soon!', 'info');
                break;
            case 'schedule-pickup':
                this.navigateToPage('hubs');
                break;
            case 'view-guides':
                this.showNotification('Farming guides coming soon!', 'info');
                break;
        }
    }

    toggleFlamingoAssistant() {
        const assistant = document.getElementById('flamingo-assistant');
        assistant.classList.toggle('active');
    }

    sendFlamingoMessage() {
        const input = document.getElementById('flamingo-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addFlamingoMessage(message, 'user');
        input.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const response = this.generateFlamingoResponse(message);
            this.addFlamingoMessage(response, 'flamingo');
        }, 1000);
    }

    addFlamingoMessage(message, sender) {
        const messagesContainer = document.getElementById('flamingo-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${sender === 'user' ? 'user' : 'robot'}"></i>
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    generateFlamingoResponse(message) {
        const responses = [
            "That's a great question about algae farming! Let me help you with that.",
            "I can provide you with detailed information about that topic.",
            "Based on your farming profile, I recommend checking our guides section.",
            "That's an interesting point. Have you considered our starter kits?",
            "I'm here to help you succeed in your algae farming journey!",
            "Let me search our knowledge base for the best answer to your question."
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    updateUserInfo() {
        if (this.userProfile) {
            document.getElementById('user-role').textContent = this.userProfile.role;
            document.getElementById('user-name').textContent = 'User';
        }
    }

    handleAuthButtonClick() {
        // If user is not logged in, show role selection first
        if (!this.userProfile) {
            this.openRoleModal();
        } else {
            // If user is logged in, this shouldn't happen as button should be hidden
            this.navigateToPage('auth');
        }
    }

    handleLogout() {
        // Clear user profile
        this.userProfile = null;
        localStorage.removeItem('algonova_profile');
        
        // Update UI
        this.updateAuthButtons();
        this.showBottomNavigation(false);
        
        // Navigate to home page
        this.navigateToPage('home');
        
        // Show notification
        this.showNotification('Successfully logged out!', 'success');
        
        // Reset to initial state
        this.selectedRole = null;
        this.isLanguageModalOpen = false;
    }

    updateAuthButtons() {
        const authBtn = document.getElementById('auth-btn');
        const logoutBtn = document.getElementById('logout-btn');
        
        if (this.userProfile) {
            // User is logged in - show logout button
            authBtn.style.display = 'none';
            logoutBtn.style.display = 'flex';
        } else {
            // User is not logged in - show auth button
            authBtn.style.display = 'flex';
            logoutBtn.style.display = 'none';
        }
    }

    updateContent() {
        // Update all text content based on current language
        if (typeof translateText === 'function') {
            translateText();
        }
        console.log('Content updated for language:', this.currentLanguage);
    }

    loadUserPreferences() {
        // Load saved language
        const savedLanguage = localStorage.getItem('algonova_language');
        if (savedLanguage) {
            this.currentLanguage = savedLanguage;
            const langBtn = document.querySelector(`[data-lang="${savedLanguage}"]`);
            if (langBtn) {
                langBtn.classList.add('active');
            }
        }
        
        // Load saved profile
        const savedProfile = localStorage.getItem('algonova_profile');
        if (savedProfile) {
            this.userProfile = JSON.parse(savedProfile);
            this.isLanguageModalOpen = false;
            // If user has a saved profile, go directly to dashboard
            this.navigateToPage('dashboard');
            this.updateUserInfo();
            this.showBottomNavigation(true);
        } else {
            // If no saved profile, show home page
            this.navigateToPage('home');
            this.showBottomNavigation(false);
        }
        
        // Update auth buttons based on login status
        this.updateAuthButtons();
    }

    initializeAnimations() {
        // Animate hero stats
        this.animateHeroStats();
    }

    animateHeroStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            let current = 0;
            const increment = target / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                stat.textContent = Math.floor(current).toLocaleString();
            }, 20);
        });
    }

    checkOnlineStatus() {
        this.isOffline = !navigator.onLine;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    getNotificationColor(type) {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        return colors[type] || '#3b82f6';
    }

}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AlgonovaApp();
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
`;
document.head.appendChild(style);

