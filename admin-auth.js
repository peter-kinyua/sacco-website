// Admin Authentication with Enhanced Security and 2FA
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    // Default credentials (in production, this should be handled server-side)
    const ADMIN_CREDENTIALS = {
        username: 'admin',
        email: 'peterkinyua839@gmail.com', // Admin email for OTP
        // Password hash for: Pr!supp0rt@2030
        passwordHash: 'db6028708a73fb7b0b8da9b0108b002f3de28cadbceb77bc462d866f8fca9c38'
    };
    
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
        const validation = SecurityUtils.validatePassword(this.value);
        const fill = strengthIndicator.querySelector('.strength-bar-fill');
        const text = strengthIndicator.querySelector('.strength-text');
        
        fill.className = 'strength-bar-fill ' + validation.strength;
        text.textContent = validation.strength.charAt(0).toUpperCase() + validation.strength.slice(1);
        
        if (this.value && !validation.isValid) {
            text.textContent += ' - Needs: ' + validation.errors.join(', ');
        }
    });
    
    // Function to show OTP input
    function showOTPInput() {
        // Hide password field
        passwordInput.closest('.form-group').style.display = 'none';
        
        // Create OTP input if not exists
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
                    <span>OTP sent to ${ADMIN_CREDENTIALS.email}</span>
                </div>
                <button type="button" id="resendOTP" class="btn-resend">
                    <i class="fas fa-redo"></i> Resend OTP
                </button>
            `;
            passwordInput.closest('.form-group').after(otpGroup);
            
            // Add resend functionality
            document.getElementById('resendOTP').addEventListener('click', async function() {
                this.disabled = true;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                
                const otp = SecurityUtils.generateOTP();
                SecurityUtils.storeOTP(pendingUsername, otp);
                await SecurityUtils.sendOTP(ADMIN_CREDENTIALS.email, otp, pendingUsername);
                
                this.innerHTML = '<i class="fas fa-check"></i> OTP Sent!';
                setTimeout(() => {
                    this.disabled = false;
                    this.innerHTML = '<i class="fas fa-redo"></i> Resend OTP';
                }, 5000);
                
                errorMessage.textContent = 'New OTP sent to your email';
                errorMessage.style.background = '#d1fae5';
                errorMessage.style.color = '#065f46';
                errorMessage.classList.add('show');
                setTimeout(() => errorMessage.classList.remove('show'), 3000);
            });
        }
        
        otpGroup.style.display = 'block';
        document.getElementById('otpInput').focus();
        
        // Update submit button text
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Verify & Login';
    }
    
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        
        // If OTP already sent, verify it
        if (otpSent) {
            const otpInput = document.getElementById('otpInput');
            const enteredOTP = otpInput.value.trim();
            
            if (!enteredOTP || enteredOTP.length !== 6) {
                errorMessage.textContent = 'Please enter a valid 6-digit OTP';
                errorMessage.classList.add('show');
                return;
            }
            
            const verification = SecurityUtils.verifyOTP(pendingUsername, enteredOTP);
            
            if (verification.valid) {
                // OTP verified, create session and login
                SecurityUtils.trackLoginAttempt(username, true);
                const session = SecurityUtils.createSession(username);
                
                sessionStorage.setItem('adminLoggedIn', 'true');
                sessionStorage.setItem('adminUsername', username);
                
                // Show success message
                errorMessage.textContent = '✓ Login successful! Redirecting...';
                errorMessage.style.background = '#d1fae5';
                errorMessage.style.color = '#065f46';
                errorMessage.classList.add('show');
                
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1000);
            } else {
                errorMessage.textContent = verification.error;
                errorMessage.classList.add('show');
                otpInput.value = '';
                otpInput.focus();
            }
            return;
        }
        
        // First step: Verify username and password
        const lockStatus = SecurityUtils.isAccountLocked(username);
        if (lockStatus.locked) {
            errorMessage.textContent = `Account locked. Try again in ${lockStatus.remainingMinutes} minutes.`;
            errorMessage.classList.add('show');
            return;
        }
        
        const validation = SecurityUtils.validatePassword(password);
        if (!validation.isValid) {
            errorMessage.textContent = 'Password must meet security requirements: ' + validation.errors.join(', ');
            errorMessage.classList.add('show');
            return;
        }
        
        const enteredHash = await SecurityUtils.hashPassword(password);
        
        if (username === ADMIN_CREDENTIALS.username && enteredHash === ADMIN_CREDENTIALS.passwordHash) {
            // Credentials valid, send OTP
            pendingUsername = username;
            
            // Generate and store OTP
            const otp = SecurityUtils.generateOTP();
            SecurityUtils.storeOTP(username, otp);
            
            // Send OTP to email
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending OTP...';
            
            const emailResult = await SecurityUtils.sendOTP(ADMIN_CREDENTIALS.email, otp, username);
            
            submitBtn.disabled = false;
            
            if (emailResult.success) {
                otpSent = true;
                showOTPInput();
                
                errorMessage.textContent = `OTP sent to ${ADMIN_CREDENTIALS.email}. Check console for development.`;
                errorMessage.style.background = '#d1fae5';
                errorMessage.style.color = '#065f46';
                errorMessage.classList.add('show');
            } else {
                errorMessage.textContent = 'Failed to send OTP. Please try again.';
                errorMessage.classList.add('show');
            }
        } else {
            // Invalid credentials
            const attemptInfo = SecurityUtils.trackLoginAttempt(username, false);
            
            const remainingAttempts = 5 - attemptInfo.count;
            if (remainingAttempts > 0) {
                errorMessage.textContent = `Invalid credentials. ${remainingAttempts} attempts remaining.`;
            } else {
                errorMessage.textContent = 'Account locked for 15 minutes due to multiple failed attempts.';
            }
            errorMessage.classList.add('show');
            
            passwordInput.value = '';
            
            setTimeout(() => {
                errorMessage.classList.remove('show');
            }, 5000);
        }
    });
    
    // Add security notice
    const securityNotice = document.createElement('div');
    securityNotice.className = 'security-notice';
    securityNotice.innerHTML = `
        <i class="fas fa-shield-alt"></i>
        <p><strong>Two-Factor Authentication Enabled</strong><br>
        Default login: admin / Admin@2026<br>
        <small>OTP will be sent to: ${ADMIN_CREDENTIALS.email}</small><br>
        <small style="color: #f59e0b;">⚠️ Development: Check browser console for OTP</small></p>
    `;
    loginForm.appendChild(securityNotice);
});
