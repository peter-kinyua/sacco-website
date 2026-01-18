# Ngao Yetu Sacco Website

A modern, responsive website for a Savings and Credit Cooperative Organization (SACCO) with enterprise-grade security.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Hero Section**: Eye-catching landing page with call-to-action buttons
- **Statistics Display**: Showcase key metrics (members, savings, loans, dividends)
- **About Section**: Information about the SACCO's mission and values
- **Services**: Detailed presentation of all financial services offered
- **Loan Calculator**: Interactive tool for members to calculate loan repayments
- **Contact Form**: Easy way for visitors to get in touch
- **Smooth Animations**: Professional transitions and scroll effects
- **Mobile Navigation**: Hamburger menu for mobile devices

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript
- Font Awesome Icons
- Google Fonts

## File Structure

```
Sacco Website/
│
├── index.html          # Main HTML file
├── styles.css          # All CSS styling
├── script.js           # JavaScript functionality
└── README.md          # Documentation
```

## Quick Start

1. Open `index.html` in any modern web browser
2. No build process or dependencies required!

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --secondary-color: #10b981;   /* Accent color */
    --dark-color: #1e293b;        /* Dark text */
    --light-color: #f8fafc;       /* Light backgrounds */
}
```

### Content
- Update text content in `index.html`
- Modify statistics in the stats section
- Add your own images by replacing the Unsplash URLs
- Update contact information in the contact section

### Services
Add or remove services by editing the `.service-card` elements in the services section.

### Loan Calculator
Adjust default values and interest rates in the calculator section as needed.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security Features ⚠️

**NEW**: This website now includes enterprise-grade security!

### Secure Backend
- ✅ **Bcrypt password hashing** (12 rounds)
- ✅ **JWT token authentication** (24-hour expiration)
- ✅ **Two-factor authentication** with OTP
- ✅ **Rate limiting** (prevents brute force attacks)
- ✅ **Security headers** (Helmet.js)
- ✅ **CORS protection**
- ✅ **Input validation & sanitization**
- ✅ **Secure session management**

### Security Documentation
- 📄 [SECURITY_IMPLEMENTATION.md](SECURITY_IMPLEMENTATION.md) - Complete security guide
- 📄 [Sacco Website Backend/README.md](Sacco%20Website%20Backend/README.md) - Backend documentation
- 🌐 [security-comparison.html](security-comparison.html) - Visual security comparison

### Quick Start (Secure Version)

1. **Install backend dependencies:**
   ```powershell
   cd "Sacco Website Backend"
   npm install
   ```

2. **Configure environment:**
   ```powershell
   copy .env.example .env
   notepad .env  # Change all secrets!
   ```

3. **Start secure backend:**
   ```powershell
   npm run dev
   ```

4. **Open secure admin login:**
   - File: `admin-secure.html` (use this!)
   - Old insecure: `admin.html` (don't use in production!)

### For Production
- Set `NODE_ENV=production` in .env
- Use HTTPS (SSL certificate)
- Implement email service for OTP
- Use real database (MongoDB/PostgreSQL)
- See [SECURITY_IMPLEMENTATION.md](SECURITY_IMPLEMENTATION.md) for details

## Future Enhancements

- ✅ ~~Member login portal~~ - **COMPLETED** (Secure backend with JWT)
- ✅ ~~Enhanced security~~ - **COMPLETED** (Enterprise-grade security)
- Online loan application system
- Member dashboard
- Payment integration
- Document upload functionality
- Email integration for contact form (OTP email service)
- Admin panel for content management

## License

Free to use and modify for your SACCO organization.

## Support

For questions or assistance, please contact your web administrator.
