# Deployment Guide - Vercel

Complete guide to deploy your portfolio to Vercel in minutes.

---

## ✅ Pre-Deployment Checklist

- [ ] Node.js 18+ installed
- [ ] Git installed and configured
- [ ] GitHub account (https://github.com)
- [ ] Vercel account (https://vercel.com)
- [ ] Portfolio code ready in folder

---

## 🚀 Step-by-Step Deployment

### Step 1: Initialize Git Repository

In your portfolio folder:

```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio`
3. Description: "Pradeep Sathiamoorthy - Data Science Portfolio"
4. Choose **Public** (for Vercel integration)
5. Click **Create repository**

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/PradeepMoorthy035790/portfolio.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Vercel

**Option A: Using Vercel Website (Easiest)**

1. Go to https://vercel.com/new
2. Click **Import Git Repository**
3. Select your GitHub account
4. Find and click on `portfolio` repository
5. Click **Import**
6. Leave settings as default
7. Click **Deploy**
8. Wait for deployment to complete (2-3 minutes)
9. ✅ Your site is LIVE!

**Option B: Using Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel (opens browser)
vercel login

# Deploy (in your portfolio folder)
vercel

# Deploy to production
vercel --prod
```

---

## 🌍 Your Live URL

After deployment, Vercel will provide:
- **Free URL:** `https://[your-project].vercel.app`
- **Example:** `https://pradeep-portfolio.vercel.app`

---

## 🎯 Add Custom Domain (Optional)

1. Purchase a domain (GoDaddy, Namecheap, etc.)
2. In Vercel dashboard:
   - Project Settings → Domains
   - Click **Add** → Enter your domain
   - Follow DNS setup instructions
   - Vercel will auto-generate DNS records
3. Update nameservers at your domain registrar
4. Wait 24-48 hours for DNS propagation

---

## 📝 Update & Redeploy

After making changes:

```bash
# Make your changes to files
# Then:
git add .
git commit -m "Update: [description of changes]"
git push origin main
```

Vercel will **automatically redeploy** when you push to GitHub!

---

## 🔧 Environment Variables (If Needed)

Create `.env.local` in root folder:
```
NEXT_PUBLIC_YOUR_VAR=value
```

No restart needed - changes auto-apply.

---

## 🐛 Troubleshooting

### Site showing 404
- Wait 2-3 minutes for deployment
- Check Vercel deployment status
- Clear browser cache (Ctrl+Shift+Delete)

### Slow loading
- Check Vercel Analytics dashboard
- Optimize images if used
- Check for large dependencies

### Domain not working
- Wait 24-48 hours after DNS change
- Verify DNS records in Vercel
- Clear browser DNS cache

### Build errors
- Check `npm run build` locally
- Review Vercel build logs
- Install missing dependencies: `npm install`

---

## 📊 Vercel Dashboard Features

After deployment, explore:
- **Deployments:** Track all deployments
- **Analytics:** View traffic and performance
- **Settings:** Configure domain, environment variables
- **Functions:** Add serverless functions (if needed)
- **Preview:** View any deployment before going live

---

## 🔄 Auto-Deployment

Once connected to GitHub:
- Every push to `main` = auto deploy
- Pull requests = preview deployments
- Perfect for continuous updates!

---

## ✨ Your Portfolio is Live!

You can now:
- Share your portfolio URL with anyone
- Add it to resume and LinkedIn
- Share on social media
- Monitor performance in Vercel

---

## 📞 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Deployment Issues:** Check Vercel logs in dashboard

---

**Estimated Time:** 5-10 minutes from start to live site!
