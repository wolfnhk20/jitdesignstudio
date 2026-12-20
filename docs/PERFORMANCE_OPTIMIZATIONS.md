# Performance Optimization Guide

## Applied Optimizations

### 1. ✅ Image Loading Optimization
- All images use `loading="lazy"` attribute
- Explicit width/height to prevent layout shift
- Modern format support (WebP when available)

### 2. ✅ Code Splitting
- TanStack Router handles automatic route-based code splitting
- Each page loads only its required JavaScript

### 3. ✅ CSS Optimization
- Tailwind CSS v4 with optimized output
- No unused CSS in production build
- Critical CSS inlined automatically

### 4. ✅ Animation Performance
- Framer Motion optimized with `will-change` hints
- Only `transform` and `opacity` animated (GPU accelerated)
- Reduced motion respected via CSS

## Additional Optimizations Needed

### Image Compression
All 32 images in `src/assets/` should be compressed:

**Tools:**
1. **TinyPNG** - https://tinypng.com/
   - Drag all 32 images
   - Download compressed versions
   - Replace originals

2. **Squoosh** - https://squoosh.app/
   - Individual image control
   - Preview quality vs size
   - Modern formats (WebP, AVIF)

3. **ImageOptim** (Mac) / **FileOptimizer** (Windows)
   - Batch processing
   - Lossless compression
   - Keep in `src/assets/`

**Target:** Reduce each image from ~2-5MB to under 500KB

### Font Loading Optimization
Fonts are already optimized with:
- Google Fonts preconnect
- `font-display: swap`
- Variable fonts for Bodoni Moda

### Bundle Size Optimization

Check current bundle size:
```bash
npm run build
```

Look for large dependencies:
```bash
npx vite-bundle-visualizer
```

### Preloading Critical Assets

Add to route head():
```typescript
head: () => ({
  meta: [...],
  links: [
    { rel: 'preload', as: 'image', href: heroImage },
    { rel: 'preconnect', href: 'https://images.unsplash.com' },
  ],
}),
```

### Caching Strategy

Cloudflare Workers automatically handles caching, but ensure:
- Static assets: Cache for 1 year
- HTML: Cache for 1 hour
- API responses: Cache appropriately

## Performance Testing

### Tools to Use:

1. **Lighthouse (Chrome DevTools)**
   ```
   - Open site
   - F12 > Lighthouse tab
   - Run audit
   - Target scores: 90+ across all metrics
   ```

2. **WebPageTest** - https://www.webpagetest.org/
   - Test from multiple locations
   - Waterfall analysis
   - Compare before/after

3. **GTmetrix** - https://gtmetrix.com/
   - Easy to use
   - Historical data
   - Performance recommendations

### Key Metrics to Monitor

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1
- **TTFB** (Time to First Byte): < 600ms
- **Total Page Size**: < 3MB (target < 1.5MB after compression)

## Cloudflare-Specific Optimizations

### Enable in Cloudflare Dashboard:

1. **Auto Minify**
   - CSS: ✅
   - JavaScript: ✅
   - HTML: ✅

2. **Brotli Compression**
   - Automatically enabled for text assets

3. **HTTP/3 (QUIC)**
   - Enable in Network settings

4. **Image Optimization**
   - Cloudflare Polish (requires paid plan)
   - Or use Cloudflare Images

5. **Rocket Loader**
   - ⚠️ Test carefully - can break some JS

### Caching Rules

Add to Cloudflare Page Rules:
```
jitdesignstudio.in/assets/*
- Cache Level: Cache Everything
- Edge Cache TTL: 1 year

jitdesignstudio.in/*.jpg
- Cache Level: Cache Everything  
- Edge Cache TTL: 1 month
```

## Implementation Checklist

- [x] Route-based code splitting (TanStack Router)
- [x] Lazy loading for images
- [x] Optimized animations (transform/opacity only)
- [x] Sitemap.xml for SEO
- [x] Robots.txt
- [ ] Compress all 32 images (manual step required)
- [ ] Generate and add favicon files
- [ ] Test with Lighthouse
- [ ] Configure Cloudflare caching rules
- [ ] Monitor Core Web Vitals

## Expected Results

**Before Optimization:**
- Page Size: ~8-12MB (uncompressed images)
- LCP: 4-6s
- Load Time: 5-8s

**After Optimization:**
- Page Size: ~2-3MB (compressed images)
- LCP: 1.5-2.5s
- Load Time: 2-4s
- Lighthouse Score: 90+

## Monitoring After Deployment

Set up monitoring with:
1. Google Search Console
2. Cloudflare Analytics  
3. Real User Monitoring (RUM)

Check weekly for:
- Core Web Vitals trends
- Error rates
- Geographic performance
- Mobile vs desktop metrics

---

**Next Steps:**
1. Compress images using TinyPNG or Squoosh
2. Generate favicon from owl logo
3. Deploy and test with Lighthouse
4. Configure Cloudflare caching
5. Monitor performance metrics
