// Collection Hubs functionality
class HubsManager {
    constructor() {
        this.userLocation = null;
        this.hubs = [];
        this.map = null;
        this.markers = [];
        
        this.init();
    }

    init() {
        this.loadHubs();
        this.setupEventListeners();
        this.getUserLocation();
    }

    setupEventListeners() {
        // Refresh location button
        const refreshBtn = document.getElementById('refresh-location');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.getUserLocation();
            });
        }

        // Hub action buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-directions')) {
                const address = e.target.dataset.address;
                this.getDirections(address);
            }
            
            if (e.target.classList.contains('btn-call')) {
                const phone = e.target.dataset.phone;
                this.callHub(phone);
            }
            
            if (e.target.classList.contains('btn-schedule')) {
                const hubId = e.target.dataset.hubId;
                this.schedulePickup(hubId);
            }
        });
    }

    loadHubs() {
        // Mock hub data - in a real app, this would come from an API
        this.hubs = [
            {
                id: 1,
                name: 'Central Algae Hub',
                address: '123 Green Street, Bandra West, Mumbai 400050',
                phone: '+91 98765 43210',
                email: 'central@algonova.com',
                status: 'open',
                operatingHours: {
                    monday: '9:00 AM - 5:00 PM',
                    tuesday: '9:00 AM - 5:00 PM',
                    wednesday: '9:00 AM - 5:00 PM',
                    thursday: '9:00 AM - 5:00 PM',
                    friday: '9:00 AM - 5:00 PM',
                    saturday: '10:00 AM - 4:00 PM',
                    sunday: 'Closed'
                },
                coordinates: {
                    lat: 19.0544,
                    lng: 72.8406
                },
                services: ['Collection', 'Testing', 'Payment', 'Storage'],
                capacity: '500 kg/day',
                currentLoad: '75%',
                rating: 4.8,
                reviews: 156,
                features: [
                    '24/7 collection point',
                    'Quality testing facility',
                    'Instant payment',
                    'Cold storage',
                    'Pickup scheduling'
                ],
                rates: {
                    'Basic Quality': '₹60/kg',
                    'Premium Quality': '₹90/kg',
                    'Organic Certified': '₹120/kg'
                }
            },
            {
                id: 2,
                name: 'North Village Depot',
                address: '456 Eco Road, Andheri East, Mumbai 400069',
                phone: '+91 98765 43211',
                email: 'north@algonova.com',
                status: 'open',
                operatingHours: {
                    monday: '10:00 AM - 4:00 PM',
                    tuesday: '10:00 AM - 4:00 PM',
                    wednesday: '10:00 AM - 4:00 PM',
                    thursday: '10:00 AM - 4:00 PM',
                    friday: '10:00 AM - 4:00 PM',
                    saturday: '11:00 AM - 3:00 PM',
                    sunday: 'Closed'
                },
                coordinates: {
                    lat: 19.1136,
                    lng: 72.8697
                },
                services: ['Collection', 'Payment'],
                capacity: '300 kg/day',
                currentLoad: '45%',
                rating: 4.6,
                reviews: 89,
                features: [
                    'Rural collection point',
                    'Fair pricing',
                    'Community support',
                    'Educational programs'
                ],
                rates: {
                    'Basic Quality': '₹55/kg',
                    'Premium Quality': '₹85/kg',
                    'Organic Certified': '₹115/kg'
                }
            },
            {
                id: 3,
                name: 'East Side Collection Point',
                address: '789 Sustainable Lane, Powai, Mumbai 400076',
                phone: '+91 98765 43212',
                email: 'east@algonova.com',
                status: 'closed',
                operatingHours: {
                    monday: '11:00 AM - 3:00 PM',
                    tuesday: '11:00 AM - 3:00 PM',
                    wednesday: '11:00 AM - 3:00 PM',
                    thursday: '11:00 AM - 3:00 PM',
                    friday: '11:00 AM - 3:00 PM',
                    saturday: '12:00 PM - 2:00 PM',
                    sunday: 'Closed'
                },
                coordinates: {
                    lat: 19.1197,
                    lng: 72.9064
                },
                services: ['Collection', 'Testing', 'Payment'],
                capacity: '200 kg/day',
                currentLoad: '0%',
                rating: 4.4,
                reviews: 67,
                features: [
                    'Research facility',
                    'Quality analysis',
                    'Data collection',
                    'Innovation center'
                ],
                rates: {
                    'Basic Quality': '₹65/kg',
                    'Premium Quality': '₹95/kg',
                    'Organic Certified': '₹125/kg'
                }
            },
            {
                id: 4,
                name: 'South Bay Collection Center',
                address: '321 Marine Drive, Colaba, Mumbai 400001',
                phone: '+91 98765 43213',
                email: 'south@algonova.com',
                status: 'open',
                operatingHours: {
                    monday: '8:00 AM - 6:00 PM',
                    tuesday: '8:00 AM - 6:00 PM',
                    wednesday: '8:00 AM - 6:00 PM',
                    thursday: '8:00 AM - 6:00 PM',
                    friday: '8:00 AM - 6:00 PM',
                    saturday: '9:00 AM - 5:00 PM',
                    sunday: '10:00 AM - 4:00 PM'
                },
                coordinates: {
                    lat: 18.9220,
                    lng: 72.8347
                },
                services: ['Collection', 'Testing', 'Payment', 'Storage', 'Export'],
                capacity: '1000 kg/day',
                currentLoad: '90%',
                rating: 4.9,
                reviews: 234,
                features: [
                    'Premium collection center',
                    'Export facility',
                    'Advanced testing',
                    'Cold chain storage',
                    'International standards'
                ],
                rates: {
                    'Basic Quality': '₹70/kg',
                    'Premium Quality': '₹100/kg',
                    'Organic Certified': '₹130/kg'
                }
            }
        ];

        this.renderHubs();
    }

    getUserLocation() {
        if (!navigator.geolocation) {
            this.showNotification('Geolocation not supported by this browser.', 'error');
            this.renderHubs();
            return;
        }

        const refreshBtn = document.getElementById('refresh-location');
        if (refreshBtn) {
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting Location...';
            refreshBtn.disabled = true;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                this.calculateDistances();
                this.renderHubs();
                this.initializeMap();
                
                if (refreshBtn) {
                    refreshBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Refresh Location';
                    refreshBtn.disabled = false;
                }
                
                this.showNotification('Location updated successfully!', 'success');
            },
            (error) => {
                console.error('Geolocation error:', error);
                this.showNotification('Location access denied. Using default location.', 'warning');
                this.renderHubs();
                
                if (refreshBtn) {
                    refreshBtn.innerHTML = '<i class="fas fa-location-arrow"></i> Refresh Location';
                    refreshBtn.disabled = false;
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000 // 5 minutes
            }
        );
    }

    calculateDistances() {
        if (!this.userLocation) return;

        this.hubs.forEach(hub => {
            hub.distance = this.calculateDistance(
                this.userLocation.lat,
                this.userLocation.lng,
                hub.coordinates.lat,
                hub.coordinates.lng
            );
        });

        // Sort hubs by distance
        this.hubs.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }

    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371; // Earth's radius in kilometers
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLng / 2) * Math.sin(dLng / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    renderHubs() {
        const list = document.getElementById('hubs-list');
        if (!list) return;

        list.innerHTML = '';

        if (this.hubs.length === 0) {
            list.innerHTML = `
                <div class="no-hubs">
                    <i class="fas fa-map-marker-alt"></i>
                    <h3>No collection hubs found</h3>
                    <p>We're working on expanding our network. Check back soon!</p>
                </div>
            `;
            return;
        }

        this.hubs.forEach(hub => {
            const card = this.createHubCard(hub);
            list.appendChild(card);
        });
    }

    createHubCard(hub) {
        const card = document.createElement('div');
        card.className = 'hub-card';
        
        const statusClass = hub.status === 'open' ? 'open' : 'closed';
        const statusText = hub.status === 'open' ? 'Open' : 'Closed';
        const currentTime = new Date();
        const currentHour = currentTime.getHours();
        const isCurrentlyOpen = this.isHubCurrentlyOpen(hub, currentHour);
        
        card.innerHTML = `
            <div class="hub-header">
                <div class="hub-info">
                    <h3 class="hub-name">${hub.name}</h3>
                    <div class="hub-status-container">
                        <span class="hub-status ${statusClass}">${statusText}</span>
                        ${isCurrentlyOpen ? '<span class="hub-live">Live</span>' : ''}
                    </div>
                </div>
                <div class="hub-rating">
                    <div class="stars">
                        ${this.generateStars(hub.rating)}
                    </div>
                    <span class="rating-text">${hub.rating} (${hub.reviews})</span>
                </div>
            </div>
            
            <div class="hub-details">
                <div class="hub-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${hub.address}</span>
                </div>
                <div class="hub-detail">
                    <i class="fas fa-clock"></i>
                    <span>${this.getCurrentHours(hub)}</span>
                </div>
                <div class="hub-detail">
                    <i class="fas fa-route"></i>
                    <span>${hub.distance ? hub.distance.toFixed(1) + ' km away' : 'Distance unknown'}</span>
                </div>
                <div class="hub-detail">
                    <i class="fas fa-phone"></i>
                    <span>${hub.phone}</span>
                </div>
                <div class="hub-detail">
                    <i class="fas fa-envelope"></i>
                    <span>${hub.email}</span>
                </div>
            </div>
            
            <div class="hub-capacity">
                <div class="capacity-info">
                    <span class="capacity-label">Capacity:</span>
                    <span class="capacity-value">${hub.capacity}</span>
                </div>
                <div class="capacity-bar">
                    <div class="capacity-fill" style="width: ${hub.currentLoad}"></div>
                </div>
                <span class="capacity-percentage">${hub.currentLoad}</span>
            </div>
            
            <div class="hub-rates">
                <h4>Current Rates</h4>
                <div class="rates-grid">
                    ${Object.entries(hub.rates).map(([quality, rate]) => 
                        `<div class="rate-item">
                            <span class="rate-quality">${quality}</span>
                            <span class="rate-price">${rate}</span>
                        </div>`
                    ).join('')}
                </div>
            </div>
            
            <div class="hub-services">
                <h4>Services</h4>
                <div class="services-tags">
                    ${hub.services.map(service => 
                        `<span class="service-tag">${service}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div class="hub-actions">
                <button class="btn-directions" data-address="${hub.address}">
                    <i class="fas fa-directions"></i>
                    Get Directions
                </button>
                <button class="btn-call" data-phone="${hub.phone}">
                    <i class="fas fa-phone"></i>
                </button>
                <button class="btn-schedule" data-hub-id="${hub.id}" ${hub.status === 'closed' ? 'disabled' : ''}>
                    <i class="fas fa-calendar-plus"></i>
                    Schedule
                </button>
            </div>
        `;
        
        // Add click handler for hub details
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.hub-actions')) {
                this.showHubDetails(hub);
            }
        });
        
        return card;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    isHubCurrentlyOpen(hub, currentHour) {
        if (hub.status === 'closed') return false;
        
        const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'lowercase' });
        const hours = hub.operatingHours[currentDay];
        
        if (!hours || hours === 'Closed') return false;
        
        // Simple check - in a real app, you'd parse the hours more accurately
        return currentHour >= 9 && currentHour <= 17;
    }

    getCurrentHours(hub) {
        const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'lowercase' });
        return hub.operatingHours[currentDay] || 'Closed';
    }

    showHubDetails(hub) {
        const modal = document.createElement('div');
        modal.className = 'hub-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.closest('.hub-modal').remove()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="this.closest('.hub-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="hub-detail-header">
                    <h2>${hub.name}</h2>
                    <div class="hub-detail-status">
                        <span class="hub-status ${hub.status}">${hub.status}</span>
                        <div class="hub-rating">
                            <div class="stars">${this.generateStars(hub.rating)}</div>
                            <span>${hub.rating} (${hub.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
                
                <div class="hub-detail-content">
                    <div class="hub-detail-section">
                        <h3>Contact Information</h3>
                        <div class="contact-info">
                            <div class="contact-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${hub.address}</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-phone"></i>
                                <span>${hub.phone}</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <span>${hub.email}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="hub-detail-section">
                        <h3>Operating Hours</h3>
                        <div class="hours-grid">
                            ${Object.entries(hub.operatingHours).map(([day, hours]) => 
                                `<div class="hours-item">
                                    <span class="day">${day.charAt(0).toUpperCase() + day.slice(1)}</span>
                                    <span class="hours">${hours}</span>
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                    
                    <div class="hub-detail-section">
                        <h3>Services & Features</h3>
                        <div class="features-grid">
                            ${hub.features.map(feature => 
                                `<div class="feature-item">
                                    <i class="fas fa-check"></i>
                                    <span>${feature}</span>
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                    
                    <div class="hub-detail-section">
                        <h3>Current Rates</h3>
                        <div class="rates-table">
                            ${Object.entries(hub.rates).map(([quality, rate]) => 
                                `<div class="rate-row">
                                    <span class="rate-quality">${quality}</span>
                                    <span class="rate-price">${rate}</span>
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="hub-detail-actions">
                    <button class="btn-directions-large" data-address="${hub.address}">
                        <i class="fas fa-directions"></i>
                        Get Directions
                    </button>
                    <button class="btn-call-large" data-phone="${hub.phone}">
                        <i class="fas fa-phone"></i>
                        Call Now
                    </button>
                    <button class="btn-schedule-large" data-hub-id="${hub.id}" ${hub.status === 'closed' ? 'disabled' : ''}>
                        <i class="fas fa-calendar-plus"></i>
                        Schedule Pickup
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners for modal buttons
        modal.querySelector('.btn-directions-large').addEventListener('click', (e) => {
            e.stopPropagation();
            this.getDirections(hub.address);
        });
        
        modal.querySelector('.btn-call-large').addEventListener('click', (e) => {
            e.stopPropagation();
            this.callHub(hub.phone);
        });
        
        modal.querySelector('.btn-schedule-large').addEventListener('click', (e) => {
            e.stopPropagation();
            this.schedulePickup(hub.id);
        });
    }

    getDirections(address) {
        const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        window.open(url, '_blank');
    }

    callHub(phone) {
        window.open(`tel:${phone}`, '_self');
    }

    schedulePickup(hubId) {
        const hub = this.hubs.find(h => h.id === hubId);
        if (!hub) return;
        
        this.showNotification(`Scheduling pickup at ${hub.name}...`, 'info');
        // In a real app, this would open a scheduling interface
    }

    initializeMap() {
        const mapElement = document.getElementById('map');
        if (!mapElement) return;
        
        // In a real app, you would initialize Google Maps or similar
        mapElement.innerHTML = `
            <div class="map-placeholder">
                <i class="fas fa-map"></i>
                <h3>Interactive Map</h3>
                <p>Map showing ${this.hubs.length} collection hubs</p>
                <p>Your location: ${this.userLocation ? 
                    `${this.userLocation.lat.toFixed(4)}, ${this.userLocation.lng.toFixed(4)}` : 
                    'Not available'
                }</p>
            </div>
        `;
    }

    showNotification(message, type) {
        if (window.app && window.app.showNotification) {
            window.app.showNotification(message, type);
        } else {
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }
}

// Initialize hubs manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.hubsManager = new HubsManager();
});

// Add CSS for hub modal and additional styles
const hubModalStyle = document.createElement('style');
hubModalStyle.textContent = `
    .hub-modal {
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
        max-width: 600px;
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
    
    .hub-detail-header {
        padding: 2rem 2rem 1rem;
        border-bottom: 1px solid var(--gray-200);
    }
    
    .hub-detail-header h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--gray-800);
        margin-bottom: 1rem;
    }
    
    .hub-detail-status {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .hub-detail-content {
        padding: 2rem;
    }
    
    .hub-detail-section {
        margin-bottom: 2rem;
    }
    
    .hub-detail-section h3 {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 1rem;
    }
    
    .contact-info {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .contact-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--gray-600);
    }
    
    .hours-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.5rem;
    }
    
    .hours-item {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--gray-100);
    }
    
    .day {
        font-weight: 500;
        color: var(--gray-700);
    }
    
    .features-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.5rem;
    }
    
    .feature-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0;
    }
    
    .feature-item i {
        color: var(--primary-green);
        font-size: 0.875rem;
    }
    
    .rates-table {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .rate-row {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--gray-100);
    }
    
    .rate-quality {
        font-weight: 500;
        color: var(--gray-700);
    }
    
    .rate-price {
        font-weight: 600;
        color: var(--primary-green);
    }
    
    .hub-detail-actions {
        padding: 2rem;
        border-top: 1px solid var(--gray-200);
        display: flex;
        gap: 1rem;
    }
    
    .btn-directions-large,
    .btn-call-large,
    .btn-schedule-large {
        flex: 1;
        padding: 1rem;
        border: none;
        border-radius: 0.5rem;
        font-weight: 600;
        cursor: pointer;
        transition: var(--transition-normal);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
    }
    
    .btn-directions-large {
        background: var(--gradient-primary);
        color: white;
    }
    
    .btn-call-large {
        background: var(--gray-100);
        color: var(--gray-700);
        border: 2px solid var(--gray-300);
    }
    
    .btn-schedule-large {
        background: var(--accent-yellow);
        color: white;
    }
    
    .btn-directions-large:hover,
    .btn-call-large:hover,
    .btn-schedule-large:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
    }
    
    .btn-schedule-large:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    
    .hub-status-container {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .hub-live {
        background: var(--primary-green);
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 0.25rem;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
    }
    
    .hub-capacity {
        margin: 1rem 0;
        padding: 1rem;
        background: var(--gray-50);
        border-radius: 0.5rem;
    }
    
    .capacity-info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }
    
    .capacity-label {
        font-weight: 500;
        color: var(--gray-700);
    }
    
    .capacity-value {
        font-weight: 600;
        color: var(--gray-800);
    }
    
    .capacity-bar {
        width: 100%;
        height: 8px;
        background: var(--gray-200);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 0.5rem;
    }
    
    .capacity-fill {
        height: 100%;
        background: var(--gradient-primary);
        transition: width 0.3s ease;
    }
    
    .capacity-percentage {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--primary-green);
    }
    
    .hub-rates {
        margin: 1rem 0;
    }
    
    .hub-rates h4 {
        font-size: 1rem;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 0.5rem;
    }
    
    .rates-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.5rem;
    }
    
    .rate-item {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem;
        background: var(--gray-50);
        border-radius: 0.25rem;
    }
    
    .rate-quality {
        font-size: 0.875rem;
        color: var(--gray-600);
    }
    
    .rate-price {
        font-weight: 600;
        color: var(--primary-green);
    }
    
    .hub-services {
        margin: 1rem 0;
    }
    
    .hub-services h4 {
        font-size: 1rem;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 0.5rem;
    }
    
    .services-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }
    
    .service-tag {
        background: var(--primary-green);
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 0.25rem;
        font-size: 0.75rem;
        font-weight: 500;
    }
    
    .no-hubs {
        grid-column: 1 / -1;
        text-align: center;
        padding: 4rem 2rem;
        color: var(--gray-500);
    }
    
    .no-hubs i {
        font-size: 3rem;
        margin-bottom: 1rem;
    }
    
    .no-hubs h3 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
    }
    
    @media (max-width: 768px) {
        .hours-grid,
        .features-grid,
        .rates-grid {
            grid-template-columns: 1fr;
        }
        
        .hub-detail-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(hubModalStyle);


