# Deploy Without Git - Manual Method

## 🚀 Deploy Backend on Render (Manual Upload)

### Step 1: Prepare Backend Files
1. Create a ZIP file of just the backend folder:
   - Right-click on `Sacco Website Backend` folder
   - Select "Send to" → "Compressed (zipped) folder"
   - Name it: `backend.zip`

### Step 2: Deploy on Render
1. Go to https://render.com and sign up
2. Click "New +" → "Web Service"
3. Choose "Deploy an existing image or from a Git repository"
4. Click "Public Git repository" (we'll use manual method)
5. Actually, click "Deploy without Git" or use their CLI

**Alternative: Use Render's Dashboard Upload**
1. Click "New +" → "Web Service"
2. Select "Deploy from repository"
3. Instead, we'll use Railway which supports ZIP uploads

---

## 🚀 Better Option: Deploy on Railway (Supports ZIP Upload)

### Backend Deployment:
1. Go to https://railway.app
2. Sign up (GitHub, Email, or Google)
3. Click "New Project"
4. Select "Deploy from GitHub repo" BUT:
   - Click "Or deploy without GitHub"
   - Choose "Empty Project"
5. Click on your project
6. Click "New" → "Empty Service"
7. Name it: `ngao-yetu-backend`
8. In the service, go to Settings:
   - **Root Directory**: `/`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
9. Add Environment Variables (in Variables tab):
   ```
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=your-random-32-char-string
   SESSION_SECRET=your-random-32-char-string
   ADMIN_USERNAME=admin
   ADMIN_EMAIL=peterkinyua839@gmail.com
   ADMIN_PASSWORD=Pr!supp0rt@2030
   ```

### Upload Files:
Railway allows CLI upload. Install Railway CLI:
```powershell
npm install -g @railway/cli
```

Then:
```powershell
cd "e:\Sacco Website\Sacco Website Backend"
railway login
railway link
railway up
```

---

## 🚀 Easiest Option: Use Netlify Drop (Drag & Drop)

### For Frontend Only:
1. Go to https://app.netlify.com/drop
2. Simply **drag and drop** your entire `Sacco Website` folder
3. Netlify will deploy it instantly!
4. You'll get a URL like: `https://random-name-12345.netlify.app`

### Update Backend URL:
After backend is deployed, update `config.js` with the backend URL.

---

## 🔧 Manual Deployment Steps (No Git Required)

### Option A: Use Vercel CLI (No Git)
```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy frontend
cd "e:\Sacco Website"
vercel

# Deploy backend
cd "e:\Sacco Website\Sacco Website Backend"
vercel
```

### Option B: Use Netlify CLI (No Git)
```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Deploy frontend
cd "e:\Sacco Website"
netlify deploy

# When ready for production
netlify deploy --prod
```

---

## ✅ Recommended: Just Install Git (5 minutes)

Installing Git is the easiest path:
1. Download: https://git-scm.com/download/win
2. Install (next, next, next)
3. Restart VS Code
4. Use the original deployment guide

---

## 📝 What's the Error You're Seeing?

Please share the exact error message you see in VS Code Source Control, and I can provide a specific solution!

Common errors:
- "Git not found" → Install Git
- "Author identity unknown" → Configure git user
- "Permission denied" → Repository access issue
