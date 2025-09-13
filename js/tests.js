// Test suite for Algonova platform
class TestSuite {
    constructor() {
        this.tests = [];
        this.results = [];
        this.passed = 0;
        this.failed = 0;
        
        this.init();
    }

    init() {
        this.setupTests();
        this.runTests();
    }

    setupTests() {
        // Core functionality tests
        this.addTest('App Initialization', () => this.testAppInitialization());
        this.addTest('Language Selection', () => this.testLanguageSelection());
        this.addTest('Role Selection', () => this.testRoleSelection());
        this.addTest('Navigation', () => this.testNavigation());
        this.addTest('Dashboard Loading', () => this.testDashboardLoading());
        this.addTest('Shop Functionality', () => this.testShopFunctionality());
        this.addTest('Hubs Loading', () => this.testHubsLoading());
        this.addTest('Flamingo Assistant', () => this.testFlamingoAssistant());
        this.addTest('Offline Functionality', () => this.testOfflineFunctionality());
        this.addTest('Data Persistence', () => this.testDataPersistence());
        this.addTest('Responsive Design', () => this.testResponsiveDesign());
        this.addTest('Accessibility', () => this.testAccessibility());
        this.addTest('Performance', () => this.testPerformance());
    }

    addTest(name, testFunction) {
        this.tests.push({ name, testFunction });
    }

    async runTests() {
        console.log('🧪 Starting Algonova Test Suite...\n');
        
        for (const test of this.tests) {
            try {
                const result = await this.runSingleTest(test);
                this.results.push(result);
                
                if (result.passed) {
                    this.passed++;
                    console.log(`✅ ${test.name}`);
                } else {
                    this.failed++;
                    console.log(`❌ ${test.name}: ${result.error}`);
                }
            } catch (error) {
                this.failed++;
                this.results.push({
                    name: test.name,
                    passed: false,
                    error: error.message
                });
                console.log(`❌ ${test.name}: ${error.message}`);
            }
        }
        
        this.generateReport();
    }

    async runSingleTest(test) {
        const startTime = performance.now();
        
        try {
            await test.testFunction();
            const endTime = performance.now();
            
            return {
                name: test.name,
                passed: true,
                duration: endTime - startTime
            };
        } catch (error) {
            const endTime = performance.now();
            
            return {
                name: test.name,
                passed: false,
                error: error.message,
                duration: endTime - startTime
            };
        }
    }

    // Test implementations
    testAppInitialization() {
        if (!window.app) {
            throw new Error('App not initialized');
        }
        
        if (!document.getElementById('app')) {
            throw new Error('App container not found');
        }
        
        if (!document.getElementById('loading-screen')) {
            throw new Error('Loading screen not found');
        }
    }

    testLanguageSelection() {
        const languageButtons = document.querySelectorAll('.language-btn');
        if (languageButtons.length === 0) {
            throw new Error('Language selection buttons not found');
        }
        
        // Test language switching
        const firstButton = languageButtons[0];
        if (!firstButton.dataset.lang) {
            throw new Error('Language buttons missing data-lang attribute');
        }
    }

    testRoleSelection() {
        const roleCards = document.querySelectorAll('.role-card');
        if (roleCards.length === 0) {
            throw new Error('Role selection cards not found');
        }
        
        // Test role selection
        const firstCard = roleCards[0];
        if (!firstCard.dataset.role) {
            throw new Error('Role cards missing data-role attribute');
        }
    }

    testNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        if (navItems.length === 0) {
            throw new Error('Navigation items not found');
        }
        
        // Test navigation functionality
        const dashboardNav = document.querySelector('[data-page="dashboard"]');
        if (!dashboardNav) {
            throw new Error('Dashboard navigation not found');
        }
    }

    testDashboardLoading() {
        const dashboardPage = document.getElementById('dashboard-page');
        if (!dashboardPage) {
            throw new Error('Dashboard page not found');
        }
        
        const progressCards = dashboardPage.querySelectorAll('.progress-card');
        if (progressCards.length === 0) {
            throw new Error('Progress cards not found');
        }
        
        const actionButtons = dashboardPage.querySelectorAll('.action-btn');
        if (actionButtons.length === 0) {
            throw new Error('Action buttons not found');
        }
    }

    testShopFunctionality() {
        const shopPage = document.getElementById('shop-page');
        if (!shopPage) {
            throw new Error('Shop page not found');
        }
        
        const productsGrid = document.getElementById('products-grid');
        if (!productsGrid) {
            throw new Error('Products grid not found');
        }
        
        const filterButtons = document.querySelectorAll('.filter-btn');
        if (filterButtons.length === 0) {
            throw new Error('Filter buttons not found');
        }
    }

    testHubsLoading() {
        const hubsPage = document.getElementById('hubs-page');
        if (!hubsPage) {
            throw new Error('Hubs page not found');
        }
        
        const hubsList = document.getElementById('hubs-list');
        if (!hubsList) {
            throw new Error('Hubs list not found');
        }
        
        const mapContainer = document.getElementById('map');
        if (!mapContainer) {
            throw new Error('Map container not found');
        }
    }

    testFlamingoAssistant() {
        const flamingoAssistant = document.getElementById('flamingo-assistant');
        if (!flamingoAssistant) {
            throw new Error('Flamingo assistant not found');
        }
        
        const flamingoInput = document.getElementById('flamingo-input');
        if (!flamingoInput) {
            throw new Error('Flamingo input not found');
        }
        
        const sendButton = document.getElementById('send-message');
        if (!sendButton) {
            throw new Error('Send message button not found');
        }
    }

    testOfflineFunctionality() {
        if (!window.offlineManager) {
            throw new Error('Offline manager not initialized');
        }
        
        // Test offline data loading
        const offlineData = window.offlineManager.getOfflineData('products');
        if (!offlineData) {
            throw new Error('Offline data not available');
        }
    }

    testDataPersistence() {
        // Test localStorage functionality
        const testKey = 'algonova_test';
        const testValue = 'test_value';
        
        localStorage.setItem(testKey, testValue);
        const retrievedValue = localStorage.getItem(testKey);
        
        if (retrievedValue !== testValue) {
            throw new Error('Data persistence not working');
        }
        
        localStorage.removeItem(testKey);
    }

    testResponsiveDesign() {
        // Test if responsive classes are present
        const responsiveElements = document.querySelectorAll('.grid, .flex, .hidden, .md\\:block, .lg\\:grid-cols-3');
        if (responsiveElements.length === 0) {
            throw new Error('Responsive design classes not found');
        }
        
        // Test viewport meta tag
        const viewportMeta = document.querySelector('meta[name="viewport"]');
        if (!viewportMeta) {
            throw new Error('Viewport meta tag not found');
        }
    }

    testAccessibility() {
        // Test for alt attributes on images
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.alt && !img.getAttribute('aria-label')) {
                throw new Error(`Image missing alt attribute: ${img.src}`);
            }
        });
        
        // Test for proper heading hierarchy
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
        if (headings.length === 0) {
            throw new Error('No headings found');
        }
        
        // Test for form labels
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            const id = input.id;
            if (id) {
                const label = document.querySelector(`label[for="${id}"]`);
                if (!label && !input.getAttribute('aria-label')) {
                    throw new Error(`Input missing label: ${id}`);
                }
            }
        });
    }

    testPerformance() {
        // Test page load performance
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        if (loadTime > 5000) { // 5 seconds
            throw new Error(`Page load time too slow: ${loadTime}ms`);
        }
        
        // Test for large DOM
        const domSize = document.querySelectorAll('*').length;
        if (domSize > 1000) {
            throw new Error(`DOM size too large: ${domSize} elements`);
        }
        
        // Test for memory usage
        if (performance.memory) {
            const memoryUsage = performance.memory.usedJSHeapSize / 1024 / 1024; // MB
            if (memoryUsage > 50) { // 50MB
                throw new Error(`Memory usage too high: ${memoryUsage.toFixed(2)}MB`);
            }
        }
    }

    generateReport() {
        const total = this.passed + this.failed;
        const passRate = ((this.passed / total) * 100).toFixed(1);
        
        console.log('\n📊 Test Results Summary:');
        console.log('========================');
        console.log(`Total Tests: ${total}`);
        console.log(`Passed: ${this.passed} ✅`);
        console.log(`Failed: ${this.failed} ❌`);
        console.log(`Pass Rate: ${passRate}%`);
        
        if (this.failed > 0) {
            console.log('\n❌ Failed Tests:');
            this.results
                .filter(result => !result.passed)
                .forEach(result => {
                    console.log(`  - ${result.name}: ${result.error}`);
                });
        }
        
        // Performance summary
        const avgDuration = this.results.reduce((sum, result) => sum + result.duration, 0) / total;
        console.log(`\n⏱️  Average Test Duration: ${avgDuration.toFixed(2)}ms`);
        
        // Store results for external access
        window.testResults = {
            total,
            passed: this.passed,
            failed: this.failed,
            passRate: parseFloat(passRate),
            results: this.results,
            avgDuration
        };
        
        return window.testResults;
    }

    // Utility methods for manual testing
    runSpecificTest(testName) {
        const test = this.tests.find(t => t.name === testName);
        if (!test) {
            throw new Error(`Test not found: ${testName}`);
        }
        
        return this.runSingleTest(test);
    }

    runPerformanceTest() {
        const startTime = performance.now();
        
        // Simulate heavy operations
        for (let i = 0; i < 1000; i++) {
            document.createElement('div');
        }
        
        const endTime = performance.now();
        const duration = endTime - startTime;
        
        console.log(`Performance test completed in ${duration.toFixed(2)}ms`);
        return duration;
    }

    runMemoryTest() {
        if (!performance.memory) {
            console.log('Memory API not available');
            return null;
        }
        
        const memory = {
            used: performance.memory.usedJSHeapSize / 1024 / 1024,
            total: performance.memory.totalJSHeapSize / 1024 / 1024,
            limit: performance.memory.jsHeapSizeLimit / 1024 / 1024
        };
        
        console.log('Memory Usage:', memory);
        return memory;
    }
}

// Auto-run tests when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only run tests in development mode
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.testSuite = new TestSuite();
    }
});

// Export for manual testing
window.TestSuite = TestSuite;

