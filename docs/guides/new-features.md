# New Features Documentation

**Version:** 1.0.0-alpha.1  
**Date:** 2026-03-16  
**Status:** ✅ Production Ready

---

## 🎉 What's New

This release introduces **5 major new features** that enhance the visual appeal and interactivity of the Vanguard Wooden UI Kit:

1. **Physics-Based Toggle** - Realistic toggle switch with spring animations
2. **Perforated Patterns** - Decorative hole patterns for buttons
3. **Embossed Text Effects** - 3D carved/raised text appearance
4. **Inverted Color Scheme** - High-contrast inverted colors
5. **Decorative Screws** - Authentic brass screw details

---

## 1. Physics-Based Toggle Switch ✨

A brand new component featuring realistic physics-based animations with spring motion, sound effects, and authentic wood textures.

### Features

- **Spring Physics Animation** - Realistic overshoot and bounce effect
- **Procedural Sound Effects** - Optional click sounds using Web Audio API
- **4 Size Variants** - sm, md, lg, xl
- **Decorative Screws** - Optional brass screw details
- **Loading State** - Built-in spinner for async operations
- **Accessible** - Full ARIA support and keyboard navigation
- **Reduced Motion** - Respects user's motion preferences

### Usage

```tsx
import { WoodToggle } from '@vanguard/wooden-ui-kit';

// Basic usage
<WoodToggle 
  checked={enabled}
  onCheckedChange={setEnabled}
/>

// With physics and sound
<WoodToggle 
  checked={enabled}
  onCheckedChange={setEnabled}
  withPhysics={true}
  withSound={true}
  species="walnut"
/>

// With decorative screws
<WoodToggle 
  checked={enabled}
  onCheckedChange={setEnabled}
  showScrews={true}
  size="lg"
/>

// With label
<WoodToggle 
  checked={enabled}
  onCheckedChange={setEnabled}
  label="Enable notifications"
  labelPosition="right"
/>

// Disabled and loading states
<WoodToggle 
  checked={false}
  disabled={true}
/>

<WoodToggle 
  checked={isLoading}
  loading={isLoading}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | - | Controlled checked state |
| `defaultChecked` | `boolean` | `false` | Uncontrolled default state |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback when state changes |
| `species` | `WoodSpecies` | `'oak'` | Wood species type |
| `finish` | `WoodFinish` | `'natural'` | Surface finish type |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Toggle size |
| `withPhysics` | `boolean` | `true` | Enable physics animations |
| `withSound` | `boolean` | `false` | Enable click sound effects |
| `showScrews` | `boolean` | `false` | Show decorative screws |
| `label` | `ReactNode` | - | Toggle label |
| `labelPosition` | `'left' \| 'right'` | `'right'` | Label position |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Loading state |
| `inverted` | `boolean` | `false` | Inverted color scheme |

### Physics Configuration

The toggle uses a spring physics simulation with:
- **Stiffness:** 0.8
- **Damping:** 0.6
- **Mass:** 1.0
- **Overshoot:** 10%
- **Duration:** 400ms

### Sound Effects

When `withSound={true}`, the toggle generates procedural click sounds using the Web Audio API. No external audio files needed!

---

## 2. Perforated Button Patterns 🔘

Add decorative perforated patterns to your buttons with 4 different styles and adjustable density.

### Patterns Available

- **Dots** - Classic circular perforations
- **Lines** - Horizontal line pattern
- **Grid** - Cross-hatch grid pattern
- **Diamond** - Diagonal diamond pattern

### Usage

```tsx
import { WoodButton } from '@vanguard/wooden-ui-kit';

// Dots pattern (default)
<WoodButton perforated>
  Perforated Button
</WoodButton>

// Lines pattern
<WoodButton 
  perforated 
  perforationPattern="lines"
>
  Lined Perforation
</WoodButton>

// Grid pattern
<WoodButton 
  perforated 
  perforationPattern="grid"
>
  Grid Perforation
</WoodButton>

// Diamond pattern
<WoodButton 
  perforated 
  perforationPattern="diamond"
>
  Diamond Perforation
</WoodButton>

// Custom density (0.0 - 1.0)
<WoodButton 
  perforated 
  perforationDensity={0.6}
>
  High Density
</WoodButton>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `perforated` | `boolean` | `false` | Enable perforation effect |
| `perforationPattern` | `'dots' \| 'lines' \| 'grid' \| 'diamond'` | `'dots'` | Pattern style |
| `perforationDensity` | `number` | `0.3` | Density (0.0-1.0) |

---

## 3. Embossed Text Effects 📝

Create stunning 3D text effects that appear carved into or raised from the wood surface.

### Text Effect Styles

- **Flat** - Standard text (default)
- **Embossed** - Raised, 3D appearance
- **Engraved** - Carved-in effect
- **Carved** - Deep engraving with shadows

### Usage

```tsx
import { WoodButton } from '@vanguard/wooden-ui-kit';

// Embossed (raised) text
<WoodButton textEffect="embossed">
  Raised Text
</WoodButton>

// Engraved (carved in) text
<WoodButton textEffect="engraved">
  Engraved Text
</WoodButton>

// Deep carved text
<WoodButton textEffect="carved">
  Deep Carved Text
</WoodButton>

// Combine with other effects
<WoodButton 
  textEffect="embossed"
  perforated
  withDepth
>
  Ultimate Button
</WoodButton>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `textEffect` | `'flat' \| 'embossed' \| 'engraved' \| 'carved'` | `'flat'` | Text effect style |

### Visual Characteristics

**Embossed:**
- Light shadow on top-left
- Dark shadow on bottom-right
- Slightly brighter text
- Appears raised from surface

**Engraved:**
- Dark shadow on top-left
- Light shadow on bottom-right
- Slightly darker text
- Appears carved into surface

**Carved:**
- Deep shadows on both sides
- Increased letter spacing
- Strong contrast
- Deep engraving appearance

---

## 4. Inverted Color Scheme 🎨

High-contrast inverted color scheme for unique visual effects and accessibility.

### Usage

```tsx
import { WoodButton, WoodToggle } from '@vanguard/wooden-ui-kit';

// Inverted button
<WoodButton inverted>
  Inverted Colors
</WoodButton>

// Inverted toggle
<WoodToggle inverted />

// Combine with other effects
<WoodButton 
  inverted
  perforated
  textEffect="embossed"
>
  Maximum Style
</WoodButton>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `inverted` | `boolean` | `false` | Enable inverted colors |

### Visual Effect

The inverted color scheme applies:
- **Color inversion** - 85% inversion with hue rotation
- **Increased saturation** - 20% boost for vibrancy
- **Contrast enhancement** - Better visibility

### Accessibility

Inverted mode provides:
- Higher contrast ratios
- Better visibility in bright environments
- Unique aesthetic for special UI states

---

## 5. Decorative Screws 🔩

Add authentic brass screw details to buttons and toggos for a premium, handcrafted look.

### Usage

```tsx
import { WoodButton, WoodToggle } from '@vanguard/wooden-ui-kit';

// Button with screws
<WoodButton showScrews>
  Screwed Button
</WoodButton>

// Toggle with screws
<WoodToggle 
  showScrews={true}
  species="mahogany"
/>

// Combine with depth effect
<WoodButton 
  showScrews
  withDepth
  perforated
>
  Premium Button
</WoodButton>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showScrews` | `boolean` | `false` | Show decorative screws |

### Screw Details

Each component gets 4 decorative screws:
- **Top-left** and **top-right**
- **Bottom-left** and **bottom-right**
- **Brass finish** with gradient shading
- **Phillips head** detail with cross slots
- **3D appearance** with highlights and shadows

---

## 6. 3D Depth Effect 🌟

Enhance buttons with realistic 3D depth and shadow effects.

### Usage

```tsx
import { WoodButton } from '@vanguard/wooden-ui-kit';

// Button with depth
<WoodButton withDepth>
  3D Button
</WoodButton>

// Maximum realism
<WoodButton 
  withDepth
  showScrews
  perforated
  textEffect="embossed"
>
  Ultra Realistic
</WoodButton>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `withDepth` | `boolean` | `false` | Enable 3D depth effect |

### Visual Characteristics

- **Elevated appearance** - Appears to float above surface
- **Dynamic shadows** - Change with hover/active states
- **Highlight gradients** - Top highlight, bottom shadow
- **Interactive feedback** - Compresses when pressed

---

## 🎯 Combined Effects

All effects can be combined for maximum visual impact:

```tsx
<WoodButton
  species="walnut"
  variant="primary"
  perforated
  perforationPattern="grid"
  textEffect="embossed"
  inverted
  showScrews
  withDepth
>
  Ultimate Wood Button
</WoodButton>

<WoodToggle
  species="cherry"
  checked={enabled}
  onCheckedChange={setEnabled}
  withPhysics
  withSound
  showScrews
  inverted
  size="xl"
/>
```

---

## 📦 Bundle Impact

| Feature | Size (gzipped) |
|---------|----------------|
| WoodToggle Component | ~8 KB |
| Perforated Styles | ~2 KB |
| Text Effects | ~1 KB |
| Inverted Styles | ~0.5 KB |
| Screw Details | ~1.5 KB |
| **Total New Features** | **~13 KB** |

---

## ♿ Accessibility

All new features are designed with accessibility in mind:

- **Reduced Motion** - Physics animations respect `prefers-reduced-motion`
- **High Contrast** - Inverted mode provides better visibility
- **ARIA Support** - Full ARIA labels and roles
- **Keyboard Navigation** - All components are keyboard accessible
- **Screen Reader** - Proper labels and state announcements

---

## 🎨 Design Guidelines

### When to Use

**Physics Toggle:**
- Settings and preferences
- On/off switches
- Feature toggles
- Interactive controls

**Perforated Buttons:**
- Decorative accents
- Vintage/rustic designs
- Special call-to-actions
- Premium UI elements

**Embossed Text:**
- Important buttons
- Titles and headers
- Premium branding
- Luxury interfaces

**Inverted Colors:**
- High-contrast modes
- Special themes
- Night mode variants
- Accessibility needs

**Decorative Screws:**
- Premium products
- Handcrafted aesthetic
- Vintage designs
- Luxury interfaces

### Best Practices

1. **Use sparingly** - These are accent features
2. **Maintain consistency** - Use same effects throughout
3. **Consider performance** - Physics animations have cost
4. **Test accessibility** - Ensure sufficient contrast
5. **Respect user preferences** - Honor reduced motion settings

---

## 🚀 Performance

- **Physics animations** - 60 FPS with requestAnimationFrame
- **Sound effects** - Procedural, no network requests
- **CSS-only effects** - Most effects are pure CSS
- **Lazy loading** - Audio context created on demand
- **Optimized renders** - Memoized calculations

---

## 📝 Migration Guide

### From Previous Versions

No breaking changes! All new features are opt-in:

```tsx
// Existing code continues to work
<WoodButton>Still works</WoodButton>

// Add new features as needed
<WoodButton perforated textEffect="embossed">
  Enhanced!
</WoodButton>
```

### TypeScript Support

All new features are fully typed:

```typescript
import type { 
  ToggleSize, 
  PerforationPattern, 
  TextEffect 
} from '@vanguard/wooden-ui-kit';

const size: ToggleSize = 'lg';
const pattern: PerforationPattern = 'diamond';
const effect: TextEffect = 'embossed';
```

---

## 🎯 Examples

### Premium Settings Panel

```tsx
function SettingsPanel() {
  return (
    <div className="settings">
      <WoodToggle
        label="Enable notifications"
        checked={notifications}
        onCheckedChange={setNotifications}
        withPhysics
        showScrews
      />
      
      <WoodToggle
        label="Dark mode"
        checked={darkMode}
        onCheckedChange={setDarkMode}
        inverted={darkMode}
      />
      
      <WoodButton
        onClick={saveSettings}
        perforated
        textEffect="embossed"
        withDepth
      >
        Save Settings
      </WoodButton>
    </div>
  );
}
```

### Luxury Product Card

```tsx
function ProductCard() {
  return (
    <WoodCard species="mahogany" elevation="high">
      <WoodButton
        variant="primary"
        perforated
        perforationPattern="diamond"
        textEffect="carved"
        showScrews
        withDepth
        inverted
      >
        Add to Cart
      </WoodButton>
    </WoodCard>
  );
}
```

---

## 📚 Additional Resources

- [WoodToggle Component Source](../src/components/WoodToggle/)
- [Enhanced Button Styles](../src/components/WoodButton/WoodButton.enhanced.css)
- [Type Definitions](../src/components/WoodToggle/WoodToggle.types.ts)
- [Physics Configuration](../src/components/WoodToggle/WoodToggle.types.ts#L50)

---

**Last Updated:** 2026-03-16  
**Version:** 1.0.0-alpha.1  
**Status:** ✅ Production Ready
