# 🚀 Wellness AI Agent - Quick Deploy Guide

## ⚡ Deploy in 15 Minutes!

### Step 1: Prepare Your Code
```bash
# Install dependencies
npm run install-all

# Build the frontend
npm run build
```

### Step 2: Deploy to Heroku (Easiest Option)

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli

2. **Login to Heroku**:
```bash
heroku login
```

3. **Create Heroku App**:
```bash
heroku create your-wellness-ai-agent
```

4. **Deploy**:
```bash
git add .
git commit -m "Initial deployment"
git push heroku main
```

5. **Open Your App**:
```bash
heroku open
```

### Step 3: Alternative - Deploy to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Node.js and deploys!

### Step 4: Alternative - Deploy to Vercel + Railway

**Backend (Railway)**:
1. Go to https://railway.app
2. Connect GitHub repo
3. Deploy backend

**Frontend (Vercel)**:
1. Go to https://vercel.com
2. Import GitHub repo
3. Set build command: `cd client && npm run build`
4. Set output directory: `client/build`

## 🔧 Environment Variables

Create `.env` file:
```
PORT=5000
NODE_ENV=production
```

## 📱 Test Your Deployment

1. Visit your deployed URL
2. Test the wellness dashboard
3. Try chatting with the AI
4. Verify all features work

## 🎯 Your App Will Be Live At:
- Heroku: `https://your-wellness-ai-agent.herokuapp.com`
- Railway: `https://your-app-name.railway.app`
- Vercel: `https://your-app-name.vercel.app`

## 🏆 Hackathon Ready!

Your Wellness AI Agent is now live and ready to impress judges! Share the URL and demonstrate the features.
