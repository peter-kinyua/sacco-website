// API Configuration
// Update this file with your production backend URL after deployment

const API_CONFIG = {
    // Development
    development: 'http://localhost:3000/api',
    
    // Production - UPDATE THIS after deploying backend to Render
    production: 'https://YOUR_BACKEND_URL.onrender.com/api'
};

// Auto-detect environment
const isLocalhost = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1' ||
                    window.location.hostname === '';

const API_URL = isLocalhost ? API_CONFIG.development : API_CONFIG.production;

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_URL, API_CONFIG };
}
