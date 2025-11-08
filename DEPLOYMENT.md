# Deployment Guide

This document provides step-by-step instructions for deploying your Animation Showcase to Vercel.

## Prerequisites

- GitHub account
- Vercel account (free tier is sufficient)
- Git installed locally

## Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Animation Showcase"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/animation-showcase.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js settings
5. Click "Deploy"

### Option B: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

## Step 3: Configure Environment (Optional)

If you need environment variables:

1. Go to your project settings on Vercel
2. Navigate to "Environment Variables"
3. Add any required variables
4. Redeploy

## Step 4: Custom Domain (Optional)

1. Go to project settings → "Domains"
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate to be provisioned

## Vercel Analytics

Analytics and Speed Insights are already integrated. They will automatically start collecting data once deployed.

To view analytics:
1. Go to your project dashboard on Vercel
2. Click on the "Analytics" tab
3. View real-time data and insights

## Build Configuration

The project uses:
- **Framework**: Next.js 15
- **Build Command**: `pnpm build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Install Command**: `pnpm install` (auto-detected)

## Post-Deployment Checklist

- ✅ Site loads correctly
- ✅ All animations work as expected
- ✅ Navigation between pages functions
- ✅ Analytics is tracking (check after 24 hours)
- ✅ Speed Insights is collecting data
- ✅ Mobile responsive design works

## Continuous Deployment

Vercel automatically deploys:
- **Production**: When you push to `main` branch
- **Preview**: When you create a pull request

Every commit triggers a new build and deployment.

## Troubleshooting

### Build Fails

Check the build logs in Vercel dashboard for specific errors.

### Animations Not Working

Ensure all dependencies are installed:
```bash
pnpm install
```

### Performance Issues

- Enable Edge Runtime for faster response times
- Optimize images using Next.js Image component
- Use static generation where possible

## Support

For deployment issues:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)

---

**Your animation showcase is now live! 🚀**
