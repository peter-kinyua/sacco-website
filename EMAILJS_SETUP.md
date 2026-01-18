# EmailJS Setup Guide for OTP Email

## Why EmailJS Instead of Gmail API?

Gmail API requires:
- Complex OAuth 2.0 authentication
- Google Cloud Platform project setup
- Specific OAuth scopes configuration
- Token refresh management

**EmailJS** is much simpler:
- ✅ Free tier (200 emails/month)
- ✅ No OAuth required
- ✅ Simple JavaScript integration
- ✅ Email templates with variables
- ✅ Works from client-side code

---

## Step-by-Step Setup

### 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" (free account)
3. Verify your email address

### 2. Connect Your Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider:
   - **Gmail** (recommended for development)
   - **Outlook/Office365**
   - Or use EmailJS email service (easiest)
4. Follow the connection wizard
5. **Copy the Service ID** (e.g., `service_abc1234`)

### 3. Create Email Template
1. Go to **Email Templates** in dashboard
2. Click **Create New Template**
3. Template ID: `template_otp`
4. Subject: `Your Ngao Yetu Sacco Admin OTP Code`
5. Content (copy this):

```html
Hello {{to_name}},

Your One-Time Password (OTP) for Ngao Yetu Sacco Admin login is:

OTP: {{otp_code}}

This code will expire in {{expiry_time}}.

If you did not request this code, please ignore this email.

Best regards,
Ngao Yetu Sacco Security Team
```

6. Save template
7. **Copy the Template ID**

### 4. Get Your Public Key
1. Go to **Account** → **General**
2. Find **Public Key** section
3. **Copy your Public Key** (starts with alphanumeric string)

### 5. Update Your Code
Open `e:\Sacco Website\security.js` and update line 307-309:

```javascript
const serviceID = 'service_YOUR_ID';      // Replace with your Service ID
const templateID = 'template_otp';        // Your template ID
const publicKey = 'YOUR_PUBLIC_KEY';      // Replace with your Public Key
```

### 6. Test the Integration
1. Save all files
2. Open `admin.html` in browser
3. Try logging in with: `admin` / `Admin@2026`
4. Check:
   - ✅ Your email inbox for OTP
   - ✅ Browser console for confirmation
   - ✅ EmailJS dashboard for sent email count

---

## Email Template Variables

Your template can use these variables:
- `{{to_email}}` - Recipient email
- `{{to_name}}` - Admin username
- `{{otp_code}}` - 6-digit OTP code
- `{{expiry_time}}` - Expiration time (5 minutes)
- `{{subject}}` - Email subject

---

## Troubleshooting

### "EmailJS is not defined"
- Make sure EmailJS SDK is loaded in `admin.html` (already added)
- Check browser console for script loading errors

### Emails not sending
- Verify Service ID, Template ID, and Public Key are correct
- Check EmailJS dashboard for error logs
- Ensure email service is connected properly
- Check spam/junk folder

### Rate limiting
- Free tier: 200 emails/month
- If exceeded, upgrade plan or wait for monthly reset

### Testing without email
- OTP will still show in browser console
- Code will work even if email fails (fallback mode)

---

## Current Configuration

**Admin Email:** `peterkinyua839@gmail.com` (set in `admin-auth.js`)
**OTP Expiry:** 5 minutes
**Max Attempts:** 3 tries per OTP
**OTP Length:** 6 digits

To change admin email, edit line 10 in `admin-auth.js`:
```javascript
email: 'your-email@example.com'
```

---

## Security Notes

- Public key is safe to expose (client-side)
- EmailJS handles email delivery securely
- OTPs are encrypted in localStorage
- Each OTP expires after 5 minutes
- Maximum 3 verification attempts

---

## Alternative: Use EmailJS Email Service

If you don't want to connect Gmail/Outlook:
1. Choose "EmailJS" as service type
2. EmailJS will send from `noreply@emailjs.com`
3. Still need to verify your domain for production
4. Perfect for development/testing

---

## Free Tier Limits

- ✅ 200 emails/month
- ✅ 1 email service
- ✅ Unlimited templates
- ✅ Email logs (7 days)

For production with higher volume, consider upgrading to paid plan.

---

**Need help?** Check [EmailJS Documentation](https://www.emailjs.com/docs/)
