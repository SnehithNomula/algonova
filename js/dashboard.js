// Dashboard functionality
class DashboardManager {
    constructor() {
        this.userProfile = null;
        this.stats = {
            algaeHarvested: 0,
            earnings: 0,
            co2Captured: 0,
            targetAlgae: 100,
            targetEarnings: 50000,
            targetCO2: 500
        };
        this.activities = [];
        this.achievements = [];
        
        this.init();
    }

    init() {
        this.loadUserProfile();
        this.setupEventListeners();
        this.initializeDashboard();
    }

    setupEventListeners() {
        // Quick action buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.action-btn')) {
                const action = e.target.closest('.action-btn').dataset.action;
                this.handleQuickAction(action);
            }
        });

        // Progress bar animations
        this.animateProgressBars();
        
        // Load activities
        this.loadActivities();
        
        // Load achievements
        this.loadAchievements();
    }

    loadUserProfile() {
        const savedProfile = localStorage.getItem('algonova_profile');
        if (savedProfile) {
            this.userProfile = JSON.parse(savedProfile);
            this.updateUserInfo();
        }
    }

    updateUserInfo() {
        if (!this.userProfile) return;
        
        const userRoleEl = document.getElementById('user-role');
        const userNameEl = document.getElementById('user-name');
        
        if (userRoleEl) {
            userRoleEl.textContent = this.userProfile.role;
        }
        
        if (userNameEl) {
            userNameEl.textContent = this.userProfile.name || 'User';
        }
    }

    initializeDashboard() {
        this.loadStats();
        this.updateProgressBars();
        this.loadRecentActivity();
        this.loadRecommendations();
    }

    loadStats() {
        // In a real app, this would come from an API
        // For now, we'll use mock data with some randomization
        this.stats = {
            algaeHarvested: Math.floor(Math.random() * 80) + 20,
            earnings: Math.floor(Math.random() * 40000) + 10000,
            co2Captured: Math.floor(Math.random() * 400) + 100,
            targetAlgae: 100,
            targetEarnings: 50000,
            targetCO2: 500
        };
        
        this.updateStatsDisplay();
    }

    updateStatsDisplay() {
        // Update the stat cards
        const algaeEl = document.querySelector('[data-stat="algae"] .current-value');
        const earningsEl = document.querySelector('[data-stat="earnings"] .current-value');
        const co2El = document.querySelector('[data-stat="co2"] .current-value');
        
        if (algaeEl) {
            algaeEl.textContent = `${this.stats.algaeHarvested} kg`;
        }
        
        if (earningsEl) {
            earningsEl.textContent = `₹${this.stats.earnings.toLocaleString()}`;
        }
        
        if (co2El) {
            co2El.textContent = `${this.stats.co2Captured} kg`;
        }
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        progressBars.forEach(bar => {
            const target = parseInt(bar.dataset.target);
            const currentValue = this.getCurrentValue(bar);
            const percentage = Math.min((currentValue / target) * 100, 100);
            
            // Animate the progress bar
            setTimeout(() => {
                bar.style.width = percentage + '%';
                
                // Update percentage display
                const percentageEl = bar.closest('.progress-card').querySelector('.progress-percentage');
                if (percentageEl) {
                    percentageEl.textContent = Math.round(percentage) + '%';
                }
            }, 500);
        });
    }

    getCurrentValue(bar) {
        const card = bar.closest('.progress-card');
        const title = card.querySelector('h3').textContent;
        
        if (title.includes('Algae Growth')) {
            return this.stats.algaeHarvested;
        } else if (title.includes('Revenue')) {
            return this.stats.earnings;
        } else if (title.includes('CO₂')) {
            return this.stats.co2Captured;
        }
        
        return 0;
    }

    updateProgressBars() {
        const progressCards = document.querySelectorAll('.progress-card');
        
        progressCards.forEach(card => {
            const title = card.querySelector('h3').textContent;
            const currentValue = this.getCurrentValue(card.querySelector('.progress-fill'));
            const targetValue = this.getTargetValue(title);
            const percentage = Math.min((currentValue / targetValue) * 100, 100);
            
            const progressFill = card.querySelector('.progress-fill');
            const percentageEl = card.querySelector('.progress-percentage');
            const currentValueEl = card.querySelector('.current-value');
            const targetValueEl = card.querySelector('.target-value');
            
            if (progressFill) {
                progressFill.style.width = percentage + '%';
            }
            
            if (percentageEl) {
                percentageEl.textContent = Math.round(percentage) + '%';
            }
            
            if (currentValueEl) {
                if (title.includes('Revenue')) {
                    currentValueEl.textContent = `₹${currentValue.toLocaleString()}`;
                } else {
                    currentValueEl.textContent = `${currentValue} kg`;
                }
            }
            
            if (targetValueEl) {
                if (title.includes('Revenue')) {
                    targetValueEl.textContent = `Target: ₹${targetValue.toLocaleString()}`;
                } else {
                    targetValueEl.textContent = `Target: ${targetValue} kg`;
                }
            }
        });
    }

    getTargetValue(title) {
        if (title.includes('Algae Growth')) {
            return this.stats.targetAlgae;
        } else if (title.includes('Revenue')) {
            return this.stats.targetEarnings;
        } else if (title.includes('CO₂')) {
            return this.stats.targetCO2;
        }
        
        return 100;
    }

    loadActivities() {
        // Mock activity data
        this.activities = [
            {
                id: 1,
                type: 'harvest',
                title: 'Harvested 5 kg algae',
                description: 'Successfully harvested from Tank A',
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
                icon: 'fas fa-seedling',
                color: 'green'
            },
            {
                id: 2,
                type: 'maintenance',
                title: 'Watered algae tanks',
                description: 'Added fresh water and nutrients',
                timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
                icon: 'fas fa-tint',
                color: 'blue'
            },
            {
                id: 3,
                type: 'milestone',
                title: 'First harvest completed!',
                description: 'Congratulations on your first successful harvest',
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
                icon: 'fas fa-trophy',
                color: 'yellow'
            },
            {
                id: 4,
                type: 'sale',
                title: 'Sold 3 kg algae',
                description: 'Earned ₹180 from Central Hub',
                timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
                icon: 'fas fa-rupee-sign',
                color: 'green'
            },
            {
                id: 5,
                type: 'equipment',
                title: 'Installed new LED lights',
                description: 'Upgraded lighting system for better growth',
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
                icon: 'fas fa-lightbulb',
                color: 'purple'
            }
        ];
        
        this.renderActivities();
    }

    renderActivities() {
        const timeline = document.querySelector('.timeline');
        if (!timeline) return;
        
        timeline.innerHTML = '';
        
        this.activities.forEach(activity => {
            const item = this.createActivityItem(activity);
            timeline.appendChild(item);
        });
    }

    createActivityItem(activity) {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        
        const timeAgo = this.getTimeAgo(activity.timestamp);
        
        item.innerHTML = `
            <div class="timeline-marker ${activity.color}">
                <i class="${activity.icon}"></i>
            </div>
            <div class="timeline-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
                <span class="timeline-time">${timeAgo}</span>
            </div>
        `;
        
        return item;
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (minutes < 60) {
            return `${minutes} minutes ago`;
        } else if (hours < 24) {
            return `${hours} hours ago`;
        } else {
            return `${days} days ago`;
        }
    }

    loadAchievements() {
        // Mock achievement data
        this.achievements = [
            {
                id: 1,
                title: 'First Harvest',
                description: 'Successfully harvested your first batch of algae',
                icon: 'fas fa-seedling',
                unlocked: true,
                unlockedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
            },
            {
                id: 2,
                title: 'Green Thumb',
                description: 'Maintained healthy algae for 7 consecutive days',
                icon: 'fas fa-leaf',
                unlocked: true,
                unlockedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
            },
            {
                id: 3,
                title: 'Eco Warrior',
                description: 'Captured 100 kg of CO₂',
                icon: 'fas fa-globe',
                unlocked: false,
                progress: 75
            },
            {
                id: 4,
                title: 'Business Owner',
                description: 'Earned ₹10,000 from algae sales',
                icon: 'fas fa-rupee-sign',
                unlocked: false,
                progress: 60
            }
        ];
        
        this.renderAchievements();
    }

    renderAchievements() {
        const achievementsContainer = document.querySelector('.achievements-section');
        if (!achievementsContainer) return;
        
        achievementsContainer.innerHTML = `
            <h3>Achievements & Badges</h3>
            <div class="achievements-grid">
                ${this.achievements.map(achievement => this.createAchievementCard(achievement)).join('')}
            </div>
        `;
    }

    createAchievementCard(achievement) {
        const progressBar = achievement.unlocked ? '' : `
            <div class="achievement-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${achievement.progress}%"></div>
                </div>
                <span class="progress-text">${achievement.progress}%</span>
            </div>
        `;
        
        return `
            <div class="achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">
                    <i class="${achievement.icon}"></i>
                </div>
                <div class="achievement-content">
                    <h4>${achievement.title}</h4>
                    <p>${achievement.description}</p>
                    ${progressBar}
                </div>
            </div>
        `;
    }

    loadRecommendations() {
        // Mock recommendations based on user profile
        const recommendations = this.getRecommendations();
        this.renderRecommendations(recommendations);
    }

    getRecommendations() {
        if (!this.userProfile) return [];
        
        const baseRecommendations = [
            {
                type: 'tip',
                title: 'Optimize Your Harvesting Schedule',
                description: 'Harvest every 3-4 days for maximum yield',
                icon: 'fas fa-calendar-alt',
                action: 'Learn More'
            },
            {
                type: 'equipment',
                title: 'Upgrade to LED Grow Lights',
                description: 'Increase growth rate by 30% with proper lighting',
                icon: 'fas fa-lightbulb',
                action: 'View Products'
            },
            {
                type: 'market',
                title: 'Premium Quality Algae in Demand',
                description: 'Current market rate: ₹90/kg for premium quality',
                icon: 'fas fa-chart-line',
                action: 'Check Prices'
            }
        ];
        
        // Filter based on user role and stats
        return baseRecommendations.filter(rec => {
            if (rec.type === 'equipment' && this.stats.algaeHarvested < 20) {
                return false; // Don't recommend equipment upgrades for beginners
            }
            return true;
        });
    }

    renderRecommendations(recommendations) {
        const recommendationsContainer = document.querySelector('.recommendations-section');
        if (!recommendationsContainer) return;
        
        recommendationsContainer.innerHTML = `
            <h3>AI-Powered Recommendations</h3>
            <div class="recommendations-grid">
                ${recommendations.map(rec => this.createRecommendationCard(rec)).join('')}
            </div>
        `;
    }

    createRecommendationCard(recommendation) {
        return `
            <div class="recommendation-card">
                <div class="recommendation-icon">
                    <i class="${recommendation.icon}"></i>
                </div>
                <div class="recommendation-content">
                    <h4>${recommendation.title}</h4>
                    <p>${recommendation.description}</p>
                    <button class="btn-recommendation">${recommendation.action}</button>
                </div>
            </div>
        `;
    }

    handleQuickAction(action) {
        switch (action) {
            case 'log-harvest':
                this.showLogHarvestModal();
                break;
            case 'check-weather':
                this.showWeatherInfo();
                break;
            case 'schedule-pickup':
                this.schedulePickup();
                break;
            case 'view-guides':
                this.showFarmingGuides();
                break;
            default:
                this.showNotification(`Quick action: ${action}`, 'info');
        }
    }

    showLogHarvestModal() {
        const modal = document.createElement('div');
        modal.className = 'harvest-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.closest('.harvest-modal').remove()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="this.closest('.harvest-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
                
                <h2>Log Harvest</h2>
                
                <form class="harvest-form">
                    <div class="form-group">
                        <label for="harvest-amount">Amount (kg)</label>
                        <input type="number" id="harvest-amount" min="0" step="0.1" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="harvest-quality">Quality</label>
                        <select id="harvest-quality" required>
                            <option value="basic">Basic Quality</option>
                            <option value="premium">Premium Quality</option>
                            <option value="organic">Organic Certified</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="harvest-notes">Notes (optional)</label>
                        <textarea id="harvest-notes" placeholder="Any additional notes about this harvest..."></textarea>
                    </div>
                    
                    <div class="form-actions">
                        <button type="button" class="btn-cancel" onclick="this.closest('.harvest-modal').remove()">
                            Cancel
                        </button>
                        <button type="submit" class="btn-submit">
                            Log Harvest
                        </button>
                    </div>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add form submission handler
        modal.querySelector('.harvest-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.logHarvest(modal);
        });
    }

    logHarvest(modal) {
        const amount = parseFloat(modal.querySelector('#harvest-amount').value);
        const quality = modal.querySelector('#harvest-quality').value;
        const notes = modal.querySelector('#harvest-notes').value;
        
        // Update stats
        this.stats.algaeHarvested += amount;
        
        // Calculate earnings based on quality
        const rates = {
            basic: 60,
            premium: 90,
            organic: 120
        };
        
        const earnings = amount * rates[quality];
        this.stats.earnings += earnings;
        
        // Calculate CO2 captured (1 kg algae = 1.8 kg CO2)
        const co2Captured = amount * 1.8;
        this.stats.co2Captured += co2Captured;
        
        // Add to activities
        this.activities.unshift({
            id: Date.now(),
            type: 'harvest',
            title: `Harvested ${amount} kg algae (${quality})`,
            description: notes || `Earned ₹${earnings.toLocaleString()}`,
            timestamp: new Date(),
            icon: 'fas fa-seedling',
            color: 'green'
        });
        
        // Update display
        this.updateStatsDisplay();
        this.updateProgressBars();
        this.renderActivities();
        
        // Save to localStorage
        this.saveStats();
        
        // Close modal
        modal.remove();
        
        this.showNotification(`Harvest logged successfully! Earned ₹${earnings.toLocaleString()}`, 'success');
    }

    showWeatherInfo() {
        // Mock weather data
        const weather = {
            temperature: 28,
            humidity: 65,
            condition: 'Partly Cloudy',
            recommendation: 'Good conditions for algae growth. Consider increasing water circulation.'
        };
        
        this.showNotification(`Weather: ${weather.condition}, ${weather.temperature}°C. ${weather.recommendation}`, 'info');
    }

    schedulePickup() {
        this.showNotification('Redirecting to collection hubs...', 'info');
        // In a real app, this would navigate to the hubs page
        if (window.app) {
            window.app.navigateToPage('hubs');
        }
    }

    showFarmingGuides() {
        this.showNotification('Opening farming guides...', 'info');
        // In a real app, this would open a guides section
    }

    saveStats() {
        const statsData = {
            ...this.stats,
            lastUpdated: new Date().toISOString()
        };
        
        localStorage.setItem('algonova_stats', JSON.stringify(statsData));
    }

    loadStats() {
        const savedStats = localStorage.getItem('algonova_stats');
        if (savedStats) {
            const statsData = JSON.parse(savedStats);
            this.stats = { ...this.stats, ...statsData };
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

// Initialize dashboard manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboardManager = new DashboardManager();
});

// Add CSS for dashboard-specific elements
const dashboardStyle = document.createElement('style');
dashboardStyle.textContent = `
    .timeline-marker {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1rem;
        position: absolute;
        left: -20px;
        top: 8px;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    .timeline-marker.green {
        background: var(--primary-green);
    }
    
    .timeline-marker.blue {
        background: var(--secondary-blue);
    }
    
    .timeline-marker.yellow {
        background: var(--accent-yellow);
    }
    
    .timeline-marker.purple {
        background: #8b5cf6;
    }
    
    .timeline-time {
        font-size: 0.75rem;
        color: var(--gray-500);
        margin-top: 0.25rem;
    }
    
    .achievements-section {
        margin-top: 2rem;
    }
    
    .achievements-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
        margin-top: 1rem;
    }
    
    .achievement-card {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: white;
        border-radius: 0.75rem;
        box-shadow: var(--shadow-md);
        transition: var(--transition-normal);
    }
    
    .achievement-card.unlocked {
        border-left: 4px solid var(--primary-green);
    }
    
    .achievement-card.locked {
        opacity: 0.6;
        border-left: 4px solid var(--gray-300);
    }
    
    .achievement-icon {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
    }
    
    .achievement-card.unlocked .achievement-icon {
        background: var(--primary-green);
        color: white;
    }
    
    .achievement-card.locked .achievement-icon {
        background: var(--gray-300);
        color: var(--gray-500);
    }
    
    .achievement-content h4 {
        font-size: 1rem;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 0.25rem;
    }
    
    .achievement-content p {
        font-size: 0.875rem;
        color: var(--gray-600);
        margin-bottom: 0.5rem;
    }
    
    .achievement-progress {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .progress-bar {
        flex: 1;
        height: 6px;
        background: var(--gray-200);
        border-radius: 3px;
        overflow: hidden;
    }
    
    .progress-fill {
        height: 100%;
        background: var(--primary-green);
        transition: width 0.3s ease;
    }
    
    .progress-text {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--gray-600);
    }
    
    .recommendations-section {
        margin-top: 2rem;
    }
    
    .recommendations-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1rem;
        margin-top: 1rem;
    }
    
    .recommendation-card {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.5rem;
        background: white;
        border-radius: 0.75rem;
        box-shadow: var(--shadow-md);
        transition: var(--transition-normal);
    }
    
    .recommendation-card:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
    }
    
    .recommendation-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--primary-green);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
    }
    
    .recommendation-content h4 {
        font-size: 1.125rem;
        font-weight: 600;
        color: var(--gray-800);
        margin-bottom: 0.5rem;
    }
    
    .recommendation-content p {
        font-size: 0.875rem;
        color: var(--gray-600);
        margin-bottom: 1rem;
        line-height: 1.5;
    }
    
    .btn-recommendation {
        padding: 0.5rem 1rem;
        background: var(--primary-green);
        color: white;
        border: none;
        border-radius: 0.375rem;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition-fast);
    }
    
    .btn-recommendation:hover {
        background: var(--primary-green-dark);
    }
    
    .harvest-modal {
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
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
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
    
    .harvest-form {
        padding: 2rem;
    }
    
    .harvest-form h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--gray-800);
        margin-bottom: 1.5rem;
    }
    
    .form-group {
        margin-bottom: 1.5rem;
    }
    
    .form-group label {
        display: block;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--gray-700);
        margin-bottom: 0.5rem;
    }
    
    .form-group input,
    .form-group select,
    .form-group textarea {
        width: 100%;
        padding: 0.75rem;
        border: 2px solid var(--gray-300);
        border-radius: 0.5rem;
        font-size: 1rem;
        transition: var(--transition-fast);
    }
    
    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
        outline: none;
        border-color: var(--primary-green);
    }
    
    .form-group textarea {
        resize: vertical;
        min-height: 80px;
    }
    
    .form-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
    }
    
    .btn-cancel {
        padding: 0.75rem 1.5rem;
        background: var(--gray-100);
        color: var(--gray-700);
        border: 2px solid var(--gray-300);
        border-radius: 0.5rem;
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition-fast);
    }
    
    .btn-cancel:hover {
        background: var(--gray-200);
    }
    
    .btn-submit {
        padding: 0.75rem 1.5rem;
        background: var(--primary-green);
        color: white;
        border: none;
        border-radius: 0.5rem;
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition: var(--transition-fast);
    }
    
    .btn-submit:hover {
        background: var(--primary-green-dark);
    }
    
    @media (max-width: 768px) {
        .achievements-grid,
        .recommendations-grid {
            grid-template-columns: 1fr;
        }
        
        .form-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(dashboardStyle);


