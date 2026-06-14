# ATRD Website Asset Contract

## Overview

This document specifies the contract between the brand asset system and the ATRD website implementation.

## Asset Paths

All website assets are sourced from `/brand/assets/` via build-time copy or CDN reference.

### Logo Assets

| Asset | Source Path | Web Path | Usage |
|-------|-------------|----------|-------|
| Primary Logo | `assets/logo/svg/logo-primary.svg` | `/assets/logo.svg` | Header, footer |
| White Logo | `assets/logo/mono/logo-white.svg` | `/assets/logo-white.svg` | Dark headers |
| Icon Only | `assets/logo/svg/logo-icon.svg` | `/assets/icon.svg` | Favicon source |

### Favicon Package

| Asset | Source | Web Path |
|-------|--------|----------|
| favicon.ico | `assets/logo/favicon/favicon.ico` | `/favicon.ico` |
| 16×16 PNG | `assets/logo/favicon/favicon-16x16.png` | `/favicon-16x16.png` |
| 32×32 PNG | `assets/logo/favicon/favicon-32x32.png` | `/favicon-32x32.png` |
| Apple Touch | `assets/logo/favicon/apple-touch-icon.png` | `/apple-touch-icon.png` |
| Manifest | `assets/logo/favicon/site.webmanifest` | `/site.webmanifest` |

### Social Media Images

| Asset | Source | Meta Tag |
|-------|--------|----------|
| OG Image | `assets/logo/social/og-image.png` | `og:image` |
| Twitter Card | `assets/logo/social/twitter-card.png` | `twitter:image` |

## Design Tokens Integration

### CSS Variables

```css
/* Import from brand system */
@import '/brand/tokens/brand.css';

/* Or inline critical tokens */
:root {
  /* Generated from tokens/brand-tokens.json */
}
```

### Token Categories

| Category | Tokens | Usage |
|----------|--------|-------|
| Colors | `--color-primary`, `--color-secondary` | All color styling |
| Typography | `--font-family-sans`, `--font-family-mono` | Font families |
| Spacing | `--space-1`, `--space-2`, etc. | Margins, padding |
| Breakpoints | `--breakpoint-sm`, etc. | Responsive design |

## Responsive Breakpoints

| Token | Value | Usage |
|-------|-------|-------|
| `--breakpoint-sm` | 640px | Mobile landscape |
| `--breakpoint-md` | 768px | Tablet |
| `--breakpoint-lg` | 1024px | Desktop |
| `--breakpoint-xl` | 1280px | Wide desktop |
| `--breakpoint-2xl` | 1536px | Ultra-wide |

## Logo Sizes by Breakpoint

| Location | < 640px | 640-1024px | > 1024px |
|----------|---------|-----------|----------|
| Header | 24px | 28px | 32px |
| Footer | 20px | 24px | 28px |
| Hero | 48px | 64px | 80px |

## Color Modes

### Light Mode (Default)

```css
background: var(--color-white);
color: var(--color-gray-900);
```

### Dark Mode

```css
background: var(--color-gray-900);
color: var(--color-white);
```

### System Preference

```css
@media (prefers-color-scheme: dark) {
  /* Dark mode styles */
}
```

## Asset Update Workflow

1. **Design Change**: Update source files in `brand/source/`
2. **Export**: Run export scripts per [EXPORT_CHECKLIST.md](EXPORT_CHECKLIST.md)
3. **Copy**: Copy new assets to website `/public` or `/assets`
4. **Token Sync**: Update CSS variables from `brand/tokens/brand.css`
5. **Test**: Verify in staging environment
6. **Deploy**: Push to production

## Cache Strategy

| Asset Type | Cache Duration | Versioning |
|------------|----------------|------------|
| Logos | 1 year | Filename hash |
| Favicons | 1 year | Query string |
| Fonts | 1 year | Filename hash |
| CSS tokens | 1 year | Build hash |

## Accessibility Requirements

- Logo must have alt text: "ATRD"
- Icon-only buttons need aria-label
- Color contrast: WCAG AA minimum (4.5:1 normal, 3:1 large)
- Focus indicators: 2px outline using brand color

## Performance Budget

| Metric | Target |
|--------|--------|
| Logo SVG size | < 10KB |
| Favicon package | < 50KB total |
| CSS tokens | < 5KB |
| Total brand assets | < 100KB |

## Fallback Strategy

### SVG Fallback

```html
<img src="logo.svg" 
     onerror="this.src='logo.png'" 
     alt="ATRD">
```

### Font Fallback

```css
font-family: 'ATRD Sans', -apple-system, BlinkMacSystemFont, sans-serif;
```

## CDN Configuration

If using CDN:

```
https://cdn.atrd.io/brand/v1/logo-primary.svg
```

- Version in path for cache busting
- CORS headers for web fonts
- Brotli compression for SVG/CSS

## Build Integration

### Copy Task

```javascript
// Example build step
copyBrandAssets({
  from: '../brand/assets',
  to: './public/brand',
  patterns: [
    'logo/svg/*.svg',
    'logo/favicon/*',
    'logo/social/*',
    'tokens/brand.css'
  ]
});
```

### Token Injection

```javascript
// Generate CSS custom properties from JSON
const tokens = require('../brand/tokens/brand-tokens.json');
generateCSSVariables(tokens);
```

## Validation

Website must pass:

- [ ] All logo files load without 404
- [ ] Favicons display in all browsers
- [ ] Social images unfurl correctly
- [ ] Colors match token specifications
- [ ] Typography uses brand fonts
- [ ] No layout shifts from logo loading

## Provisional Assets for Development

⚠️ **These are NOT official final assets**

For local development and Windsurf preview only:

| Asset | Location | Usage |
|-------|----------|-------|
| Primary Stacked | `assets/logo/provisional/atrd-logo-primary-stacked-dev-preview.png` | Header, hero sections |
| Horizontal | `assets/logo/provisional/atrd-logo-horizontal-dev-preview.png` | Navigation, footer |
| Icon Only | `assets/logo/provisional/atrd-logo-icon-only-dev-preview.png` | Favicon placeholder |
| Shortmark | `assets/logo/provisional/atrd-shortmark-dev-preview.png` | Compact spaces |

**Important:**
- These are raster crops from the brand guide image
- They have dark backgrounds baked in
- They are NOT transparent PNGs
- They are NOT vector/SVG files
- Official master logo files are still TODO

### Migration Path

1. **Current:** Use provisional assets for layout/dev
2. **Next:** Import or create official vector master files
3. **Final:** Export transparent PNGs and clean SVGs from masters
4. **Launch:** Replace all provisional assets with official exports

## Change Log

| Date | Change | Assets Affected |
|------|--------|-----------------|
| 2026-06-14 | Initial contract | All |
| 2026-06-14 | Added provisional brand guide crops | Provisional assets |

---
*Last updated: 2026-06-14*
*Version: 1.0.1*
