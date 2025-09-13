// Analytics and reporting system
class AnalyticsManager {
    constructor() {
        this.events = [];
        this.userMetrics = {};
        this.sessionStart = new Date();
        this.pageViews = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.trackPageView('landing');
        this.startSession();
    }

    setupEventListeners() {
        // Track user interactions
        document.addEventListener('click', (e) => {
            this.trackEvent('click', {
                element: e.target.tagName,
                className: e.target.className,
                id: e.target.id,
                text: e.target.textContent?.substring(0, 50)
            });
        });

        // Track form submissions
        document.addEventListener('submit', (e) => {
            this.trackEvent('form_submit', {
                formId: e.target.id,
                formClass: e.target.className
            });
        });

        // Track page navigation
        window.addEventListener('popstate', () => {
            this.trackPageView(window.location.pathname);
        });

        // Track errors
        window.addEventListener('error', (e) => {
            this.trackEvent('error', {
                message: e.message,
                filename: e.filename,
                lineno: e.lineno,
                colno: e.colno
            });
        });
    }

    trackEvent(eventName, properties = {}) {
        const event = {
            name: eventName,
            properties: {
                ...properties,
                timestamp: new Date().toISOString(),
                sessionId: this.getSessionId(),
                userId: this.getUserId(),
                userAgent: navigator.userAgent,
                language: navigator.language,
                platform: navigator.platform
            }
        };

        this.events.push(event);
        this.saveEvents();
        
        // Send to analytics service (in a real app)
        this.sendToAnalytics(event);
    }

    trackPageView(page) {
        const pageView = {
            page,
            timestamp: new Date().toISOString(),
            sessionId: this.getSessionId(),
            userId: this.getUserId(),
            referrer: document.referrer,
            url: window.location.href
        };

        this.pageViews[page] = (this.pageViews[page] || 0) + 1;
        this.trackEvent('page_view', pageView);
    }

    trackUserAction(action, details = {}) {
        this.trackEvent('user_action', {
            action,
            ...details
        });
    }

    trackPerformance(metric, value) {
        this.trackEvent('performance', {
            metric,
            value,
            timestamp: new Date().toISOString()
        });
    }

    trackBusinessMetric(metric, value, context = {}) {
        this.trackEvent('business_metric', {
            metric,
            value,
            context,
            timestamp: new Date().toISOString()
        });
    }

    // User behavior analytics
    trackAlgaeHarvest(amount, quality, location) {
        this.trackBusinessMetric('algae_harvested', amount, {
            quality,
            location,
            timestamp: new Date().toISOString()
        });
    }

    trackRevenue(amount, source, product) {
        this.trackBusinessMetric('revenue_generated', amount, {
            source,
            product,
            timestamp: new Date().toISOString()
        });
    }

    trackCO2Captured(amount, method) {
        this.trackBusinessMetric('co2_captured', amount, {
            method,
            timestamp: new Date().toISOString()
        });
    }

    trackProductPurchase(productId, quantity, price) {
        this.trackBusinessMetric('product_purchased', price, {
            productId,
            quantity,
            timestamp: new Date().toISOString()
        });
    }

    trackHubVisit(hubId, action) {
        this.trackBusinessMetric('hub_interaction', 1, {
            hubId,
            action,
            timestamp: new Date().toISOString()
        });
    }

    trackFlamingoInteraction(query, response, satisfaction) {
        this.trackBusinessMetric('ai_interaction', 1, {
            query: query.substring(0, 100),
            responseLength: response.length,
            satisfaction,
            timestamp: new Date().toISOString()
        });
    }

    // Session management
    startSession() {
        const sessionId = this.generateSessionId();
        localStorage.setItem('algonova_session_id', sessionId);
        this.trackEvent('session_start', {
            sessionId,
            timestamp: new Date().toISOString()
        });
    }

    endSession() {
        const sessionDuration = new Date() - this.sessionStart;
        this.trackEvent('session_end', {
            duration: sessionDuration,
            pageViews: Object.keys(this.pageViews).length,
            events: this.events.length,
            timestamp: new Date().toISOString()
        });
    }

    getSessionId() {
        return localStorage.getItem('algonova_session_id') || this.generateSessionId();
    }

    getUserId() {
        const profile = localStorage.getItem('algonova_profile');
        if (profile) {
            const userProfile = JSON.parse(profile);
            return userProfile.id || 'anonymous';
        }
        return 'anonymous';
    }

    generateSessionId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Data persistence
    saveEvents() {
        const recentEvents = this.events.slice(-100); // Keep only last 100 events
        localStorage.setItem('algonova_analytics', JSON.stringify(recentEvents));
    }

    loadEvents() {
        const events = localStorage.getItem('algonova_analytics');
        return events ? JSON.parse(events) : [];
    }

    // Analytics reporting
    generateReport() {
        const now = new Date();
        const last24Hours = new Date(now - 24 * 60 * 60 * 1000);
        
        const recentEvents = this.events.filter(event => 
            new Date(event.properties.timestamp) > last24Hours
        );

        const report = {
            period: '24 hours',
            totalEvents: recentEvents.length,
            uniqueUsers: this.getUniqueUsers(recentEvents),
            pageViews: this.getPageViewStats(recentEvents),
            userActions: this.getUserActionStats(recentEvents),
            businessMetrics: this.getBusinessMetrics(recentEvents),
            performance: this.getPerformanceMetrics(recentEvents),
            errors: this.getErrorStats(recentEvents),
            generatedAt: now.toISOString()
        };

        return report;
    }

    getUniqueUsers(events) {
        const userIds = new Set(events.map(event => event.properties.userId));
        return userIds.size;
    }

    getPageViewStats(events) {
        const pageViews = events.filter(event => event.name === 'page_view');
        const pageCounts = {};
        
        pageViews.forEach(event => {
            const page = event.properties.page;
            pageCounts[page] = (pageCounts[page] || 0) + 1;
        });

        return pageCounts;
    }

    getUserActionStats(events) {
        const userActions = events.filter(event => event.name === 'user_action');
        const actionCounts = {};
        
        userActions.forEach(event => {
            const action = event.properties.action;
            actionCounts[action] = (actionCounts[action] || 0) + 1;
        });

        return actionCounts;
    }

    getBusinessMetrics(events) {
        const businessEvents = events.filter(event => event.name === 'business_metric');
        const metrics = {};
        
        businessEvents.forEach(event => {
            const metric = event.properties.metric;
            if (!metrics[metric]) {
                metrics[metric] = {
                    count: 0,
                    totalValue: 0,
                    averageValue: 0
                };
            }
            
            metrics[metric].count++;
            metrics[metric].totalValue += event.properties.value;
            metrics[metric].averageValue = metrics[metric].totalValue / metrics[metric].count;
        });

        return metrics;
    }

    getPerformanceMetrics(events) {
        const perfEvents = events.filter(event => event.name === 'performance');
        const metrics = {};
        
        perfEvents.forEach(event => {
            const metric = event.properties.metric;
            if (!metrics[metric]) {
                metrics[metric] = [];
            }
            metrics[metric].push(event.properties.value);
        });

        // Calculate averages
        Object.keys(metrics).forEach(metric => {
            const values = metrics[metric];
            metrics[metric] = {
                average: values.reduce((a, b) => a + b, 0) / values.length,
                min: Math.min(...values),
                max: Math.max(...values),
                count: values.length
            };
        });

        return metrics;
    }

    getErrorStats(events) {
        const errorEvents = events.filter(event => event.name === 'error');
        return {
            totalErrors: errorEvents.length,
            errorTypes: errorEvents.reduce((acc, event) => {
                const message = event.properties.message;
                acc[message] = (acc[message] || 0) + 1;
                return acc;
            }, {})
        };
    }

    // Export data
    exportData(format = 'json') {
        const data = {
            events: this.events,
            pageViews: this.pageViews,
            userMetrics: this.userMetrics,
            report: this.generateReport()
        };

        if (format === 'json') {
            return JSON.stringify(data, null, 2);
        } else if (format === 'csv') {
            return this.convertToCSV(data.events);
        }

        return data;
    }

    convertToCSV(events) {
        if (events.length === 0) return '';
        
        const headers = Object.keys(events[0].properties);
        const csvContent = [
            'event_name,' + headers.join(','),
            ...events.map(event => 
                event.name + ',' + headers.map(header => 
                    `"${event.properties[header] || ''}"`
                ).join(',')
            )
        ].join('\n');

        return csvContent;
    }

    // Send to analytics service (mock implementation)
    sendToAnalytics(event) {
        // In a real app, this would send to Google Analytics, Mixpanel, etc.
        console.log('Analytics event:', event);
    }

    // Real-time dashboard data
    getRealtimeStats() {
        const now = new Date();
        const lastHour = new Date(now - 60 * 60 * 1000);
        
        const recentEvents = this.events.filter(event => 
            new Date(event.properties.timestamp) > lastHour
        );

        return {
            activeUsers: this.getUniqueUsers(recentEvents),
            eventsLastHour: recentEvents.length,
            topPages: this.getTopPages(recentEvents),
            topActions: this.getTopActions(recentEvents),
            businessMetrics: this.getBusinessMetrics(recentEvents)
        };
    }

    getTopPages(events) {
        const pageViews = events.filter(event => event.name === 'page_view');
        const pageCounts = {};
        
        pageViews.forEach(event => {
            const page = event.properties.page;
            pageCounts[page] = (pageCounts[page] || 0) + 1;
        });

        return Object.entries(pageCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([page, count]) => ({ page, count }));
    }

    getTopActions(events) {
        const userActions = events.filter(event => event.name === 'user_action');
        const actionCounts = {};
        
        userActions.forEach(event => {
            const action = event.properties.action;
            actionCounts[action] = (actionCounts[action] || 0) + 1;
        });

        return Object.entries(actionCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([action, count]) => ({ action, count }));
    }
}

// Initialize analytics when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.analytics = new AnalyticsManager();
    
    // Track page unload
    window.addEventListener('beforeunload', () => {
        window.analytics.endSession();
    });
});

