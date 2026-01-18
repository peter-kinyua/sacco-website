# Ngao Yetu Sacco - Deployment Guide

## 🚀 Deployment Options

### **Option 1: Deploy on Render (Recommended)**

Render offers free hosting for both frontend and backend with automatic SSL.

#### Step 1: Prepare Your Code
1. ✅ Files are already prepared
2. Make sure you have a GitHub account

#### Step 2: Push to GitHub
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Ngao Yetu Sacco website"

# Create a new repository on GitHub (https://github.com/new)
# Then connect and push:
git remote add origin https://github.com/YOUR_USERNAME/ngao-yetu-sacco.git
git branch -M main
git push -u origin main
```

#### Step 3: Deploy Backend on Render
1. Go to https://render.com and sign up (free)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: ngao-yetu-backend
   - **Root Directory**: `Sacco Website Backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: Free

5. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `PORT` = `3000`
   - `JWT_SECRET` = (generate a strong random 32+ char string)
   - `SESSION_SECRET` = (generate a strong random 32+ char string)
   - `ADMIN_USERNAME` = `admin`
   - `ADMIN_EMAIL` = `peterkinyua839@gmail.com`
   - `ADMIN_PASSWORD` = `Pr!supp0rt@2030`
   - `FRONTEND_URL` = (will add after frontend deployment)
   - `ALLOWED_ORIGINS` = (will add after frontend deployment)

6. Click "Create Web Service"
7. Copy the URL (e.g., `https://ngao-yetu-backend.onrender.com`)

#### Step 4: Deploy Frontend on Netlify
1. Go to https://netlify.com and sign up (free)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure:
   - **Base directory**: Leave empty or `/`
   - **Build command**: Leave empty (static site)
   - **Publish directory**: `/`

5. Click "Deploy site"
6. Copy the URL (e.g., `https://ngao-yetu-sacco.netlify.app`)

#### Step 5: Update Configuration
1. Go back to Render backend settings
2. Update environment variables:
   - `FRONTEND_URL` = Your Netlify URL
   - `ALLOWED_ORIGINS` = Your Netlify URL

3. Update your frontend JavaScript files to use backend URL:
   - In `admin-auth-secure.js`, change `API_URL` to your Render backend URL

4. Redeploy both services

---

### **Option 2: Deploy on Vercel + Render**

#### Backend (Render)
Same as Option 1 Step 3

#### Frontend (Vercel)
1. Go to https://vercel.com and sign up
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `/`
   - **Build Command**: Leave empty
   - **Output Directory**: Leave empty

5. Click "Deploy"

---

### **Option 3: All on Railway**

1. Go to https://railway.app and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will auto-detect and deploy both services
5. Configure environment variables similar to Render

---

## 🔧 Pre-Deployment Checklist

- [x] `.gitignore` files created
- [x] Environment variables documented
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Backend deployed
- [ ] Frontend deployed
- [ ] Environment variables updated
- [ ] API URL updated in frontend
- [ ] CORS configured
- [ ] Test login functionality
- [ ] Test OTP email sending

---

## 🔐 Security Checklist for Production

1. **Change default credentials**
   - Update `ADMIN_PASSWORD` in environment variables
   - Use strong random strings for `JWT_SECRET` and `SESSION_SECRET`

2. **Enable HTTPS**
   - Render/Netlify/Vercel provide automatic HTTPS
   - Update `FRONTEND_URL` and `ALLOWED_ORIGINS` to use `https://`

3. **Configure Email Service**
   - Set up EmailJS properly for OTP delivery
   - Or integrate with a proper email service (SendGrid, AWS SES)

4. **Rate Limiting**
   - Already configured in backend
   - Monitor and adjust as needed

5. **Database (Optional)**
   - Currently using in-memory storage
   - For production, consider MongoDB Atlas (free tier) or PostgreSQL

---

## 📝 Post-Deployment

### Update Frontend API URL
After backend is deployed, update `admin-auth-secure.js`:

```javascript
// Change this line:
const API_URL = 'http://localhost:3000/api';

// To your production backend URL:
const API_URL = 'https://your-backend.onrender.com/api';
```

### Test the Deployment
1. Visit your frontend URL
2. Click Admin in footer
3. Login with credentials
4. Verify OTP is sent/displayed
5. Complete login and access dashboard
6. Test admin features

---

## 🆘 Troubleshooting

### Backend not responding
- Check Render logs for errors
- Verify environment variables are set
- Check if service is sleeping (free tier)

### CORS errors
- Update `ALLOWED_ORIGINS` in backend
- Ensure URLs match exactly (no trailing slashes)
- Check protocol (http vs https)

### Login not working
- Check browser console for errors
- Verify API URL is correct in frontend
- Check backend logs for authentication errors

---

## 💰 Cost Estimate

### Free Tier Limits
- **Render**: 750 hours/month (enough for 1 service)
- **Netlify**: 100GB bandwidth, 300 build minutes
- **Vercel**: 100GB bandwidth, unlimited sites

### Note
Free tier backends may sleep after inactivity. First request may be slow.

---

## 🔄 Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch auto-deploys
- Render and Netlify/Vercel will rebuild automatically
- Check deployment logs for errors

---

## Next Steps

1. Create GitHub repository
2. Push code to GitHub
3. Deploy backend on Render
4. Deploy frontend on Netlify/Vercel
5. Update configuration
6. Test everything
7. Go live! 🎉
