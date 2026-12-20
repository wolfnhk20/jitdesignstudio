# Favicon Setup Instructions

## Quick Steps

1. **Create Favicon from Logo**
   - Use the owl logo from `src/assets/jit-owl.png`
   - Go to https://favicon.io/favicon-converter/
   - Upload the owl image
   - Download the generated favicon package

2. **Add Files to `/public` Folder**
   Extract and place these files:
   ```
   public/
   ├── favicon.ico (16x16, 32x32, 48x48)
   ├── favicon-16x16.png
   ├── favicon-32x32.png
   ├── apple-touch-icon.png (180x180)
   ├── android-chrome-192x192.png
   ├── android-chrome-512x512.png
   └── site.webmanifest
   ```

3. **Update HTML Head Tags**
   
   The HTML head section should include (TanStack Start handles this):
   
   ```html
   <link rel="icon" type="image/x-icon" href="/favicon.ico">
   <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
   <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
   <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
   <link rel="manifest" href="/site.webmanifest">
   ```

## Using Existing Logo

The project already has `src/assets/jit-owl.png` which can be used.

### Online Tools (No Installation Required):
1. **Favicon.io** - https://favicon.io/favicon-converter/
   - Upload PNG
   - Generates all sizes
   - Free, no signup

2. **RealFaviconGenerator** - https://realfavicongenerator.net/
   - More options
   - Generates complete package
   - Preview on different devices

## Alternative: Manual Creation

If you have the logo ready:

```bash
# Using ImageMagick (if installed)
magick convert jit-owl.png -resize 32x32 favicon-32x32.png
magick convert jit-owl.png -resize 16x16 favicon-16x16.png
```

## Testing After Setup

1. Clear browser cache
2. Visit https://jitdesignstudio.in
3. Check browser tab - should show owl icon
4. Test on mobile - check app icon when saved to home screen

## Current Status

- ✅ `public/` folder created
- ✅ `public/sitemap.xml` created
- ✅ `public/robots.txt` created
- ⏳ Favicon files need to be generated and added
- ⏳ HTML head meta tags may need to be added

## Manifest File Template

Save as `public/site.webmanifest`:

```json
{
  "name": "JIT Design Studio",
  "short_name": "JIT Design",
  "description": "Contemporary Indian Interior Design Studio in Pune",
  "icons": [
    {
      "src": "/android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ],
  "theme_color": "#e9c176",
  "background_color": "#0c141e",
  "display": "standalone",
  "start_url": "/"
}
```

---

**Action Required**: Generate favicons from `jit-owl.png` using one of the tools above and place them in the `public/` folder.
