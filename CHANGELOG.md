# Changelog

All notable changes to the Vanguard Wooden UI Kit project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0-alpha.1] - 2026-03-16

### 🎉 New Features

#### WoodToggle Component (NEW)

- Added new physics-based toggle switch component
  - Realistic spring physics animation with overshoot effect
  - Procedural sound effects using Web Audio API
  - 4 size variants (sm, md, lg, xl)
  - Optional decorative screws
  - Loading state with spinner
  - Full accessibility support (ARIA, keyboard navigation)
  - Respects `prefers-reduced-motion` preference
- Props: `checked`, `defaultChecked`, `onCheckedChange`, `species`, `finish`, `size`,
  `withPhysics`, `withSound`, `showScrews`, `label`, `labelPosition`, `disabled`, `loading`, `inverted`

#### Perforated Button Patterns

- Added 4 perforation pattern styles for buttons
  - **Dots**: Classic circular perforations
  - **Lines**: Horizontal line pattern
  - **Grid**: Cross-hatch grid pattern
  - **Diamond**: Diagonal diamond pattern
- Adjustable density (0.0 to 1.0)
- Pure CSS implementation for performance

#### Embossed Text Effects

- Added 4 text effect styles
  - **Flat**: Standard text (default)
  - **Embossed**: Raised 3D appearance
  - **Engraved**: Carved-in effect
  - **Carved**: Deep engraving with shadows
- Uses CSS text-shadow and brightness filters
- Works with all button variants

#### Inverted Color Scheme

- High-contrast inverted color mode
- 85% color inversion with 180° hue rotation
- 20% saturation boost for vibrancy
- Accessibility enhancement for high-contrast needs
- Works with all wood species

#### Decorative Screws

- Authentic brass screw details
- 4 screws positioned at corners
- Phillips head detail with cross slots
- 3D appearance with gradient shading
- Available for buttons and toggles

#### 3D Depth Effect

- Realistic depth and shadow simulation
- Dynamic shadows that respond to interaction
- Elevated appearance with highlight gradients
- Compression effect on press
- Enhanced hover and active states

### 📦 Technical Changes

#### Added

- `src/components/WoodToggle/` - New toggle component directory
  - `WoodToggle.tsx` - Main component implementation
  - `WoodToggle.types.ts` - TypeScript type definitions
  - `WoodToggle.styles.css` - Component styles
  - `index.ts` - Module exports
- `src/components/WoodButton/WoodButton.enhanced.css` - Enhanced button styles
- `src/types/core.ts` - New type exports:
  - `ToggleSize` - Toggle size variants
  - `PerforationPattern` - Perforation pattern types
  - `TextEffect` - Text effect styles

#### Changed

- `src/components/WoodButton/WoodButton.tsx` - Enhanced with new features
- `src/components/WoodButton/WoodButton.types.ts` - Added new props
- `src/components/WoodButton/index.ts` - Updated exports
- `src/index.ts` - Added WoodToggle export
- `src/types/index.ts` - Added new type exports
- `package.json` - Version bumped to 1.0.0-alpha.1

#### Documentation

- `docs/guides/new-features.md` - Comprehensive new features guide
- `.dev_notes/new-features-summary.md` - Release summary
- Updated JSDoc comments throughout

### 📊 Bundle Impact

| Metric | Before | After | Change |
|--------|--------|-------|--------|
| **Bundle Size** | 108.49 KB | 122.71 KB | +14.22 KB |
| **Gzipped** | 19.91 KB | 22.24 KB | +2.33 KB |
| **Modules** | 31 | 36 | +5 |
| **Build Time** | 2.86s | 3.50s | +0.64s |

### ♿ Accessibility

- All new components are fully accessible
- ARIA labels and roles implemented
- Keyboard navigation supported
- Reduced motion preferences respected
- High-contrast mode available (inverted)

### 🎯 Use Cases

- **Premium Interfaces**: Luxury products, high-end dashboards
- **Vintage/Rustic**: Craft products, artisan goods, heritage brands
- **Accessibility**: High-contrast modes, reduced motion support
- **Interactive Controls**: Settings panels, feature toggles

---

## [1.0.0-alpha.0] - 2026-03-16

### Initial Release

#### Components

- WoodPanel - Base container with wood texture
- WoodButton - Interactive button component
- WoodCard - Card container with slots
- WoodNavigation - Responsive navigation menu
- WoodSpeciesShowcase - Wood species display

#### Features

- 4 wood species (Oak, Walnut, Cherry, Mahogany)
- Procedural wood texture generation using SVG filters
- CSS custom properties for theming
- TypeScript support
- Responsive design
- Accessibility support

#### Technical

- React 18.3.1+
- TypeScript 5.9.3
- Vite 5.4.21
- pnpm package manager
- CSS Modules for styling

---

## Version History

| Version | Date | Status | Notes |
|---------|------|--------|-------|
| 1.0.0-alpha.1 | 2026-03-16 | ✅ Released | Physics toggle, perforated buttons, embossed text, inverted colors |
| 1.0.0-alpha.0 | 2026-03-16 | ✅ Released | Initial release with core components |

---

## Upcoming Features (Roadmap)

### v1.0.0-beta.0

- [ ] WoodSlider component
- [ ] WoodInput component
- [ ] WoodModal component
- [ ] Theme switcher component
- [ ] Improved physics engine
- [ ] Custom sound support

### v1.0.0

- [ ] Complete component library
- [ ] Full documentation site
- [ ] Storybook stories
- [ ] Performance optimizations
- [ ] Mobile optimizations
- [ ] Internationalization support

---

**Last Updated:** 2026-03-16  
**Current Version:** 1.0.0-alpha.1
