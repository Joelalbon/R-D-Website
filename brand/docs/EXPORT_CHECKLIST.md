# ATRD Brand Asset Export Checklist

Quality assurance checklist for all brand asset exports.

## Pre-Export Checklist

### Source File Validation

- [ ] Master file is in `source/` directory
- [ ] File is named according to convention: `asset-name-v{N}.{ext}`
- [ ] All layers are properly named and organized
- [ ] No hidden/unnecessary layers
- [ ] Artboards are correctly sized
- [ ] Color mode is appropriate (RGB for digital, CMYK for print)

### Version Control

- [ ] Source file committed to version control
- [ ] Export script/configuration saved
- [ ] Previous exports archived in `exports/YYYY-MM-DD/`

## SVG Export Checklist

### Technical Requirements

- [ ] Clean paths (no unnecessary points)
- [ ] Compound paths properly merged
- [ ] Text converted to outlines (unless web font)
- [ ] No raster images embedded
- [ ] ViewBox is explicitly defined
- [ ] Width/height attributes present or intentionally omitted

### Optimization

- [ ] Run through SVGO or similar optimizer
- [ ] Remove editor metadata (Illustrator, Figma, etc.)
- [ ] Remove unnecessary groups
- [ ] Simplify transforms where possible
- [ ] Validate with W3C SVG validator

### Validation

```bash
# Check SVG is valid XML
xmllint --noout logo.svg

# Check for common issues
svgo logo.svg --pretty --output logo-check.svg
diff logo.svg logo-check.svg
```

## PNG Export Checklist

### Resolution Requirements

| Use Case | DPI | Color Mode | Transparency |
|----------|-----|-----------|--------------|
| Web/UI | 72 | sRGB | Yes |
| Retina/HiDPI | 144 | sRGB | Yes |
| Print | 300 | CMYK or sRGB | Optional |
| Large Format | 150 | sRGB | Optional |

### Size Checklist

- [ ] 16×16 (favicon)
- [ ] 32×32 (favicon, small UI)
- [ ] 64×64 (UI icons)
- [ ] 128×128 (profile images)
- [ ] 256×256 (high-res icons)
- [ ] 512×512 (app icons)
- [ ] 1024×1024 (maximum web)

### Quality Checks

- [ ] No compression artifacts
- [ ] Edges are crisp (not pixelated)
- [ ] Transparency is clean (no matte fringes)
- [ ] File size is reasonable (< 500KB for logos)

## Favicon Export Checklist

### Required Files

- [ ] `favicon.ico` - Multi-resolution ICO (16, 32, 48)
- [ ] `favicon-16x16.png` - Legacy browsers
- [ ] `favicon-32x32.png` - Standard
- [ ] `apple-touch-icon.png` - iOS (180×180)
- [ ] `android-chrome-192x192.png` - Android
- [ ] `android-chrome-512x512.png` - Android splash
- [ ] `site.webmanifest` - PWA manifest

### ICO File Requirements

- [ ] Contains 16×16, 32×32, 48×48 sizes
- [ ] 32-bit color with alpha
- [ ] Optimized file size (< 50KB)

## Social Media Export Checklist

### Facebook / Meta

- [ ] Profile: 180×180px (displays at 176×176)
- [ ] Cover: 820×312px (safe area 640×312)
- [ ] OG Image: 1200×630px (1.91:1 ratio)

### Twitter / X

- [ ] Profile: 400×400px (displays at 200×200)
- [ ] Header: 1500×500px
- [ ] Card Image: 1200×600px (2:1 ratio)
- [ ] Summary Card: 120×120px minimum

### LinkedIn

- [ ] Profile: 300×300px
- [ ] Cover: 1584×396px
- [ ] OG Image: 1200×627px

### GitHub

- [ ] Profile: 500×500px recommended
- [ ] Repository Social: 1280×640px

### File Naming

Format: `platform-purpose-size.png`

Examples:
- `profile-twitter-400x400.png`
- `og-image-1200x630.png`
- `cover-linkedin-1584x396.png`

## Color Asset Export Checklist

### Palette Files

- [ ] ASE (Adobe Swatch Exchange)
- [ ] CLR (macOS Color Palette)
- [ ] JSON (Custom/Token format)
- [ ] CSS (Custom properties)
- [ ] SCSS (Variables)

### Color Values

- [ ] HEX values (6-digit, uppercase)
- [ ] RGB values (0-255)
- [ ] RGBA values with alpha
- [ ] HSL values for design context
- [ ] CMYK values for print (if applicable)
- [ ] Pantone references (if applicable)

### Contrast Validation

- [ ] All color pairs meet WCAG AA
- [ ] Test with contrast checker tool
- [ ] Document minimum sizes for each pair

## Font Export Checklist

### Web Font Package

- [ ] WOFF2 (primary, modern browsers)
- [ ] WOFF (fallback, IE11+)
- [ ] TTF (fallback, older browsers)
- [ ] EOT (IE9, if required)

### Font Files

- [ ] Subset to necessary characters
- [ ] Hinting enabled for small sizes
- [ ] Test rendering on Windows, macOS, Linux
- [ ] Check file sizes (< 100KB per weight ideal)

### CSS Generation

- [ ] @font-face declarations correct
- [ ] Font-display: swap specified
- [ ] Unicode-range specified if subset
- [ ] Font weights correctly mapped

## Post-Export Validation

### File Inspection

- [ ] Open each file in target application
- [ ] Verify dimensions are correct
- [ ] Check color accuracy
- [ ] Confirm transparency (where applicable)

### Browser Testing

- [ ] Chrome / Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari
- [ ] Chrome Mobile

### Integration Testing

- [ ] Favicons display in browser tab
- [ ] Social images unfurl correctly
- [ ] SVGs render at all sizes
- [ ] No console errors

## Documentation Updates

After export completion:

- [ ] Update [ASSET_INDEX.md](ASSET_INDEX.md)
- [ ] Update [manifests/logo-assets.json](../manifests/logo-assets.json)
- [ ] Record export date in changelog
- [ ] Archive previous versions in `exports/`

## Sign-off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Designer | | | |
| Developer | | | |
| QA | | | |

---
*Last updated: 2026-06-14*
