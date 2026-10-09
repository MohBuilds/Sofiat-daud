# Production Deployment Guide

## Vercel Deployment Steps

### 1. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with your GitHub account
3. Click "New Project"
4. Import your `Sofiat_portfolio` repository

### 2. Environment Variables (Optional)

Add these in Vercel dashboard under Settings > Environment Variables:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=Sofiat Daud - Public Health Professional
NEXT_PUBLIC_SITE_DESCRIPTION=Passionate public health professional specializing in health equity, community engagement, and research
```

### 3. Build Settings

- Framework Preset: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

### 4. Domain Settings

- Custom domain (optional): Add your custom domain in Vercel dashboard
- SSL: Automatically handled by Vercel

## Pre-deployment Checklist

✅ **Code Quality**

- [x] Fixed TypeScript errors
- [x] Removed unused imports
- [x] Optimized build configuration

✅ **Performance**

- [x] Image optimization enabled
- [x] Compression enabled
- [x] Security headers configured
- [x] Caching strategies implemented

✅ **SEO**

- [x] Sitemap configured
- [x] Meta tags optimized
- [x] Structured data ready

✅ **Security**

- [x] Security headers added
- [x] Content Security Policy ready
- [x] XSS protection enabled

## Build Commands

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server (local testing)
npm run start

# Preview build locally
npm run preview
```

## Deployment Commands

```bash
# Push to GitHub (triggers Vercel deployment)
git add .
git commit -m "Production ready"
git push origin main
```

## Post-deployment

1. Test all pages and functionality
2. Check Core Web Vitals
3. Verify SEO meta tags
4. Test contact form functionality
5. Validate all external links
# Portfolio domain

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain in your hosting environment before deploying. It supplies absolute social-image URLs and the sitemap/robots sitemap location. Without it, local preview works and no placeholder domain is advertised in the sitemap.

