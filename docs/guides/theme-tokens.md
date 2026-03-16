# Theme Token System - Usage Guide

**Vanguard Wooden UI Kit** | Version 1.0.0

A comprehensive guide to using, customizing, and extending the theme token system for the Vanguard Wooden UI Kit.

---

## Table of Contents

1. [Overview](#overview)
2. [Quick Start](#quick-start)
3. [CSS Custom Properties](#css-custom-properties)
4. [React Theme Provider](#react-theme-provider)
5. [Wood Species](#wood-species)
6. [Customization](#customization)
7. [Extending the System](#extending-the-system)
8. [Token Reference](#token-reference)
9. [Best Practices](#best-practices)
10. [Troubleshooting](#troubleshooting)

---

## Overview

The Vanguard Wooden UI Kit theme token system provides a comprehensive, type-safe approach to theming with:

- **4 Wood Species**: Oak, Walnut, Cherry, and Mahogany
- **Light/Dark Modes**: Automatic system detection with manual override
- **CSS Custom Properties**: Full theming via CSS variables
- **React Integration**: Context provider and hooks for React applications
- **Persistence**: User preferences saved to localStorage
- **Extensibility**: Easy to add new wood species or customize existing ones

### Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Theme Provider                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Tokens    │  │   Species   │  │   State Management  │  │
│  │   (CSS)     │  │   Config    │  │   (React Context)   │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│  Components   │    │   Hooks       │    │  Utilities    │
│  (Styled)     │    │  (useTheme)   │    │  (Helpers)    │
└───────────────┘    └───────────────┘    └───────────────┘
```

---

## Quick Start

### 1. Install and Import

```tsx
// Import the theme provider and CSS
import { ThemeProvider } from './src/theme';
import './src/theme/tokens.css';
```

### 2. Wrap Your Application

```tsx
function App() {
  return (
    <ThemeProvider>
      {/* Your application */}
      <MainContent />
    </ThemeProvider>
  );
}
```

### 3. Use Theme in Components

```tsx
import { useTheme, useThemeMode, useWoodSpecies } from './src/theme';

function MyComponent() {
  const { woodSpecies, mode } = useTheme();
  const { isDark, toggleMode } = useThemeMode();
  const { config: speciesConfig } = useWoodSpecies();

  return (
    <div style={{ 
      background: `var(--${woodSpecies}-primary-medium)`,
      color: isDark ? 'var(--text-primary)' : 'var(--text-inverse)'
    }}>
      <button onClick={toggleMode}>
        Toggle {isDark ? 'Light' : 'Dark'} Mode
      </button>
      <p>Current wood: {speciesConfig.name}</p>
    </div>
  );
}
```

---

## CSS Custom Properties

### Accessing Tokens

All theme tokens are available as CSS custom properties:

```css
/* Use in CSS */
.button {
  background-color: var(--wood-oak-medium);
  color: var(--text-primary);
  padding: var(--padding-md);
  border-radius: var(--radius-wood-md);
  box-shadow: var(--shadow-wood-md);
  transition: all var(--duration-normal) var(--ease-out);
}

.button:hover {
  background-color: var(--state-hover-overlay);
  transform: var(--transform-scale-hover);
}
```

### Token Categories

| Category | Prefix | Example |
|----------|--------|---------|
| Wood Colors | `--wood-{species}-*` | `--wood-oak-dark` |
| Semantic Colors | `--bg-*`, `--text-*`, `--border-*` | `--bg-primary` |
| State Colors | `--state-*` | `--state-hover-overlay` |
| Texture | `--texture-*` | `--texture-oak-base-frequency` |
| Spacing | `--space-*`, `--padding-*`, `--gap-*` | `--space-4` |
| Typography | `--font-*`, `--line-height-*` | `--font-size-lg` |
| Animation | `--duration-*`, `--ease-*` | `--duration-normal` |
| Shadows | `--elevation-*`, `--shadow-*` | `--shadow-wood-lg` |
| Z-Index | `--z-index-*` | `--z-index-modal` |
| Breakpoints | `--breakpoint-*`, `--container-*` | `--breakpoint-md` |
| Opacity | `--opacity-*` | `--opacity-grain-base` |

---

## React Theme Provider

### Basic Usage

```tsx
import { ThemeProvider, useTheme } from './src/theme';

// Wrap your app
function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}

// Use in components
function Dashboard() {
  const theme = useTheme();
  
  return (
    <div data-wood-species={theme.woodSpecies}>
      {/* Content */}
    </div>
  );
}
```

### Provider Props

```tsx
<ThemeProvider
  defaultSpecies="walnut"           // Initial wood species
  defaultMode="dark"                // Initial theme mode
  persist={true}                    // Save to localStorage
  respectSystemPreference={true}    // Follow OS theme
  onThemeChange={(state) => {}}     // Callback on change
  className="custom-theme-class"    // Additional class
>
  {children}
</ThemeProvider>
```

### Available Hooks

#### useTheme

Complete theme context:

```tsx
const {
  // State
  woodSpecies,      // Current species ('oak' | 'walnut' | 'cherry' | 'mahogany')
  mode,             // Current mode ('light' | 'dark')
  isLoading,        // Loading state
  isUserOverride,   // User has manually changed theme
  
  // Actions
  setWoodSpecies,   // (species) => void
  setMode,          // (mode) => void
  toggleMode,       // () => void
  resetToSystem,    // () => void
  
  // Helpers
  availableSpecies, // WoodSpeciesConfig[]
  getCurrentSpecies,// () => WoodSpeciesConfig
  getCssVar,        // (tokenName) => string
  getTokenValue,    // (tokenName) => string
} = useTheme();
```

#### useThemeMode

Simplified mode management:

```tsx
const {
  mode,       // 'light' | 'dark'
  setMode,    // (mode) => void
  toggleMode, // () => void
  isDark,     // boolean
  isLight,    // boolean
} = useThemeMode();
```

#### useWoodSpecies

Simplified species management:

```tsx
const {
  species,    // WoodSpecies
  setSpecies, // (species) => void
  config,     // WoodSpeciesConfig
} = useWoodSpecies();
```

### Built-in Components

#### ThemeToggleButton

```tsx
import { ThemeToggleButton } from './src/theme';

// Basic usage
<ThemeToggleButton />

// With custom children
<ThemeToggleButton>
  <SunIcon /> {mode} Mode
</ThemeToggleButton>

// Icon only
<ThemeToggleButton iconOnly />
```

#### WoodSpeciesSelector

```tsx
import { WoodSpeciesSelector } from './src/theme';

// Horizontal layout (default)
<WoodSpeciesSelector />

// Vertical layout
<WoodSpeciesSelector layout="vertical" />

// Grid layout
<WoodSpeciesSelector layout="grid" />

// Without preview swatches
<WoodSpeciesSelector showPreview={false} />
```

---

## Wood Species

### Available Species

| Species | Characteristics | Best For |
|---------|----------------|----------|
| **Oak** | Warm, prominent grain, golden tones | Classic, traditional interfaces |
| **Walnut** | Dark, fine grain, chocolate tones | Premium, luxury applications |
| **Cherry** | Reddish-brown, subtle grain, warm | Educational, healthcare, hospitality |
| **Mahogany** | Deep red-brown, straight grain, luxurious | High-end brands, executive dashboards |

### Species Configuration Structure

```typescript
interface WoodSpeciesConfig {
  id: 'oak' | 'walnut' | 'cherry' | 'mahogany';
  name: string;
  description: string;
  colors: {
    dark: string;
    medium: string;
    light: string;
    gold: string;
    goldMuted: string;
  };
  filters: {
    baseFrequency: number;
    numOctaves: number;
    seed: number;
    grainScale: number;
    grainRotation: number;
    growthRingSpacing: number;
    growthRingWidth: number;
    knotFrequency: number;
    knotSize: number;
    knotBlur: number;
  };
  grainPattern: string;
  recommendedUses: string[];
  className: string;
  dataAttribute: string;
}
```

### Switching Species

```tsx
// Programmatically
const { setWoodSpecies } = useTheme();
setWoodSpecies('walnut');

// Via data attribute
<div data-wood-species="cherry">
  {/* Content with cherry theme */}
</div>

// Via CSS class
<div className="wood-mahogany">
  {/* Content with mahogany theme */}
</div>
```

---

## Customization

### Overriding Default Tokens

Create a custom CSS file that imports and overrides tokens:

```css
/* custom-theme.css */
@import './src/theme/tokens.css';

:root {
  /* Override specific tokens */
  --wood-oak-gold: #d4af37;
  --duration-normal: 250ms;
  --radius-wood-md: 6px;
  
  /* Add custom tokens */
  --custom-accent: #ff6b6b;
}

/* Override dark mode */
[data-theme='dark'] {
  --bg-primary: #12100e;
  --text-primary: #f0f0f0;
}
```

### Custom Wood Species

```typescript
import { createCustomWoodSpecies } from './src/theme';

const rosewood = createCustomWoodSpecies({
  id: 'rosewood',
  name: 'Rosewood',
  description: 'Exotic dark wood with rich purple-brown tones',
  colors: {
    dark: '#2d1f2e',
    medium: '#5c3a4d',
    light: '#8b5a6f',
    gold: '#7a4a5e',
    goldMuted: 'rgba(122, 74, 94, 0.3)',
  },
  filters: {
    baseFrequency: 0.016,
    numOctaves: 4,
    seed: 55,
    grainScale: 1.05,
    grainRotation: 3,
    growthRingSpacing: 75,
    growthRingWidth: 1.6,
    knotFrequency: 0.004,
    knotSize: 9,
    knotBlur: 2.8,
  },
  grainPattern: 'Fine, interlocking grain with purple-brown coloration',
  recommendedUses: ['Luxury products', 'Musical instruments', 'Premium furniture'],
});
```

### Runtime Theme Switching

```tsx
function ThemeSwitcher() {
  const { setWoodSpecies, setMode, toggleMode } = useTheme();
  
  return (
    <div>
      <select 
        onChange={(e) => setWoodSpecies(e.target.value as WoodSpecies)}
      >
        <option value="oak">Oak</option>
        <option value="walnut">Walnut</option>
        <option value="cherry">Cherry</option>
        <option value="mahogany">Mahogany</option>
      </select>
      
      <button onClick={toggleMode}>
        Toggle Theme
      </button>
    </div>
  );
}
```

### System Preference Integration

```tsx
// Respect system preference by default
<ThemeProvider respectSystemPreference={true}>
  {/* Automatically follows OS theme */}
</ThemeProvider>

// Manual override with reset option
function ThemeControls() {
  const { mode, setMode, resetToSystem, isUserOverride } = useThemeMode();
  
  return (
    <div>
      <button onClick={() => setMode('light')}>Light</button>
      <button onClick={() => setMode('dark')}>Dark</button>
      {isUserOverride && (
        <button onClick={resetToSystem}>Use System</button>
      )}
    </div>
  );
}
```

---

## Extending the System

### Adding New Wood Species

1. **Define the configuration:**

```typescript
// src/theme/woodSpecies.ts
export const teak: WoodSpeciesConfig = {
  id: 'teak',
  name: 'Teak',
  description: 'Golden-brown tropical hardwood with natural oils',
  colors: {
    dark: '#3d2f1f',
    medium: '#7c6342',
    light: '#b8956a',
    gold: '#9c7a4a',
    goldMuted: 'rgba(156, 122, 74, 0.3)',
  },
  filters: {
    baseFrequency: 0.014,
    numOctaves: 4,
    seed: 88,
    grainScale: 1.1,
    grainRotation: 0,
    growthRingSpacing: 85,
    growthRingWidth: 1.8,
    knotFrequency: 0.006,
    knotSize: 11,
    knotBlur: 3.2,
  },
  grainPattern: 'Straight to wavy grain with natural oil sheen',
  recommendedUses: ['Outdoor applications', 'Marine interfaces', 'Garden apps'],
  className: 'wood-teak',
  dataAttribute: 'teak',
};
```

2. **Add to exports:**

```typescript
export const woodSpecies: WoodSpeciesConfig[] = [
  oak,
  walnut,
  cherry,
  mahogany,
  teak, // Add new species
];
```

3. **Add CSS variables:**

```css
/* tokens.css */
:root {
  /* TEAK - Golden-brown tropical hardwood */
  --wood-teak-dark: #3d2f1f;
  --wood-teak-medium: #7c6342;
  --wood-teak-light: #b8956a;
  --wood-teak-gold: #9c7a4a;
  --wood-teak-gold-muted: rgba(156, 122, 74, 0.3);
  
  --texture-teak-base-frequency: 0.014;
  --texture-teak-num-octaves: 4;
  --texture-teak-seed: 88;
  /* ... etc */
}

[data-wood-species='teak'],
.wood-teak {
  --wood-primary-dark: var(--wood-teak-dark);
  --wood-primary-medium: var(--wood-teak-medium);
  /* ... etc */
}
```

### Creating Custom Token Categories

```css
/* Add to tokens.css */
:root {
  /* Component-specific tokens */
  --button-primary-bg: var(--wood-primary-medium);
  --button-primary-hover: var(--wood-primary-light);
  --button-primary-text: var(--text-inverse);
  
  --card-bg: var(--bg-surface);
  --card-shadow: var(--shadow-wood-md);
  --card-radius: var(--radius-wood-lg);
}
```

### TypeScript Type Extensions

```typescript
// Extend the WoodSpecies type
declare module './src/theme/tokens' {
  type WoodSpecies = 'oak' | 'walnut' | 'cherry' | 'mahogany' | 'teak';
}
```

---

## Token Reference

### Color Tokens

#### Wood Species Colors

| Token | Oak | Walnut | Cherry | Mahogany |
|-------|-----|--------|--------|----------|
| `--wood-{species}-dark` | `#3d2817` | `#2a1f1a` | `#4a2820` | `#3a1f1a` |
| `--wood-{species}-medium` | `#8b6f47` | `#5c4033` | `#8b4533` | `#6b3027` |
| `--wood-{species}-light` | `#d4b483` | `#a08060` | `#c97859` | `#a05040` |
| `--wood-{species}-gold` | `#c9a959` | `#8b7355` | `#b86848` | `#8b4030` |

#### Semantic Colors (Light Mode)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#f5f0e8` | Main background |
| `--bg-secondary` | `#e8e0d5` | Secondary backgrounds |
| `--bg-surface` | `#ffffff` | Card/component surfaces |
| `--text-primary` | `#2a1f1a` | Primary text |
| `--text-secondary` | `#5c4033` | Secondary text |
| `--border-default` | `#d9cfc2` | Default borders |
| `--border-focus` | `#c9a959` | Focus states |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `0.25rem` (4px) | Micro spacing |
| `--space-2` | `0.5rem` (8px) | Tight spacing |
| `--space-3` | `0.75rem` (12px) | Base spacing |
| `--space-4` | `1rem` (16px) | Standard spacing |
| `--space-6` | `1.5rem` (24px) | Comfortable spacing |
| `--space-8` | `2rem` (32px) | Section spacing |

### Typography Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--font-family-display` | Cormorant Garamond | Headings |
| `--font-family-body` | Inter | Body text |
| `--font-size-base` | `1rem` (16px) | Base font size |
| `--font-size-lg` | `1.125rem` (18px) | Large text |
| `--font-size-xl` | `1.25rem` (20px) | Extra large |
| `--font-weight-medium` | `500` | Medium weight |
| `--font-weight-semibold` | `600` | Semibold |

### Animation Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | `100ms` | Quick feedback |
| `--duration-normal` | `200ms` | Standard transitions |
| `--duration-slow` | `300ms` | Deliberate animations |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Exit animations |
| `--ease-wood` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Custom wood easing |

### Shadow Tokens

| Token | Usage |
|-------|-------|
| `--shadow-wood-sm` | Subtle depth |
| `--shadow-wood-md` | Standard elevation |
| `--shadow-wood-lg` | Prominent depth |
| `--shadow-wood-xl` | Maximum elevation |
| `--shadow-wood-inner-*` | Carved/inset effects |
| `--glow-gold-*` | Gold accent glows |

---

## Best Practices

### 1. Use Semantic Tokens

```css
/* ✅ Good - Semantic */
.button {
  background: var(--wood-primary-medium);
  color: var(--text-inverse);
}

/* ❌ Avoid - Hardcoded values */
.button {
  background: #8b6f47;
  color: white;
}
```

### 2. Leverage State Tokens

```css
/* ✅ Good - Built-in states */
.card {
  transition: all var(--duration-normal) var(--ease-out);
}

.card:hover {
  background: var(--state-hover-overlay);
  transform: var(--transform-scale-hover);
}

/* ❌ Avoid - Custom states */
.card:hover {
  background: rgba(0, 0, 0, 0.05);
  transform: scale(1.02);
}
```

### 3. Respect User Preferences

```tsx
// ✅ Good - Use theme hooks
function ThemedComponent() {
  const { mode } = useThemeMode();
  return <div className={mode === 'dark' ? 'dark' : 'light'} />;
}

// ❌ Avoid - Manual detection
function ThemedComponent() {
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  // ...
}
```

### 4. Use Wood-Specific Radius

```css
/* ✅ Good - Wood-specific */
.component {
  border-radius: var(--radius-wood-md);
}

/* ❌ Generic radius */
.component {
  border-radius: var(--radius-md);
}
```

### 5. Layer Shadows Appropriately

```css
/* ✅ Good - Layered shadows */
.card {
  box-shadow: 
    var(--shadow-wood-md),
    var(--shadow-wood-inner-sm);
}

/* ❌ Single shadow */
.card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

### 6. Animate Grain Subtly

```css
/* ✅ Good - Subtle grain animation */
.wood-surface {
  animation: grain-shift var(--grain-animation-duration) 
    var(--grain-animation-iteration) 
    var(--grain-animation-direction);
}

/* ❌ Avoid - No animation or too fast */
.wood-surface {
  animation: grain-shift 0.5s infinite;
}
```

---

## Troubleshooting

### Theme Not Applying

**Problem:** CSS variables not working

**Solutions:**
1. Ensure `tokens.css` is imported
2. Check that ThemeProvider wraps your components
3. Verify CSS custom property syntax: `var(--token-name)`

```tsx
// ✅ Correct
import './src/theme/tokens.css';

// ❌ Missing import
// No CSS file imported
```

### Species Not Switching

**Problem:** Wood species change not reflecting

**Solutions:**
1. Check data attribute is set correctly
2. Verify species ID is valid
3. Clear browser cache if needed

```tsx
// ✅ Correct
<div data-wood-species="walnut">

// ❌ Invalid species
<div data-wood-species="pine"> {/* Not defined */}
```

### Dark Mode Not Working

**Problem:** Dark mode toggle has no effect

**Solutions:**
1. Ensure ThemeProvider has `persist={true}`
2. Check for CSS specificity issues
3. Verify dark mode styles are loaded

```css
/* Check this exists in tokens.css */
[data-theme='dark'],
.dark {
  --bg-primary: #1a1510;
  /* ... */
}
```

### TypeScript Errors

**Problem:** Type errors with wood species

**Solutions:**
1. Import types from correct location
2. Use type guards for validation

```typescript
// ✅ Correct
import type { WoodSpecies } from './src/theme';

const species: WoodSpecies = 'oak';

// ✅ With validation
if (isValidSpecies(input)) {
  setWoodSpecies(input);
}
```

### Performance Issues

**Problem:** Theme switching causes lag

**Solutions:**
1. Use CSS custom properties (they're performant)
2. Avoid inline styles for theme values
3. Batch theme updates

```tsx
// ✅ Good - CSS variables
<div className="themed-component" />

// ❌ Avoid - Inline styles
<div style={{ 
  background: theme.colors.background,
  color: theme.colors.text 
}} />
```

---

## Additional Resources

- [CSS Custom Properties Spec](https://www.w3.org/TR/css-variables-1/)
- [React Context API](https://react.dev/reference/react/useContext)
- [WCAG Color Contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Design Tokens W3C Draft](https://trac.w3.org/design-tokens/)

---

**Vanguard Wooden UI Kit** | Theme Token System v1.0.0

For issues and contributions, please refer to the project repository.
