## 🚀 Ngao Yetu Sacco - Quick Deployment Checklist

### ✅ Step 1: Publish to GitHub (Using VS Code)
1. Open Source Control panel (`Ctrl+Shift+G`)
2. Click "Initialize Repository" button
3. Stage all changes (click the + icon next to "Changes")
4. Enter commit message: "Initial commit - Ngao Yetu Sacco"
5. Click ✓ to commit
6. Click "Publish Branch" or "Publish to GitHub"
7. Sign in to GitHub
8. Name: `ngao-yetu-sacco`
9. Choose Public or Private
10. Click "Publish"

---

### ✅ Step 2: Deploy Backend on Render
1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Select repository: `ngao-yetu-sacco`
5. Configure:
   - **Name**: `ngao-yetu-backend`
   - **Root Directory**: `Sacco Website Backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: Free

6. **Environment Variables** (Click "Advanced"):
   ```
   NODE_ENV = production
   PORT = 3000
   JWT_SECRET = [use random string generator]
   SESSION_SECRET = [use random string generator]
   ADMIN_USERNAME = admin
   ADMIN_EMAIL = peterkinyua839@gmail.com
   ADMIN_PASSWORD = Pr!supp0rt@2030
   FRONTEND_URL = https://ngao-yetu-sacco.netlify.app
   ALLOWED_ORIGINS = https://ngao-yetu-sacco.netlify.app
   RATE_LIMIT_WINDOW_MS = 900000
   RATE_LIMIT_MAX_REQUESTS = 100
   OTP_EXPIRY_MINUTES = 10
   ```

7. Click "Create Web Service"
8. **COPY THE URL** (e.g., `https://ngao-yetu-backend.onrender.com`)
9. Wait for deployment to complete (5-10 minutes)

**Generate Random Secrets:**
- JWT_SECRET: https://randomkeygen.com/ (use CodeIgniter Encryption Key)
- SESSION_SECRET: https://randomkeygen.com/ (use CodeIgniter Encryption Key)

---

### ✅ Step 3: Deploy Frontend on Netlify
1. Go to https://netlify.com
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub
5. Select repository: `ngao-yetu-sacco`
6. Configure:
   - **Branch**: main
   - **Base directory**: (leave empty)
   - **Build command**: (leave empty)
   - **Publish directory**: `/`
7. Click "Deploy site"
8. Wait for deployment (1-2 minutes)
9. **COPY THE URL** (e.g., `https://ngao-yetu-sacco.netlify.app`)

---

### ✅ Step 4: Update Configuration

#### A. Update Frontend Config
1. Open `config.js` file
2. Replace this line:
   ```javascript
   production: 'https://YOUR_BACKEND_URL.onrender.com/api'
   ```
   With your actual Render backend URL:
   ```javascript
   production: 'https://ngao-yetu-backend.onrender.com/api'
   ```
3. Save the file
4. Commit and push changes (Source Control → Commit → Push)
5. Netlify will auto-redeploy

#### B. Update Backend CORS (in Render)
1. Go to Render dashboard
2. Select your backend service
3. Go to "Environment"
4. Update these variables with your Netlify URL:
   - `FRONTEND_URL` = `https://ngao-yetu-sacco.netlify.app`
   - `ALLOWED_ORIGINS` = `https://ngao-yetu-sacco.netlify.app`
5. Service will auto-redeploy

---

### ✅ Step 5: Test Your Live Website
1. Visit your Netlify URL
2. Click "Admin" in footer
3. Login with:
   - Username: `admin`
   - Password: `Pr!supp0rt@2030`
4. Check console for OTP (or server logs in Render)
5. Enter OTP
6. Verify dashboard loads
7. Test admin features

---

### 🎉 You're Live!

**Your URLs:**
- Frontend: `https://your-site.netlify.app`
- Backend: `https://your-backend.onrender.com`
- Admin Login: `https://your-site.netlify.app/admin-secure.html`

---

### ⚠️ Important Notes

**Free Tier Limitations:**
- Render backend may sleep after 15 minutes of inactivity
- First request after sleep may take 30-60 seconds
- 750 hours/month (enough for continuous running)

**Security:**
- Change admin password after deployment
- Use strong random strings for JWT/SESSION secrets
- Never commit `.env` file to GitHub (already in .gitignore)

**Custom Domain (Optional):**
- Netlify: Settings → Domain Management → Add custom domain
- Render: Settings → Custom Domain

---

### 🔄 Making Updates

After making changes to your code:
1. Commit in VS Code (Source Control)
2. Push to GitHub
3. Netlify auto-deploys frontend
4. Render auto-deploys backend
5. Check deployment logs for errors

---

### 📞 Support Resources

- Render Docs: https://render.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Docs: https://docs.github.com

---

## Ready to Deploy?

Start with Step 1 above! 🚀
