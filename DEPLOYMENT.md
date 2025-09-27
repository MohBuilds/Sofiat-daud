# 🚀 Deployment Guide - Sofiat Daud Portfolio

## 📋 Pre-Deployment Checklist

### 1. **Resume Setup**

- [ ] Add `resume.pdf` to `public/` folder
- [ ] Ensure file is named exactly `resume.pdf`
- [ ] Test download functionality locally

### 2. **Domain Configuration**

- [ ] Update `src/app/sitemap.ts` with your actual domain
- [ ] Update `src/app/layout.tsx` Google verification code
- [ ] Update `public/robots.txt` with your domain

### 3. **SEO Optimization**

- [ ] Verify all meta tags in `src/app/layout.tsx`
- [ ] Test social media previews
- [ ] Check Open Graph images

---

## 🌐 Vercel Deployment

### **Option 1: GitHub Integration (Recommended)**

1. **Push to GitHub:**

   ```bash
   git add .
   git commit -m "Production ready portfolio"
   git push origin main
   ```

2. **Deploy on Vercel:**

   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Custom Domain (Optional):**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### **Option 2: Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

---

## 🟢 Netlify Deployment

### **Option 1: GitHub Integration**

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

### **Option 2: Netlify CLI**

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy

# Production deployment
netlify deploy --prod
```

---

## ⚙️ Environment Variables

Create `.env.local` for local development:

```env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Optional: Contact form
CONTACT_EMAIL=sofiat.daud@email.com
```

---

## 🔧 Production Optimizations

### **Performance Features Added:**

- ✅ **Image optimization** with Next.js Image component
- ✅ **Compression** enabled
- ✅ **Security headers** configured
- ✅ **SEO meta tags** optimized
- ✅ **Accessibility** improvements
- ✅ **Enhanced hover effects** and animations

### **Build Commands:**

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint check
npm run lint

# Type check
npm run type-check
```

---

## 📊 Post-Deployment

### **Testing Checklist:**

- [ ] All pages load correctly
- [ ] Resume downloads properly
- [ ] Video modal works
- [ ] Carousel navigation works
- [ ] Mobile responsiveness
- [ ] Dark/light theme toggle
- [ ] Contact form functionality
- [ ] SEO meta tags visible in browser dev tools

### **Performance Testing:**

- [ ] Google PageSpeed Insights
- [ ] Lighthouse audit
- [ ] Mobile performance check

### **SEO Verification:**

- [ ] Google Search Console setup
- [ ] Sitemap accessible at `/sitemap.xml`
- [ ] Robots.txt accessible at `/robots.txt`
- [ ] Social media previews work

---

## 🎯 Domain Setup

### **Custom Domain Configuration:**

1. **Update sitemap.ts:**

   ```typescript
   const baseUrl = "https://your-domain.com";
   ```

2. **Update robots.txt:**

   ```
   Sitemap: https://your-domain.com/sitemap.xml
   ```

3. **Update layout.tsx:**
   ```typescript
   verification: {
     google: "your-actual-google-verification-code",
   },
   ```

---

## 🚨 Troubleshooting

### **Common Issues:**

1. **Build Errors:**

   ```bash
   npm run lint:fix
   npm run type-check
   ```

2. **Image Issues:**

   - Ensure all images are in `public/` folder
   - Check image file names match exactly

3. **Resume Download:**
   - Verify `resume.pdf` exists in `public/` folder
   - Test download links locally first

---

## 📈 Analytics Setup (Optional)

### **Google Analytics:**

1. Create GA4 property
2. Add tracking ID to `.env.local`
3. Add to `src/app/layout.tsx`

### **Vercel Analytics:**

```bash
npm install @vercel/analytics
```

---

## 🎉 Success!

Your portfolio is now production-ready with:

- ⚡ **Optimized performance**
- 🔒 **Security headers**
- 📱 **Mobile responsive**
- ♿ **Accessibility compliant**
- 🔍 **SEO optimized**
- 🎨 **Premium animations**

**Deploy and share your amazing portfolio!** 🚀
