// Secure Admin Authentication - Backend Version
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    // Backend API URL is loaded from config.js
    // For local development: http://localhost:3000/api
    // For production: Update config.js with your Render backend URL
    
    let otpSent = false;
    let pendingUsername = null;
    
    // Show password strength indicator
    const passwordGroup = passwordInput.closest('.form-group');
    const strengthIndicator = document.createElement('div');
    strengthIndicator.className = 'password-strength';
    strengthIndicator.innerHTML = `
        <div class="strength-bar">
            <div class="strength-bar-fill"></div>
        </div>
        <span class="strength-text"></span>
    `;
    passwordGroup.appendChild(strengthIndicator);
    
    passwordInput.addEventListener('input', function() {
        const validation = validatePasswordClient(this.value);
        const fill = strengthIndicator.querySelector('.strength-bar-fill');
        const text = strengthIndicator.querySelector('.strength-text');
        
        fill.className = 'strength-bar-fill ' + validation.strength;
        text.textContent = validation.strength.charAt(0).toUpperCase() + validation.strength.slice(1);
        
        if (this.value && !validation.isValid) {
            text.textContent += ' - Needs: ' + validation.errors.join(', ');
        }
    });
    
    // Client-side password validation
    function validatePasswordClient(password) {
        const minLength = 8;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        
        const errors = [];
        if (password.length < minLength) errors.push('8+ chars');
        if (!hasUpperCase) errors.push('Uppercase');
        if (!hasLowerCase) errors.push('Lowercase');
        if (!hasNumbers) errors.push('Number');
        if (!hasSpecialChar) errors.push('Special char');
        
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (hasUpperCase && hasLowerCase) strength++;
        if (hasNumbers) strength++;
        if (hasSpecialChar) strength++;
        
        return {
            isValid: errors.length === 0,
            errors: errors,
            strength: strength <= 2 ? 'weak' : strength <= 3 ? 'medium' : 'strong'
        };
    }
    
    // Function to show OTP input
    function showOTPInput(email) {
        passwordInput.closest('.form-group').style.display = 'none';
        
        let otpGroup = document.getElementById('otpGroup');
        if (!otpGroup) {
            otpGroup = document.createElement('div');
            otpGroup.className = 'form-group';
            otpGroup.id = 'otpGroup';
            otpGroup.innerHTML = `
                <label for="otpInput">
                    <i class="fas fa-shield-alt"></i>
                    Enter OTP
                </label>
                <input type="text" id="otpInput" name="otp" maxlength="6" pattern="[0-9]{6}" required placeholder="Enter 6-digit code">
                <div class="otp-info">
                    <i class="fas fa-info-circle"></i>
                    <span>OTP sent to ${maskEmail(email)}</span>
                </div>
                <button type="button" id="resendOTP" class="btn-resend">
                    <i class="fas fa-redo"></i> Resend OTP
                </button>
            `;
            passwordInput.closest('.form-group').after(otpGroup);
            
            // Add resend functionality
            document.getElementById('resendOTP').addEventListener('click', resendOTP);
        }
        
        otpGroup.style.display = 'block';
        document.getElementById('otpInput').focus();
        
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Verify & Login';
    }
    
    // Mask email for security
    function maskEmail(email) {
        const [name, domain] = email.split('@');
        const maskedName = name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];
        return maskedName + '@' + domain;
    }
    
    // Resend OTP
    async function resendOTP() {
        const btn = document.getElementById('resendOTP');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        try {
            const response = await fetch(`${API_URL}/auth/resend-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: pendingUsername })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showMessage('New OTP sent to your email', 'success');
                btn.innerHTML = '<i class="fas fa-check"></i> OTP Sent!';
                
                // Show OTP in console for development
                if (data.otp) {
                    console.log('🔐 OTP:', data.otp);
                }
            } else {
                showMessage(data.error || 'Failed to resend OTP', 'error');
                btn.innerHTML = '<i class="fas fa-redo"></i> Resend OTP';
            }
        } catch (error) {
            console.error('Resend error:', error);
            showMessage('Network error. Please try again.', 'error');
            btn.innerHTML = '<i class="fas fa-redo"></i> Resend OTP';
        }
        
        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-redo"></i> Resend OTP';
        }, 5000);
    }
    
    // Show message
    function showMessage(message, type = 'error') {
        errorMessage.textContent = message;
        errorMessage.className = 'error-message';
        
        if (type === 'success') {
            errorMessage.style.background = '#d1fae5';
            errorMessage.style.color = '#065f46';
        } else {
            errorMessage.style.background = '#fee2e2';
            errorMessage.style.color = '#991b1b';
        }
        
        errorMessage.classList.add('show');
        setTimeout(() => errorMessage.classList.remove('show'), 5000);
    }
    
    // Handle form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        if (!otpSent) {
            // Step 1: Login with credentials
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
            
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            
            try {
                const response = await fetch(`${API_URL}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    // OTP sent successfully
                    pendingUsername = username;
                    otpSent = true;
                    showOTPInput(data.email);
                    showMessage('OTP sent to your email. Check console for development.', 'success');
                    
                    // Show OTP in console for development
                    if (data.otp) {
                        console.log('🔐 OTP:', data.otp);
                        console.log('⚠️  In production, OTP will only be sent via email');
                    }
                } else {
                    showMessage(data.error || 'Invalid credentials', 'error');
                }
            } catch (error) {
                console.error('Login error:', error);
                showMessage('Network error. Make sure backend server is running on port 3000.', 'error');
            }
            
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
        } else {
            // Step 2: Verify OTP
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying OTP...';
            
            const otp = document.getElementById('otpInput').value;
            
            try {
                const response = await fetch(`${API_URL}/auth/verify-otp`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        username: pendingUsername, 
                        otp: otp 
                    })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    console.log('✅ OTP verified successfully');
                    console.log('📦 Storing session data...');
                    
                    // Store token securely
                    sessionStorage.setItem('authToken', data.token);
                    sessionStorage.setItem('user', JSON.stringify(data.user));
                    sessionStorage.setItem('adminLoggedIn', 'true');
                    sessionStorage.setItem('adminUsername', data.user.username);
                    
                    console.log('Session storage:', {
                        hasToken: !!sessionStorage.getItem('authToken'),
                        hasUser: !!sessionStorage.getItem('user'),
                        adminLoggedIn: sessionStorage.getItem('adminLoggedIn'),
                        adminUsername: sessionStorage.getItem('adminUsername')
                    });
                    
                    // Create session using SecurityUtils
                    SecurityUtils.createSession(data.user.username);
                    console.log('✅ SecurityUtils session created');
                    
                    showMessage('Login successful! Redirecting...', 'success');
                    
                    console.log('🔄 Redirecting to admin-dashboard.html in 1 second...');
                    setTimeout(() => {
                        console.log('🚀 Redirecting now...');
                        window.location.href = 'admin-dashboard.html';
                    }, 1000);
                } else {
                    showMessage(data.error || 'Invalid OTP', 'error');
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }
            } catch (error) {
                console.error('OTP verification error:', error);
                showMessage('Network error. Please try again.', 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        }
    });
    
    // Security notice
    const securityNotice = document.createElement('div');
    securityNotice.className = 'security-notice';
    securityNotice.innerHTML = `
        <div style="background: #f0f9ff; border: 1px solid #0284c7; border-radius: 8px; padding: 15px; margin-top: 20px;">
            <h4 style="margin: 0 0 10px 0; color: #0284c7; font-size: 14px;">
                <i class="fas fa-shield-alt"></i> Security Features Active
            </h4>
            <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: #0369a1;">
                <li>✓ Bcrypt password hashing (12 rounds)</li>
                <li>✓ Two-factor authentication (OTP)</li>
                <li>✓ JWT token-based sessions</li>
                <li>✓ Rate limiting protection</li>
                <li>✓ Secure HTTPS headers</li>
            </ul>
        </div>
    `;
    loginForm.after(securityNotice);
    
    // Check if already logged in
    const token = sessionStorage.getItem('authToken');
    if (token) {
        // Verify token with backend
        fetch(`${API_URL}/auth/verify`, {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        .then(response => {
            if (response.ok) {
                window.location.href = 'admin-dashboard.html';
            } else {
                sessionStorage.clear();
            }
        })
        .catch(() => {
            sessionStorage.clear();
        });
    }
});
