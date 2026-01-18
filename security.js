// Security Utilities for Ngao Yetu Sacco

// Simple encryption/decryption for localStorage (Base64 + XOR cipher)
const SecurityUtils = {
    secretKey: 'NgaoYetuSacco2026SecureKey',
    
    // XOR encryption
    encrypt: function(text) {
        const key = this.secretKey;
        let result = '';
        for (let i = 0; i < text.length; i++) {
            result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
        }
        return btoa(result); // Base64 encode
    },
    
    // XOR decryption
    decrypt: function(encrypted) {
        try {
            const decoded = atob(encrypted); // Base64 decode
            const key = this.secretKey;
            let result = '';
            for (let i = 0; i < decoded.length; i++) {
                result += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
            }
            return result;
        } catch (e) {
            return null;
        }
    },
    
    // Hash password using SHA-256 (browser native)
    hashPassword: async function(password) {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hash = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(hash))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    },
    
    // Sanitize input to prevent XSS
    sanitizeInput: function(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    },
    
    // Validate password strength
    validatePassword: function(password) {
        const minLength = 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        
        const errors = [];
        if (password.length < minLength) {
            errors.push('At least 8 characters');
        }
        if (!hasUpperCase) {
            errors.push('One uppercase letter');
        }
        if (!hasLowerCase) {
            errors.push('One lowercase letter');
        }
        if (!hasNumbers) {
            errors.push('One number');
        }
        if (!hasSpecialChar) {
            errors.push('One special character');
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors,
            strength: this.getPasswordStrength(password)
        };
    },
    
    // Get password strength
    getPasswordStrength: function(password) {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
        
        if (strength <= 2) return 'weak';
        if (strength <= 3) return 'medium';
        return 'strong';
    },
    
    // Secure storage methods
    secureSetItem: function(key, value) {
        const encrypted = this.encrypt(JSON.stringify(value));
        localStorage.setItem(key, encrypted);
    },
    
    secureGetItem: function(key) {
        const encrypted = localStorage.getItem(key);
        if (!encrypted) return null;
        const decrypted = this.decrypt(encrypted);
        if (!decrypted) return null;
        try {
            return JSON.parse(decrypted);
        } catch (e) {
            return null;
        }
    },
    
    // Login attempt tracking
    trackLoginAttempt: function(username, success) {
        const attempts = this.secureGetItem('loginAttempts') || {};
        const now = Date.now();
        
        if (!attempts[username]) {
            attempts[username] = { count: 0, lastAttempt: now, lockedUntil: null };
        }
        
        if (success) {
            // Reset on successful login
            delete attempts[username];
        } else {
            attempts[username].count++;
            attempts[username].lastAttempt = now;
            
            // Lock account after 5 failed attempts for 15 minutes
            if (attempts[username].count >= 5) {
                attempts[username].lockedUntil = now + (15 * 60 * 1000); // 15 minutes
            }
        }
        
        this.secureSetItem('loginAttempts', attempts);
        return attempts[username];
    },
    
    // Check if account is locked
    isAccountLocked: function(username) {
        const attempts = this.secureGetItem('loginAttempts') || {};
        if (!attempts[username]) return false;
        
        if (attempts[username].lockedUntil && Date.now() < attempts[username].lockedUntil) {
            const remainingMinutes = Math.ceil((attempts[username].lockedUntil - Date.now()) / 60000);
            return { locked: true, remainingMinutes };
        }
        
        // Unlock if time has passed
        if (attempts[username].lockedUntil && Date.now() >= attempts[username].lockedUntil) {
            delete attempts[username];
            this.secureSetItem('loginAttempts', attempts);
        }
        
        return { locked: false };
    },
    
    // Session management
    createSession: function(username) {
        const session = {
            username: username,
            loginTime: Date.now(),
            lastActivity: Date.now(),
            token: this.generateToken()
        };
        this.secureSetItem('adminSession', session);
        return session;
    },
    
    // Generate random token
    generateToken: function() {
        return Array.from(crypto.getRandomValues(new Uint8Array(32)))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    },
    
    // Update session activity
    updateActivity: function() {
        const session = this.secureGetItem('adminSession');
        if (session) {
            session.lastActivity = Date.now();
            this.secureSetItem('adminSession', session);
        }
    },
    
    // Check session validity
    isSessionValid: function() {
        const session = this.secureGetItem('adminSession');
        if (!session) return false;
        
        const now = Date.now();
        const sessionTimeout = 30 * 60 * 1000; // 30 minutes
        const inactivityTimeout = 15 * 60 * 1000; // 15 minutes of inactivity
        
        // Check total session time
        if (now - session.loginTime > sessionTimeout) {
            this.destroySession();
            return false;
        }
        
        // Check inactivity
        if (now - session.lastActivity > inactivityTimeout) {
            this.destroySession();
            return false;
        }
        
        return true;
    },
    
    // Destroy session
    destroySession: function() {
        localStorage.removeItem('adminSession');
        sessionStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('adminUsername');
    },
    
    // Validate URL to prevent open redirect
    validateURL: function(url) {
        try {
            const parsed = new URL(url, window.location.origin);
            return parsed.origin === window.location.origin;
        } catch (e) {
            return false;
        }
    },
    
    // Rate limiting for actions
    rateLimit: function(action, maxAttempts = 10, windowMs = 60000) {
        const limits = this.secureGetItem('rateLimits') || {};
        const now = Date.now();
        
        if (!limits[action]) {
            limits[action] = { attempts: [], windowStart: now };
        }
        
        // Remove old attempts outside the window
        limits[action].attempts = limits[action].attempts.filter(
            time => now - time < windowMs
        );
        
        // Check if limit exceeded
        if (limits[action].attempts.length >= maxAttempts) {
            return { allowed: false, resetIn: windowMs - (now - limits[action].attempts[0]) };
        }
        
        // Add new attempt
        limits[action].attempts.push(now);
        this.secureSetItem('rateLimits', limits);
        
        return { allowed: true };
    },
    
    // OTP Management
    generateOTP: function() {
        // Generate 6-digit OTP
        return Math.floor(100000 + Math.random() * 900000).toString();
    },
    
    // Store OTP with expiration (5 minutes)
    storeOTP: function(username, otp) {
        const otpData = {
            otp: otp,
            expiresAt: Date.now() + (5 * 60 * 1000), // 5 minutes
            attempts: 0
        };
        this.secureSetItem(`otp_${username}`, otpData);
    },
    
    // Verify OTP
    verifyOTP: function(username, enteredOTP) {
        const otpData = this.secureGetItem(`otp_${username}`);
        
        if (!otpData) {
            return { valid: false, error: 'No OTP found. Please request a new one.' };
        }
        
        // Check expiration
        if (Date.now() > otpData.expiresAt) {
            localStorage.removeItem(`otp_${username}`);
            return { valid: false, error: 'OTP expired. Please request a new one.' };
        }
        
        // Check attempts (max 3)
        if (otpData.attempts >= 3) {
            localStorage.removeItem(`otp_${username}`);
            return { valid: false, error: 'Too many failed attempts. Please request a new OTP.' };
        }
        
        // Verify OTP
        if (otpData.otp === enteredOTP) {
            localStorage.removeItem(`otp_${username}`);
            return { valid: true };
        } else {
            otpData.attempts++;
            this.secureSetItem(`otp_${username}`, otpData);
            const remaining = 3 - otpData.attempts;
            return { valid: false, error: `Invalid OTP. ${remaining} attempts remaining.` };
        }
    },
    
    // Send OTP via EmailJS (Free & Simple - No OAuth Required)
    sendOTP: async function(email, otp, username) {
        // EmailJS Configuration
        // Sign up at: https://www.emailjs.com/
        // Free tier: 200 emails/month
        
        const serviceID = 'service_uas1py7';
        const templateID = 'template_fak4put';
        const publicKey = '-RwY1OSxVMvsIhRUl'; // Get from EmailJS dashboard
        
        const templateParams = {
            to_email: email,
            to_name: username,
            otp_code: otp,
            expiry_time: '5 minutes',
            subject: 'Your Ngao Yetu Sacco Admin OTP Code'
        };
        
        try {
            // Check if EmailJS is loaded
            if (typeof emailjs === 'undefined') {
                console.warn('EmailJS not loaded. Using development mode.');
                console.log('OTP Email (Dev Mode):', { email, otp });
                console.log(`%c OTP for ${username}: ${otp}`, 'background: #0284c7; color: white; padding: 5px 10px; font-size: 16px; font-weight: bold;');
                return { success: true, devMode: true };
            }
            
            // Initialize EmailJS with public key (required)
            emailjs.init(publicKey);
            
            // Send email using EmailJS
            const response = await emailjs.send(serviceID, templateID, templateParams);
            console.log('OTP sent successfully:', response);
            
            // Also show in console for development
            console.log(`%c OTP sent to ${email}: ${otp}`, 'background: #10b981; color: white; padding: 5px 10px; font-size: 14px;');
            
            return { success: true, response };
        } catch (error) {
            console.error('Failed to send OTP via EmailJS:', error);
            
            // Fallback to development mode
            console.log('Fallback to development mode');
            console.log(`%c OTP for ${username}: ${otp}`, 'background: #f59e0b; color: white; padding: 5px 10px; font-size: 16px; font-weight: bold;');
            
            return { success: true, devMode: true, error: error.message };
        }
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SecurityUtils;
}
