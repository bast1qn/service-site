# 🚀 Vercel Deployment Guide

Complete step-by-step guide to deploy your website to Vercel.

## Prerequisites

- ✅ GitHub account
- ✅ Vercel account (create free at [vercel.com](https://vercel.com))
- ✅ Gmail account (for contact form) with App Password

---

## Step 1: Prepare Your Code

### 1.1 Create GitHub Repository

```bash
# Navigate to your project
cd /home/basti/Projekte/Fiverr/Website

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Professional IT Services Website"
```

### 1.2 Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `bastian-website` (or your choice)
3. Visibility: **Private** or Public
4. **Don't** initialize with README (we already have one)
5. Click "Create repository"

### 1.3 Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME and YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 2: Gmail Setup for Contact Form

### 2.1 Enable 2-Factor Authentication

1. Go to [myaccount.google.com/security](https://myaccount.google.com/security)
2. Click on "2-Step Verification"
3. Follow the steps to enable it

### 2.2 Generate App Password

1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Select **"Mail"** from dropdown
3. Select **"Other (Custom name)"** → Enter: "Website Contact Form"
4. Click **"Generate"**
5. **Copy the 16-character password** (format: `xxxx xxxx xxxx xxxx`)
6. Keep this safe - you'll need it for Vercel

---

## Step 3: Deploy to Vercel

### 3.1 Connect GitHub to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub

### 3.2 Import Repository

1. Find your repository in the list
2. Click **"Import"**
3. Vercel auto-detects Next.js settings ✅

### 3.3 Configure Project

**Framework Preset**: Next.js (auto-detected)

**Build Settings** (leave as default):
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

**Root Directory**: `./`

Click **"Deploy"**

⏳ Wait for initial deployment (will fail - that's ok, we need env vars)

---

## Step 4: Add Environment Variables

### 4.1 Go to Project Settings

1. After deployment, click **"Project Settings"**
2. Click **"Environment Variables"** in sidebar

### 4.2 Add All Variables

Add each variable one by one:

#### Variable 1: SMTP_HOST
- **Key**: `SMTP_HOST`
- **Value**: `smtp.gmail.com`
- **Environment**: Production, Preview, Development (select all)
- Click **"Save"**

#### Variable 2: SMTP_PORT
- **Key**: `SMTP_PORT`
- **Value**: `587`
- **Environment**: Production, Preview, Development
- Click **"Save"**

#### Variable 3: SMTP_USER
- **Key**: `SMTP_USER`
- **Value**: `your-email@gmail.com` (your actual Gmail)
- **Environment**: Production, Preview, Development
- Click **"Save"**

#### Variable 4: SMTP_PASS
- **Key**: `SMTP_PASS`
- **Value**: `xxxx xxxx xxxx xxxx` (your 16-char App Password from Step 2)
- **Environment**: Production, Preview, Development
- Click **"Save"**

#### Variable 5: SMTP_FROM
- **Key**: `SMTP_FROM`
- **Value**: `noreply@your-domain.com` (use Vercel domain initially)
- **Environment**: Production, Preview, Development
- Click **"Save"**

#### Variable 6: CONTACT_EMAIL
- **Key**: `CONTACT_EMAIL`
- **Value**: `your-email@gmail.com` (where you want to receive messages)
- **Environment**: Production, Preview, Development
- Click **"Save"**

#### Variable 7: NEXT_PUBLIC_SITE_URL
- **Key**: `NEXT_PUBLIC_SITE_URL`
- **Value**: `https://your-project.vercel.app` (get from Domains tab)
- **Environment**: Production, Preview, Development
- Click **"Save"**

### 4.3 Redeploy

1. Go to **"Deployments"** tab
2. Click **"..."** on the latest deployment
3. Click **"Redeploy"**
4. Wait for deployment to complete ✅

---

## Step 5: Verify Deployment

### 5.1 Check Website

1. Click **"Visit"** button on deployment
2. Website should load with all pages working
3. Check responsive design on mobile/tablet/desktop

### 5.2 Test Contact Form

1. Go to `/contact` page
2. Fill out the form
3. Submit
4. Check your Gmail for the message

If email doesn't arrive:
- Check Spam folder
- Verify SMTP credentials in Vercel
- Check Function Logs in Vercel dashboard

---

## Step 6: Add Custom Domain (Optional)

### 6.1 Add Domain in Vercel

1. Go to **Project Settings** → **Domains**
2. Click **"Add"**
3. Enter your domain: `bastiangiersch.com`
4. Click **"Add"**

### 6.2 Configure DNS

Vercel will show you DNS records to add. Two options:

**Option A: Nameservers (Recommended)**
- Point your domain's nameservers to Vercel
- Vercel manages all DNS automatically

**Option B: A/CNAME Records**
- Add these records at your domain registrar:
  - A record: `@` → Vercel IP
  - CNAME record: `www` → `cname.vercel-dns.com`

### 6.3 Wait for Verification

- DNS propagation: 5 minutes - 24 hours
- Vercel will automatically issue SSL certificate
- Website will be live at your custom domain

### 6.4 Update Environment Variable

1. Go to **Project Settings** → **Environment Variables**
2. Edit `NEXT_PUBLIC_SITE_URL`
3. Change to: `https://bastiangiersch.com`
4. **Save**
5. Redeploy

---

## Step 7: Continuous Deployment

Now every time you push to GitHub, Vercel automatically deploys!

```bash
# Make changes to your code
git add .
git commit -m "Update homepage content"
git push

# Vercel automatically builds and deploys ✅
```

You can view deployment progress at [vercel.com/dashboard](https://vercel.com/dashboard)

---

## Troubleshooting

### Build Fails

**Problem**: Deployment fails during build

**Solution**:
1. Check build logs in Vercel dashboard
2. Test build locally: `npm run build`
3. Fix TypeScript errors: `npm run type-check`
4. Push fix to GitHub

### Contact Form Not Working

**Problem**: Form submits but no email received

**Solution**:
1. Check all environment variables are set correctly
2. Verify Gmail App Password (not regular password!)
3. Check Vercel Function Logs for errors
4. Test with different email address

### Environment Variables Not Working

**Problem**: Variables not loading

**Solution**:
1. Ensure all 3 environments checked (Production, Preview, Development)
2. After adding variables, **always redeploy**
3. Variables with `NEXT_PUBLIC_` prefix are available client-side

### DNS Not Propagating

**Problem**: Custom domain not working after 24 hours

**Solution**:
1. Check DNS records at registrar
2. Use [dnschecker.org](https://dnschecker.org) to verify
3. Contact Vercel support if still not working

---

## Vercel Dashboard Overview

### Key Sections

1. **Overview**: Deployment status, analytics
2. **Deployments**: All deployments, logs
3. **Domains**: Custom domain settings
4. **Project Settings**: Environment variables, general settings
5. **Analytics**: Visitor stats (upgrade for advanced)

### Useful Commands

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from terminal
vercel

# Deploy to production
vercel --prod

# View logs
vercel logs

# List deployments
vercel ls
```

---

## Performance Optimization

Your site is already optimized for Vercel:

- ✅ Static pages pre-rendered (SSG)
- ✅ Images optimized automatically
- ✅ Code splitting automatic
- ✅ Edge network (fast globally)
- ✅ Automatic HTTPS
- ✅ Brotli compression

**Expected Lighthouse Scores**:
- Performance: 90-100
- Accessibility: 90-100
- Best Practices: 90-100
- SEO: 85-100

---

## Security Checklist

- ✅ Environment variables never committed to git
- ✅ `.env.local` in `.gitignore`
- ✅ HTTPS enforced automatically
- ✅ Gmail App Password (not regular password)
- ✅ Input validation on contact form
- ✅ Rate limiting on API routes

---

## Maintenance

### Update Content

Edit files locally → Commit → Push → Auto-deploy

### Update Services

Edit `src/lib/services/serviceData.ts` → Push

### Monitor Performance

Vercel Dashboard → Analytics

### View Errors

Vercel Dashboard → Deployments → View Function Logs

---

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)

---

## Summary

✅ Code pushed to GitHub
✅ Deployed to Vercel
✅ Environment variables configured
✅ Contact form working
✅ Custom domain added (optional)
✅ SSL certificate active
✅ Auto-deployment enabled

**Your website is live! 🎉**

Visit: `https://your-project.vercel.app`

Or: `https://your-domain.com`
