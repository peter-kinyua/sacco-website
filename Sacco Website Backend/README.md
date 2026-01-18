# Ngao Yetu Sacco - Secure Backend

A secure backend server for the Ngao Yetu Sacco website with proper authentication, encryption, and security measures.

## Features

✅ **Secure Authentication**
- Bcrypt password hashing (12 rounds)
- JWT token-based authentication
- Two-factor authentication with OTP
- Session management
- Secure password requirements

✅ **Security Measures**
- Helmet.js for security headers
- CORS protection
- Rate limiting (API & Auth)
- Input validation & sanitization
- XSS protection
- CSRF protection
- Secure HTTP-only cookies

✅ **Best Practices**
- Environment variables for secrets
- Proper error handling
- Request validation
- Token expiration
- OTP expiration (10 minutes)

## Installation

1. **Install dependencies:**
```bash
cd "Sacco Website Backend"
npm install
```

2. **Configure environment:**
```bash
# Copy example env file
copy .env.example .env

# Edit .env and change ALL secrets
notepad .env
```

3. **Important: Change these in .env:**
- `JWT_SECRET` - Use a strong random string (min 32 chars)
- `SESSION_SECRET` - Use a different random string
- `ADMIN_PASSWORD` - Set your admin password
- `ADMIN_EMAIL` - Set your admin email

## Running the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:3000` (or the PORT in .env)

## API Endpoints

### Authentication

**POST /api/auth/login**
- Verifies credentials and sends OTP
- Body: `{ username, password }`
- Returns: `{ success, message, email, otp (dev only) }`

**POST /api/auth/verify-otp**
- Verifies OTP and returns JWT token
- Body: `{ username, otp }`
- Returns: `{ success, token, user }`

**POST /api/auth/resend-otp**
- Resends OTP to email
- Body: `{ username }`
- Returns: `{ success, message }`

**POST /api/auth/logout**
- Logs out user (requires token)
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, message }`

**GET /api/auth/verify**
- Verifies if token is still valid
- Headers: `Authorization: Bearer <token>`
- Returns: `{ success, user }`

### Protected Routes

**GET /api/admin/data**
- Example protected route
- Requires: `Authorization: Bearer <token>`
- Returns: Admin-specific data

## Frontend Integration

Update your frontend to call these endpoints:

```javascript
// 1. Login
const loginResponse = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
});

// 2. Verify OTP
const verifyResponse = await fetch('http://localhost:3000/api/auth/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, otp })
});
const { token } = await verifyResponse.json();

// 3. Use token for protected routes
const dataResponse = await fetch('http://localhost:3000/api/admin/data', {
    headers: { 
        'Authorization': `Bearer ${token}` 
    }
});
```

## Security Checklist for Production

- [ ] Change all secrets in .env
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS (use reverse proxy like nginx)
- [ ] Use a real database (MongoDB, PostgreSQL)
- [ ] Implement proper email service for OTP
- [ ] Remove OTP from response (currently shown for dev)
- [ ] Set up proper logging
- [ ] Configure firewall rules
- [ ] Enable HSTS
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Rate Limiting

- **General API**: 100 requests per 15 minutes per IP
- **Auth endpoints**: 5 attempts per 15 minutes per IP

## Token Expiration

- **JWT Token**: 24 hours
- **OTP**: 10 minutes
- **Session**: 24 hours

## Common Issues

**CORS errors?**
- Add your frontend URL to ALLOWED_ORIGINS in .env

**Can't connect?**
- Make sure backend server is running
- Check PORT in .env matches your frontend fetch URLs

**OTP not working?**
- Check console logs for OTP (in development)
- In production, implement email service

## Next Steps

1. **Database Integration**: Replace in-memory storage with MongoDB/PostgreSQL
2. **Email Service**: Integrate SendGrid, Mailgun, or AWS SES for OTP emails
3. **Data Persistence**: Store team, services, news, etc. in database
4. **File Uploads**: Add multer for handling images
5. **API Documentation**: Add Swagger/OpenAPI docs

## Support

For issues or questions, contact the development team.

---

**⚠️ WARNING**: This backend uses in-memory storage and is for development/testing. For production, implement a proper database and email service.
