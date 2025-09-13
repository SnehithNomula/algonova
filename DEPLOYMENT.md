# Algonova Deployment Guide

This guide covers deploying the Algonova platform to various hosting environments.

## 🚀 Quick Start

### Local Development
1. Clone the repository
2. Open `index.html` in a web browser
3. No build process required - runs entirely in the browser

### Production Deployment
1. Upload all files to your web server
2. Ensure proper MIME types are configured
3. Set up HTTPS for PWA functionality
4. Configure service worker caching

## 📁 File Structure

```
Algonova/
├── index.html              # Main application
├── css/                    # Stylesheets
├── js/                     # JavaScript modules
├── data/                   # JSON data files
├── sw.js                   # Service worker
├── README.md              # Documentation
└── DEPLOYMENT.md          # This file
```

## 🌐 Hosting Options

### Static Hosting (Recommended)

#### Netlify
1. Connect your GitHub repository
2. Set build command: `echo "No build required"`
3. Set publish directory: `.`
4. Deploy automatically on push

#### Vercel
1. Import project from GitHub
2. Set framework preset to "Other"
3. Deploy with zero configuration

#### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Select source branch (usually `main`)
3. Access via `https://username.github.io/repository-name`

#### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Traditional Web Hosting

#### Apache (.htaccess)
```apache
# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
```

#### Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/algonova;
    index index.html;

    # Enable gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Cache static assets
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";
    add_header Referrer-Policy "strict-origin-when-cross-origin";

    # Handle SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file for configuration:

```env
# API Configuration
API_BASE_URL=https://api.algonova.com
ANALYTICS_ID=your-analytics-id

# Feature Flags
ENABLE_ANALYTICS=true
ENABLE_OFFLINE_MODE=true
ENABLE_VOICE_COMMANDS=true

# Third-party Services
GOOGLE_MAPS_API_KEY=your-maps-api-key
FIREBASE_CONFIG=your-firebase-config
```

### Service Worker Configuration
Update `sw.js` for your domain:

```javascript
const CACHE_NAME = 'algonova-v1';
const urlsToCache = [
    '/',
    '/index.html',
    // Add your domain-specific URLs
];
```

## 📱 PWA Configuration

### Manifest File
Create `manifest.json`:

```json
{
    "name": "Algonova - Sustainable Algae Farming",
    "short_name": "Algonova",
    "description": "Revolutionary algae farming platform for India",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#10b981",
    "orientation": "portrait-primary",
    "icons": [
        {
            "src": "/icon-192x192.png",
            "sizes": "192x192",
            "type": "image/png"
        },
        {
            "src": "/icon-512x512.png",
            "sizes": "512x512",
            "type": "image/png"
        }
    ],
    "categories": ["agriculture", "sustainability", "business"],
    "lang": "en",
    "dir": "ltr"
}
```

### Add to HTML
```html
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#10b981">
```

## 🔒 Security Considerations

### HTTPS
- Required for PWA functionality
- Required for geolocation API
- Required for service worker
- Use Let's Encrypt for free SSL certificates

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" content="
    default-src 'self';
    script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com;
    font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com;
    img-src 'self' data: https:;
    connect-src 'self' https://api.algonova.com;
">
```

### Security Headers
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin

## 📊 Performance Optimization

### Image Optimization
- Use WebP format for images
- Implement lazy loading
- Provide multiple sizes for responsive images

### Code Splitting
- Load JavaScript modules on demand
- Implement route-based code splitting
- Use dynamic imports for heavy features

### Caching Strategy
- Cache static assets for 1 year
- Cache API responses for 1 hour
- Implement stale-while-revalidate for dynamic content

## 🌍 CDN Configuration

### Cloudflare
1. Add your domain to Cloudflare
2. Enable Auto Minify (HTML, CSS, JS)
3. Enable Brotli compression
4. Configure caching rules
5. Enable Rocket Loader for faster JS execution

### AWS CloudFront
```json
{
    "CacheBehaviors": {
        "PathPattern": "*.css,*.js,*.png,*.jpg,*.jpeg,*.gif,*.ico,*.svg",
        "TargetOriginId": "S3-Origin",
        "ViewerProtocolPolicy": "redirect-to-https",
        "MinTTL": 0,
        "DefaultTTL": 31536000,
        "MaxTTL": 31536000
    }
}
```

## 📈 Monitoring & Analytics

### Google Analytics
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking
```javascript
// Sentry integration
import * as Sentry from "@sentry/browser";

Sentry.init({
    dsn: "YOUR_SENTRY_DSN",
    environment: "production"
});
```

### Performance Monitoring
```javascript
// Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 🧪 Testing

### Automated Testing
```bash
# Run test suite
npm test

# Run specific tests
npm test -- --grep "Dashboard"

# Generate coverage report
npm run test:coverage
```

### Manual Testing Checklist
- [ ] All pages load correctly
- [ ] Language switching works
- [ ] Role selection functions
- [ ] Navigation between pages
- [ ] Offline functionality
- [ ] Voice commands
- [ ] Mobile responsiveness
- [ ] PWA installation
- [ ] Data persistence

## 🚀 Deployment Checklist

### Pre-deployment
- [ ] Test all functionality
- [ ] Optimize images and assets
- [ ] Minify CSS and JavaScript
- [ ] Configure service worker
- [ ] Set up analytics
- [ ] Test on multiple devices
- [ ] Validate HTML/CSS
- [ ] Check accessibility

### Post-deployment
- [ ] Verify HTTPS is working
- [ ] Test PWA installation
- [ ] Check analytics tracking
- [ ] Monitor error logs
- [ ] Test offline functionality
- [ ] Verify all features work
- [ ] Check performance metrics

## 🔄 Continuous Deployment

### GitHub Actions
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: '.'
        production-branch: main
        github-token: ${{ secrets.GITHUB_TOKEN }}
        deploy-message: "Deploy from GitHub Actions"
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Automated Testing
```yaml
name: Test Suite

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    - name: Install dependencies
      run: npm install
    - name: Run tests
      run: npm test
    - name: Run Lighthouse CI
      run: npm run lighthouse
```

## 📞 Support

For deployment issues:
1. Check the browser console for errors
2. Verify all files are uploaded correctly
3. Check server configuration
4. Test on different devices/browsers
5. Review the troubleshooting section

## 🔧 Troubleshooting

### Common Issues

**Service Worker not working**
- Ensure HTTPS is enabled
- Check browser console for errors
- Verify service worker file is accessible

**PWA not installable**
- Check manifest.json is valid
- Ensure all required icons are present
- Verify HTTPS and service worker

**Offline functionality not working**
- Check service worker registration
- Verify cache strategy
- Test network conditions

**Performance issues**
- Enable compression
- Optimize images
- Minify assets
- Use CDN

---

**Happy Deploying! 🚀**

*For more help, check the main README.md or open an issue on GitHub.*

