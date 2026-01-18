const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ==================== MIDDLEWARE ====================

// Security headers
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            imgSrc: ["'self'", "data:", "https:"],
            fontSrc: ["'self'", "https://cdnjs.cloudflare.com"],
            connectSrc: ["'self'"]
        }
    },
    hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
        preload: true
    }
}));

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:5500'];
app.use(cors({
    origin: function(origin, callback) {
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 login attempts
    message: 'Too many login attempts, please try again later.',
    skipSuccessfulRequests: true
});

app.use('/api/', limiter);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-session-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production', // HTTPS only in production
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        sameSite: 'strict'
    }
}));

// ==================== IN-MEMORY STORAGE ====================
// In production, use a proper database (MongoDB, PostgreSQL, etc.)

let adminUser = null;
const otpStore = new Map(); // Store OTPs temporarily
const sessionStore = new Map(); // Store active sessions

// Initialize admin user with hashed password
async function initializeAdmin() {
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Pr!supp0rt@2030', 12);
    adminUser = {
        username: process.env.ADMIN_USERNAME || 'admin',
        email: process.env.ADMIN_EMAIL || 'peterkinyua839@gmail.com',
        password: hashedPassword,
        role: 'admin'
    };
    console.log('✓ Admin user initialized');
}

initializeAdmin();

// ==================== AUTHENTICATION MIDDLEWARE ====================

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
}

// ==================== HELPER FUNCTIONS ====================

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function storeOTP(username, otp) {
    const expiryTime = Date.now() + (parseInt(process.env.OTP_EXPIRY_MINUTES) || 10) * 60 * 1000;
    otpStore.set(username, { otp, expiryTime });
    
    // Auto-cleanup after expiry
    setTimeout(() => {
        otpStore.delete(username);
    }, expiryTime - Date.now());
}

function verifyOTP(username, otp) {
    const storedData = otpStore.get(username);
    if (!storedData) {
        return { valid: false, message: 'OTP not found or expired' };
    }
    
    if (Date.now() > storedData.expiryTime) {
        otpStore.delete(username);
        return { valid: false, message: 'OTP expired' };
    }
    
    if (storedData.otp !== otp) {
        return { valid: false, message: 'Invalid OTP' };
    }
    
    otpStore.delete(username);
    return { valid: true };
}

// ==================== API ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Step 1: Verify credentials and send OTP
app.post('/api/auth/login', 
    authLimiter,
    [
        body('username').trim().notEmpty().withMessage('Username is required'),
        body('password').notEmpty().withMessage('Password is required')
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username, password } = req.body;

        try {
            // Verify username
            if (username !== adminUser.username) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Verify password
            const passwordMatch = await bcrypt.compare(password, adminUser.password);
            if (!passwordMatch) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            // Generate and store OTP
            const otp = generateOTP();
            storeOTP(username, otp);

            // In production, send OTP via email service
            // For now, return it in response (REMOVE THIS IN PRODUCTION)
            console.log(`OTP for ${username}: ${otp}`);

            res.json({ 
                success: true, 
                message: 'OTP sent to your email',
                email: adminUser.email,
                // REMOVE THIS IN PRODUCTION - only for testing
                otp: process.env.NODE_ENV === 'development' ? otp : undefined
            });

        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// Step 2: Verify OTP and issue JWT token
app.post('/api/auth/verify-otp',
    authLimiter,
    [
        body('username').trim().notEmpty().withMessage('Username is required'),
        body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username, otp } = req.body;

        try {
            // Verify OTP
            const otpResult = verifyOTP(username, otp);
            if (!otpResult.valid) {
                return res.status(401).json({ error: otpResult.message });
            }

            // Generate JWT token
            const token = jwt.sign(
                { 
                    username: adminUser.username,
                    email: adminUser.email,
                    role: adminUser.role 
                },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            // Set session
            req.session.user = {
                username: adminUser.username,
                role: adminUser.role
            };

            res.json({
                success: true,
                token,
                user: {
                    username: adminUser.username,
                    email: adminUser.email,
                    role: adminUser.role
                }
            });

        } catch (error) {
            console.error('OTP verification error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// Resend OTP
app.post('/api/auth/resend-otp',
    authLimiter,
    [
        body('username').trim().notEmpty().withMessage('Username is required')
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username } = req.body;

        try {
            if (username !== adminUser.username) {
                return res.status(401).json({ error: 'Invalid username' });
            }

            // Generate and store new OTP
            const otp = generateOTP();
            storeOTP(username, otp);

            console.log(`New OTP for ${username}: ${otp}`);

            res.json({ 
                success: true, 
                message: 'New OTP sent',
                // REMOVE THIS IN PRODUCTION
                otp: process.env.NODE_ENV === 'development' ? otp : undefined
            });

        } catch (error) {
            console.error('Resend OTP error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
);

// Logout
app.post('/api/auth/logout', authenticateToken, (req, res) => {
    req.session.destroy();
    res.json({ success: true, message: 'Logged out successfully' });
});

// Verify token (check if user is still authenticated)
app.get('/api/auth/verify', authenticateToken, (req, res) => {
    res.json({ 
        success: true, 
        user: {
            username: req.user.username,
            email: req.user.email,
            role: req.user.role
        }
    });
});

// Protected route example
app.get('/api/admin/data', authenticateToken, (req, res) => {
    // Return admin-specific data
    res.json({ 
        success: true,
        data: {
            message: 'This is protected admin data',
            user: req.user
        }
    });
});

// ==================== ERROR HANDLING ====================

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════╗
║   Ngao Yetu Sacco - Secure Backend Server   ║
╚══════════════════════════════════════════════╝

✓ Server running on port ${PORT}
✓ Environment: ${process.env.NODE_ENV || 'development'}
✓ CORS enabled for: ${allowedOrigins.join(', ')}
✓ Security headers active
✓ Rate limiting enabled
✓ JWT authentication configured

API Endpoints:
├─ POST /api/auth/login          - Login with credentials
├─ POST /api/auth/verify-otp     - Verify OTP and get token
├─ POST /api/auth/resend-otp     - Resend OTP
├─ POST /api/auth/logout         - Logout
├─ GET  /api/auth/verify         - Verify token
└─ GET  /api/admin/data          - Protected admin route

⚠ Remember to:
  1. Copy .env.example to .env
  2. Change all secrets in .env
  3. Set NODE_ENV=production for production
  4. Enable HTTPS in production
    `);
});

module.exports = app;
