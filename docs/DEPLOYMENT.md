# JIT Design Studio - Deployment Guide

## Pre-Deployment Checklist

### ✅ Completed
- [x] Contact form with Resend integration (server function created)
- [x] 32 images imported and available in `IMG` object
- [x] Portfolio reduced to 3 focused projects
- [x] Homepage featured work using 4 real images
- [x] Services page configured
- [x] Environment variable `.env` with Resend API key

### ⚠️ Important Notes
1. **Contact Form UI**: The contact form still uses mailto in the UI. The Resend server function is created at `src/lib/send-contact-email.ts` but the `contact.tsx` UI changes were rejected. You may want to manually update the form handler.

2. **Images**: All 32 images are in JPG format. Consider optimizing them before deployment using:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/)

3. **HEIC Conversion**: If `image_01.jpg` is actually a HEIC file, convert it first using the provided scripts in the root directory.

## Deployment to Cloudflare Workers/Pages

### Step 1: Login to Wrangler
```bash
npx wrangler login
```

### Step 2: Build the Project
```bash
npm run build
```

This will:
- Bundle the application with Vite
- Output to `dist/` directory
- Prepare for Cloudflare Workers deployment

### Step 3: Deploy
```bash
npx wrangler deploy
```

Or for a dry run first:
```bash
npx wrangler deploy --dry-run
```

### Step 4: Set Environment Variables (Production)

After first deployment, set the Resend API key:

```bash
npx wrangler secret put RESEND_API_KEY
```

When prompted, paste the API key from your secret manager.

**⚠️ SECURITY**: Never commit `.env` file to git. It's already in `.gitignore`.

## Configuration Files

### `wrangler.jsonc`
```json
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "tanstack-start-app",
  "compatibility_date": "2025-09-24",
  "compatibility_flags": ["nodejs_compat"],
  "main": "src/server.ts"
}
```

You may want to update the `name` to `jitdesignstudio` or similar.

## Post-Deployment Verification

### Test These Pages:
1. **Homepage** (`/`) - Check featured work images load
2. **Portfolio** (`/portfolio`) - Verify 3 projects display correctly
3. **Services** (`/services`) - Check service images
4. **Contact** (`/contact`) - Test form submission (currently mailto)
5. **Quote** (`/quote`) - Test quote form (uses Resend properly)
6. **FAQ** (`/faq`) - Verify 7 questions display
7. **Studio** (`/studio`) - Check about page

### Test Contact Form Email:
1. Fill out contact form
2. Check if email arrives at `ayushkulal20@gmail.com`
3. Check if client receives acknowledgment
4. Verify "Important" folder in Gmail if not in inbox

### Test Quote Form Email:
1. Fill out quote form with project details
2. Should send 2 emails via Resend
3. Check both client and internal emails

## Troubleshooting

### Build Errors
If you get build errors, check:
```bash
npx tsc --noEmit
```

### Image Not Found
If `image_01.jpg` fails to load:
1. Check if it's actually a HEIC file
2. Use provided conversion scripts
3. Or manually convert using online tools

### Email Not Sending
1. Verify Resend API key is set in Cloudflare Workers
2. Check Resend dashboard for delivery status
3. Verify domain `jitdesignstudio.in` is verified in Resend
4. Check email logs in Cloudflare Workers dashboard

### Contact Form Still Opens Email Client
The contact form UI wasn't updated. To fix:
1. Open `src/routes/contact.tsx`
2. Replace the `handleSubmit` function to call `await sendContactEmail({ data: formData })`
3. Add error handling and async/await
4. Update button text from "OPENING EMAIL..." to "SENDING..."

## Custom Domain Setup

### Option 1: Cloudflare Pages Custom Domain
1. Go to Cloudflare Pages dashboard
2. Select your deployment
3. Go to "Custom domains"
4. Add `jitdesignstudio.in` and `www.jitdesignstudio.in`
5. Follow DNS setup instructions

### Option 2: DNS Configuration
Point your domain to Cloudflare Workers:
- Add CNAME record: `jitdesignstudio.in` → `[your-worker].workers.dev`
- Add CNAME record: `www` → `[your-worker].workers.dev`

## Performance Optimization

### Image Optimization (Recommended)
Use a batch tool to optimize all 32 images:

```bash
# Using ImageOptim CLI (Mac)
imageoptim src/assets/image_*.jpg

# Using TinyPNG CLI
tinypng src/assets/image_*.jpg --key YOUR_API_KEY
```

Target: Reduce each image to under 500KB without visible quality loss.

### Lighthouse Scores to Aim For
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 95+

## Monitoring

### Cloudflare Analytics
Check Cloudflare dashboard for:
- Page views
- Unique visitors
- Geographic distribution
- Performance metrics

### Email Delivery
Monitor Resend dashboard:
- Delivery rate
- Bounce rate
- Open rate (if tracking enabled)

## Backup & Rollback

### Create Backup Before Deployment
```bash
git add .
git commit -m "Pre-deployment snapshot"
git tag v1.0.0
```

### Rollback if Needed
```bash
git reset --hard v1.0.0
npx wrangler deploy
```

## Support Contacts

- **Cloudflare Workers**: https://developers.cloudflare.com/workers/
- **TanStack Start**: https://tanstack.com/router/latest/docs/framework/react/start/overview
- **Resend API**: https://resend.com/docs

## Next Steps After Deployment

1. ✅ Test all 7 routes
2. ✅ Verify email functionality
3. ✅ Check mobile responsiveness
4. ✅ Test WhatsApp float button
5. ✅ Submit to Google Search Console
6. ✅ Add Google Analytics (optional)
7. ✅ Set up monitoring/alerts
8. ✅ Create backup schedule

---

**Project**: JIT Design Studio
**Framework**: TanStack Start + React 19
**Deployment**: Cloudflare Workers
**Last Updated**: 2025-01-XX
