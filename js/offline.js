// Offline functionality and data synchronization
class OfflineManager {
    constructor() {
        this.isOnline = navigator.onLine;
        this.syncQueue = [];
        this.lastSync = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadOfflineData();
        this.setupServiceWorker();
    }

    setupEventListeners() {
        window.addEventListener('online', () => {
            this.isOnline = true;
            this.showNotification('You are back online! Syncing data...', 'success');
            this.syncData();
        });

        window.addEventListener('offline', () => {
            this.isOnline = false;
            this.showNotification('You are offline. Some features may be limited.', 'warning');
        });

        // Listen for data changes that need syncing
        document.addEventListener('dataChanged', (e) => {
            this.queueForSync(e.detail);
        });
    }

    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        }
    }

    loadOfflineData() {
        // Load essential data for offline use
        this.cacheEssentialData();
        this.loadUserPreferences();
    }

    cacheEssentialData() {
        const essentialData = {
            products: this.loadJSONData('products'),
            hubs: this.loadJSONData('hubs'),
            languages: this.loadJSONData('languages'),
            roles: this.loadJSONData('roles')
        };

        localStorage.setItem('algonova_offline_cache', JSON.stringify({
            data: essentialData,
            timestamp: new Date().toISOString()
        }));
    }

    loadJSONData(filename) {
        // In a real app, this would fetch from the server
        // For now, we'll use the data from our JSON files
        try {
            const data = localStorage.getItem(`algonova_${filename}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error loading ${filename}:`, error);
            return null;
        }
    }

    loadUserPreferences() {
        const preferences = {
            language: localStorage.getItem('algonova_language') || 'en',
            profile: JSON.parse(localStorage.getItem('algonova_profile') || '{}'),
            settings: JSON.parse(localStorage.getItem('algonova_settings') || '{}')
        };

        return preferences;
    }

    queueForSync(data) {
        this.syncQueue.push({
            ...data,
            timestamp: new Date().toISOString(),
            id: this.generateId()
        });

        this.saveSyncQueue();
        
        if (this.isOnline) {
            this.syncData();
        }
    }

    syncData() {
        if (!this.isOnline || this.syncQueue.length === 0) return;

        this.showNotification('Syncing data...', 'info');

        // Simulate API calls for data synchronization
        this.syncQueue.forEach(item => {
            this.syncItem(item);
        });

        this.syncQueue = [];
        this.saveSyncQueue();
        this.lastSync = new Date().toISOString();
        
        this.showNotification('Data synced successfully!', 'success');
    }

    syncItem(item) {
        // In a real app, this would make actual API calls
        console.log('Syncing item:', item);
        
        // Simulate network delay
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({ success: true, id: item.id });
            }, 1000);
        });
    }

    saveSyncQueue() {
        localStorage.setItem('algonova_sync_queue', JSON.stringify(this.syncQueue));
    }

    loadSyncQueue() {
        const queue = localStorage.getItem('algonova_sync_queue');
        return queue ? JSON.parse(queue) : [];
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Offline data access methods
    getOfflineData(type) {
        const cache = localStorage.getItem('algonova_offline_cache');
        if (cache) {
            const { data } = JSON.parse(cache);
            return data[type];
        }
        return null;
    }

    // Check if data is stale and needs refresh
    isDataStale(maxAge = 24 * 60 * 60 * 1000) { // 24 hours default
        const cache = localStorage.getItem('algonova_offline_cache');
        if (!cache) return true;

        const { timestamp } = JSON.parse(cache);
        const age = new Date() - new Date(timestamp);
        return age > maxAge;
    }

    // Force refresh of offline data
    refreshOfflineData() {
        if (this.isOnline) {
            this.cacheEssentialData();
            this.showNotification('Offline data refreshed', 'success');
        } else {
            this.showNotification('Cannot refresh data while offline', 'warning');
        }
    }

    // Get sync status
    getSyncStatus() {
        return {
            isOnline: this.isOnline,
            pendingSync: this.syncQueue.length,
            lastSync: this.lastSync,
            dataStale: this.isDataStale()
        };
    }

    showNotification(message, type) {
        if (window.app && window.app.showNotification) {
            window.app.showNotification(message, type);
        } else {
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }
}

// Initialize offline manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.offlineManager = new OfflineManager();
});

