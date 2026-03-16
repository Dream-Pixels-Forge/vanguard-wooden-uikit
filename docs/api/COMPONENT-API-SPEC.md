# Vanguard Wooden UI Kit - Complete API Specification

**Version:** 1.0.0
**Last Updated:** 2026-03-16
**Status:** Ready for Implementation

---

## Table of Contents

1. [Type Definitions](#1-type-definitions)
2. [WoodPanel Component](#2-woodpanel-component)
3. [WoodButton Component](#3-woodbutton-component)
4. [WoodCard Component](#4-woodcard-component)
5. [WoodNavigation Component](#5-woodnavigation-component)
6. [WoodSpeciesShowcase Component](#6-woodspeciesshowcase-component)
7. [CSS Custom Properties Reference](#7-css-custom-properties-reference)
8. [Accessibility Guidelines](#8-accessibility-guidelines)

---

## 1. Type Definitions

### 1.1 Core Types

```typescript
// src/types/index.ts

/**
 * Available wood species for components
 */
export type WoodSpecies = 'oak' | 'walnut' | 'cherry' | 'mahogany';

/**
 * Wood finish variants
 */
export type WoodFinish = 'matte' | 'satin' | 'gloss' | 'natural' | 'distressed';

/**
 * Button variant types
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/**
 * Button size options
 */
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Card elevation levels
 */
export type CardElevation = 'low' | 'medium' | 'high';

/**
 * Navigation item structure
 */
export interface NavItem {
  /** Unique identifier for the nav item */
  id: string;
  /** Display label */
  label: string;
  /** Navigation URL/route */
  href: string;
  /** Optional icon component */
  icon?: React.ReactNode;
  /** Child navigation items for dropdowns */
  children?: NavItem[];
  /** Whether the item is currently active */
  active?: boolean;
  /** Whether the item is disabled */
  disabled?: boolean;
}

/**
 * Wood species color palette
 */
export interface WoodSpeciesColors {
  dark: string;
  medium: string;
  light: string;
  gold: string;
}

/**
 * Texture configuration options
 */
export interface WoodTextureOptions {
  species: WoodSpecies;
  finish?: WoodFinish;
  grainIntensity?: number;
  growthRings?: boolean;
  knots?: boolean;
  knotCount?: number;
  lightingAngle?: number;
  lightingIntensity?: number;
}

/**
 * Theme context shape
 */
export interface WoodThemeContext {
  species: WoodSpecies;
  finish: WoodFinish;
  colors: WoodSpeciesColors;
  updateSpecies: (species: WoodSpecies) => void;
  updateFinish: (finish: WoodFinish) => void;
}
```

### 1.2 Shared Props Interface

```typescript
// src/types/props.ts

import { WoodSpecies, WoodFinish } from './index';

/**
 * Base props shared across all wood components
 */
export interface BaseWoodProps {
  /** Wood species for texture (inherited from theme if not provided) */
  species?: WoodSpecies;
  
  /** Finish variant (inherited from theme if not provided) */
  finish?: WoodFinish;
  
  /** Grain intensity (0-1, default: 0.3) */
  grainIntensity?: number;
  
  /** Enable growth rings effect (default: false) */
  withGrowthRings?: boolean;
  
  /** Enable knot effects (default: false) */
  withKnots?: boolean;
  
  /** Number of knots (default: 0, max: 5) */
  knotCount?: number;
  
  /** Lighting angle in degrees (default: 45) */
  lightingAngle?: number;
  
  /** Lighting intensity (0-1, default: 0.5) */
  lightingIntensity?: number;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Inline style overrides */
  style?: React.CSSProperties;
  
  /** Test ID for testing */
  'data-testid'?: string;
}
```

---

## 2. WoodPanel Component

### 2.1 Overview

**File:** `/src/components/WoodPanel/WoodPanel.tsx`

The foundational container component that applies authentic wood textures to any content area. All other wood components extend from this base.

### 2.2 TypeScript Interface

```typescript
// src/components/WoodPanel/types.ts

import { HTMLAttributes, ReactNode } from 'react';
import { BaseWoodProps, WoodSpecies, WoodFinish } from '../../types';

export interface WoodPanelProps 
  extends Omit<HTMLAttributes<HTMLDivElement>, 'role'>, 
          BaseWoodProps {
  
  /** 
   * Varnish finish type
   * @default 'natural'
   */
  varnish?: 'matte' | 'satin' | 'gloss';
  
  /** 
   * Panel variant
   * @default 'flat'
   */
  variant?: 'flat' | 'raised' | 'inset' | 'framed';
  
  /** 
   * Enable subtle grain animation
   * @default false
   */
  animated?: boolean;
  
  /** 
   * Border radius preset
   * @default 'md'
   */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  
  /** 
   * Padding preset
   * @default 'none'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** 
   * ARIA role for semantic HTML
   * @default 'region'
   */
  role?: HTMLAttributes<HTMLDivElement>['role'];
  
  /** Child components */
  children?: ReactNode;
}

export interface WoodPanelRef {
  element: HTMLDivElement | null;
  focus: () => void;
}
```

### 2.3 Prop Table

| Name | Type | Default | Description | Required |
|------|------|---------|-------------|----------|
| `species` | `'oak' \| 'walnut' \| 'cherry' \| 'mahogany'` | `'oak'` | Wood species for texture | No |
| `finish` | `'matte' \| 'satin' \| 'gloss' \| 'natural' \| 'distressed'` | `'natural'` | Wood finish variant | No |
| `varnish` | `'matte' \| 'satin' \| 'gloss'` | `'natural'` | Varnish finish type | No |
| `variant` | `'flat' \| 'raised' \| 'inset' \| 'framed'` | `'flat'` | Panel visual variant | No |
| `grainIntensity` | `number` (0-1) | `0.3` | Intensity of wood grain effect | No |
| `withGrowthRings` | `boolean` | `false` | Enable growth rings effect | No |
| `withKnots` | `boolean` | `false` | Enable knot effects | No |
| `knotCount` | `number` (0-5) | `0` | Number of decorative knots | No |
| `lightingAngle` | `number` (0-360) | `45` | Lighting angle in degrees | No |
| `lightingIntensity` | `number` (0-1) | `0.5` | Lighting intensity | No |
| `animated` | `boolean` | `false` | Enable subtle grain animation | No |
| `radius` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Border radius preset | No |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'none'` | Internal padding preset | No |
| `role` | `string` | `'region'` | ARIA role for accessibility | No |
| `className` | `string` | - | Additional CSS classes | No |
| `style` | `CSSProperties` | - | Inline style overrides | No |
| `children` | `ReactNode` | - | Child components | No |
| `data-testid` | `string` | - | Test identifier | No |

### 2.4 Usage Examples

#### Basic Usage

```tsx
import { WoodPanel } from 'vanguard-wooden-uikit';

// Default oak panel
<WoodPanel>
  <h2>Default Oak Panel</h2>
  <p>Content goes here</p>
</WoodPanel>

// Walnut with gloss finish
<WoodPanel 
  species="walnut" 
  varnish="gloss"
  className="p-6"
>
  <h2>Walnut Gloss Panel</h2>
</WoodPanel>

// Cherry with growth rings and knots
<WoodPanel 
  species="cherry"
  withGrowthRings
  withKnots
  knotCount={2}
  grainIntensity={0.5}
>
  <h2>Authentic Cherry Wood</h2>
</WoodPanel>
```

#### Advanced Usage

```tsx
// Raised panel with custom lighting
<WoodPanel
  species="mahogany"
  variant="raised"
  varnish="satin"
  lightingAngle={60}
  lightingIntensity={0.7}
  radius="lg"
  padding="xl"
  animated
>
  <section aria-labelledby="featured-heading">
    <h2 id="featured-heading">Featured Content</h2>
    <p>With enhanced lighting and animation</p>
  </section>
</WoodPanel>

// Inset panel for forms
<WoodPanel
  variant="inset"
  varnish="matte"
  role="form"
  aria-label="Contact form background"
>
  <form>
    {/* Form fields */}
  </form>
</WoodPanel>
```

### 2.5 CSS Custom Properties

```css
/* Exposed CSS Custom Properties for WoodPanel */
.wood-panel {
  /* Wood Species Colors */
  --wood-dark: var(--oak-dark, #3d2817);
  --wood-medium: var(--oak-medium, #6b4423);
  --wood-light: var(--oak-light, #8b5a2b);
  --wood-gold: var(--oak-gold, #c9a227);
  
  /* Texture Controls */
  --wood-grain-intensity: 0.3;
  --wood-grain-frequency: 0.02;
  --wood-grain-octaves: 5;
  
  /* Finish Controls */
  --wood-varnish-gloss: 0.5;
  --wood-varnish-reflectivity: 0.3;
  
  /* Lighting */
  --wood-lighting-angle: 45deg;
  --wood-lighting-elevation: 60deg;
  --wood-lighting-intensity: 0.5;
  
  /* Effects */
  --wood-growth-rings-opacity: 0;
  --wood-knots-opacity: 0;
  --wood-shadow-elevation: 0;
  
  /* Animation */
  --wood-grain-animation: none;
  
  /* Dimensions */
  --wood-radius: 0.5rem;
  --wood-padding: 0;
}

/* Species-specific overrides */
.wood-panel[data-species="walnut"] {
  --wood-dark: var(--walnut-dark, #1a0f0a);
  --wood-medium: var(--walnut-medium, #3d2817);
  --wood-light: var(--walnut-light, #5d3a1a);
  --wood-gold: var(--walnut-gold, #8b6f47);
}

.wood-panel[data-species="cherry"] {
  --wood-dark: var(--cherry-dark, #2d1810);
  --wood-medium: var(--cherry-medium, #5d3a2a);
  --wood-light: var(--cherry-light, #8b5a47);
  --wood-gold: var(--cherry-gold, #d4a574);
}

.wood-panel[data-species="mahogany"] {
  --wood-dark: var(--mahogany-dark, #1f1108);
  --wood-medium: var(--mahogany-medium, #3d1f12);
  --wood-light: var(--mahogany-light, #5d2f1a);
  --wood-gold: var(--mahogany-gold, #8b4513);
}
```

### 2.6 Accessibility Considerations

1. **Semantic HTML**: Use appropriate `role` prop (`region`, `article`, `section`, `group`)
2. **ARIA Labels**: Provide `aria-label` or `aria-labelledby` for panels without visible headings
3. **Focus Management**: If panel is interactive, ensure it's focusable with visible focus indicator
4. **Reduced Motion**: Respect `prefers-reduced-motion` when `animated={true}`
5. **Color Contrast**: Ensure text content maintains 4.5:1 contrast ratio against wood background
6. **Screen Reader Support**: Hide decorative grain/knot elements with `aria-hidden="true"`

```tsx
// Accessible WoodPanel example
<WoodPanel
  species="walnut"
  role="region"
  aria-labelledby="panel-heading"
  aria-describedby="panel-description"
>
  <h2 id="panel-heading">Panel Title</h2>
  <p id="panel-description">Panel description for screen readers</p>
</WoodPanel>
```

### 2.7 Slot Definitions

WoodPanel does not define specific slots. Children are rendered directly.

---

## 3. WoodButton Component

### 3.1 Overview

**File:** `/src/components/WoodButton/WoodButton.tsx`

Interactive button component with authentic wood texture, tactile feedback, and comprehensive state management.

### 3.2 TypeScript Interface

```typescript
// src/components/WoodButton/types.ts

import { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { BaseWoodProps, ButtonVariant, ButtonSize } from '../../types';

export interface WoodButtonProps 
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'>, 
          BaseWoodProps {
  
  /** 
   * Button variant
   * @default 'primary'
   */
  variant?: ButtonVariant;
  
  /** 
   * Button size
   * @default 'md'
   */
  size?: ButtonSize;
  
  /** 
   * Loading state
   * @default false
   */
  isLoading?: boolean;
  
  /** 
   * Left icon component
   */
  leftIcon?: ReactNode;
  
  /** 
   * Right icon component
   */
  rightIcon?: ReactNode;
  
  /** 
   * Full width button
   * @default false
   */
  fullWidth?: boolean;
  
  /** 
   * Icon-only button (square)
   * @default false
   */
  isIconOnly?: boolean;
  
  /** 
   * Loading spinner aria-label
   * @default 'Loading'
   */
  loadingLabel?: string;
  
  /** Forwarded ref */
  ref?: Ref<HTMLButtonElement>;
}

export interface WoodButtonRef {
  element: HTMLButtonElement | null;
  focus: () => void;
  blur: () => void;
  click: () => void;
}
```

### 3.3 Prop Table

| Name | Type | Default | Description | Required |
|------|------|---------|-------------|----------|
| `species` | `WoodSpecies` | `'oak'` | Wood species for texture | No |
| `finish` | `WoodFinish` | `'natural'` | Wood finish variant | No |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Button variant style | No |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size | No |
| `grainIntensity` | `number` (0-1) | `0.3` | Wood grain intensity | No |
| `isLoading` | `boolean` | `false` | Loading state | No |
| `leftIcon` | `ReactNode` | - | Icon on left side | No |
| `rightIcon` | `ReactNode` | - | Icon on right side | No |
| `fullWidth` | `boolean` | `false` | Full width button | No |
| `isIconOnly` | `boolean` | `false` | Icon-only square button | No |
| `loadingLabel` | `string` | `'Loading'` | Aria-label for loading | No |
| `disabled` | `boolean` | `false` | Disabled state | No |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type | No |
| `onClick` | `(e: MouseEvent) => void` | - | Click handler | No |
| `className` | `string` | - | Additional CSS classes | No |
| `style` | `CSSProperties` | - | Inline style overrides | No |
| `children` | `ReactNode` | - | Button content | No |
| `data-testid` | `string` | - | Test identifier | No |

### 3.4 Usage Examples

#### Basic Usage

```tsx
import { WoodButton } from 'vanguard-wooden-uikit';

// Primary button
<WoodButton onClick={handleClick}>
  Click Me
</WoodButton>

// Different variants
<WoodButton variant="primary">Primary</WoodButton>
<WoodButton variant="secondary">Secondary</WoodButton>
<WoodButton variant="ghost">Ghost</WoodButton>
<WoodButton variant="danger">Danger</WoodButton>

// Different sizes
<WoodButton size="sm">Small</WoodButton>
<WoodButton size="md">Medium</WoodButton>
<WoodButton size="lg">Large</WoodButton>

// Different wood species
<WoodButton species="walnut">Walnut Button</WoodButton>
<WoodButton species="cherry" finish="gloss">Cherry Gloss</WoodButton>
<WoodButton species="mahogany" variant="secondary">Mahogany</WoodButton>
```

#### With Icons

```tsx
import { SaveIcon, ArrowRightIcon, LoadingSpinner } from './icons';

// Left icon
<WoodButton leftIcon={<SaveIcon />}>
  Save Changes
</WoodButton>

// Right icon
<WoodButton rightIcon={<ArrowRightIcon />}>
  Continue
</WoodButton>

// Both icons
<WoodButton 
  leftIcon={<LoadingSpinner />} 
  rightIcon={<ArrowRightIcon />}
  isLoading
>
  Processing
</WoodButton>

// Icon only
<WoodButton isIconOnly aria-label="Settings">
  <SettingsIcon />
</WoodButton>
```

#### Loading State

```tsx
// Loading button
<WoodButton 
  isLoading 
  loadingLabel="Saving your changes"
  onClick={handleSubmit}
>
  Save Changes
</WoodButton>

// Disabled while loading
<WoodButton 
  isLoading={isSubmitting}
  disabled={isSubmitting || !isValid}
  type="submit"
>
  {isSubmitting ? 'Submitting...' : 'Submit'}
</WoodButton>
```

#### Full Width & Form Integration

```tsx
// Full width button
<WoodButton fullWidth variant="primary">
  Full Width Button
</WoodButton>

// Form submission
<form onSubmit={handleSubmit}>
  <WoodPanel padding="lg">
    <WoodButton type="submit" variant="primary">
      Submit Form
    </WoodButton>
    <WoodButton type="reset" variant="ghost">
      Reset
    </WoodButton>
  </WoodPanel>
</form>
```

### 3.5 CSS Custom Properties

```css
/* WoodButton specific CSS Custom Properties */
.wood-button {
  /* Size variants */
  --button-height-sm: 2rem;
  --button-height-md: 2.5rem;
  --button-height-lg: 3rem;
  
  --button-padding-sm: 0.5rem 1rem;
  --button-padding-md: 0.75rem 1.5rem;
  --button-padding-lg: 1rem 2rem;
  
  /* Typography */
  --button-font-size-sm: 0.875rem;
  --button-font-size-md: 1rem;
  --button-font-size-lg: 1.125rem;
  
  /* States */
  --button-hover-lift: -2px;
  --button-hover-brightness: 1.1;
  --button-active-scale: 0.98;
  
  /* Shadow */
  --button-shadow-default: 0 4px 6px rgba(0,0,0,0.3);
  --button-shadow-hover: 0 8px 12px rgba(0,0,0,0.4);
  --button-shadow-active: 0 2px 4px rgba(0,0,0,0.3);
  
  /* Focus ring */
  --button-focus-ring-color: var(--wood-gold);
  --button-focus-ring-width: 2px;
  --button-focus-ring-offset: 2px;
  
  /* Loading spinner */
  --spinner-size: 1rem;
  --spinner-speed: 0.75s;
}

/* Variant-specific styles */
.wood-button[data-variant="primary"] {
  --button-border-width: 2px;
  --button-border-color: var(--wood-gold);
}

.wood-button[data-variant="secondary"] {
  --button-border-width: 1px;
  --button-border-color: var(--wood-medium);
}

.wood-button[data-variant="ghost"] {
  --button-border-width: 0;
  --button-background-opacity: 0.1;
}

.wood-button[data-variant="danger"] {
  --button-border-color: #dc2626;
  --button-shadow-color: rgba(220, 38, 38, 0.3);
}
```

### 3.6 Accessibility Considerations

1. **Focus Indicators**: Visible focus ring with 3:1 contrast ratio, minimum 2px width
2. **Keyboard Navigation**: Full keyboard support (Tab, Enter, Space)
3. **ARIA Attributes**: 
   - `aria-busy="true"` when loading
   - `aria-disabled="true"` when disabled
   - `aria-label` for icon-only buttons
4. **Screen Reader Feedback**: Loading state announced with `loadingLabel`
5. **Touch Targets**: Minimum 44x44px touch target size
6. **Reduced Motion**: Disable hover animations when `prefers-reduced-motion` is set

```tsx
// Accessible button patterns
<WoodButton 
  onClick={handleSave}
  aria-label="Save your changes to the database"
>
  <SaveIcon aria-hidden="true" />
  Save Changes
</WoodButton>

<WoodButton 
  isIconOnly 
  aria-label="Open settings menu"
  aria-expanded={isMenuOpen}
  aria-controls="settings-menu"
>
  <SettingsIcon aria-hidden="true" />
</WoodButton>

<WoodButton
  isLoading={isSubmitting}
  aria-busy={isSubmitting}
  loadingLabel="Submitting your form, please wait"
  disabled={isSubmitting}
>
  Submit
</WoodButton>
```

### 3.7 Slot Definitions

```typescript
// Button internal slot structure
interface WoodButtonSlots {
  /** Left icon slot (before children) */
  leftIcon: React.ReactNode;
  
  /** Button content slot */
  children: React.ReactNode;
  
  /** Right icon slot (after children) */
  rightIcon: React.ReactNode;
  
  /** Loading spinner slot (shown when isLoading) */
  spinner: React.ReactNode;
}
```

---

## 4. WoodCard Component

### 4.1 Overview

**File:** `/src/components/WoodCard/WoodCard.tsx`

Elevated content card with wood texture, glass-wood fusion effects, and flexible layout slots.

### 4.2 TypeScript Interface

```typescript
// src/components/WoodCard/types.ts

import { HTMLAttributes, ReactNode, Ref } from 'react';
import { BaseWoodProps, CardElevation } from '../../types';

export interface WoodCardProps 
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>, 
          BaseWoodProps {
  
  /** 
   * Card elevation level
   * @default 'medium'
   */
  elevation?: CardElevation;
  
  /** 
   * Enable hover lift effect
   * @default false
   */
  hoverable?: boolean;
  
  /** 
   * Card header slot
   */
  header?: ReactNode;
  
  /** 
   * Card body slot
   */
  children?: ReactNode;
  
  /** 
   * Card footer slot
   */
  footer?: ReactNode;
  
  /** 
   * Card title (renders in header)
   */
  title?: ReactNode;
  
  /** 
   * Card subtitle (renders in header)
   */
  subtitle?: ReactNode;
  
  /** 
   * Card cover image
   */
  coverImage?: string;
  
  /** 
   * Cover image alt text
   */
  coverImageAlt?: string;
  
  /** 
   * Action buttons (renders in header or footer)
   */
  actions?: ReactNode;
  
  /** 
   * Padding preset
   * @default 'md'
   */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  
  /** Forwarded ref */
  ref?: Ref<HTMLDivElement>;
}

export interface WoodCardRef {
  element: HTMLDivElement | null;
  focus: () => void;
}
```

### 4.3 Prop Table

| Name | Type | Default | Description | Required |
|------|------|---------|-------------|----------|
| `species` | `WoodSpecies` | `'oak'` | Wood species | No |
| `finish` | `WoodFinish` | `'natural'` | Wood finish | No |
| `elevation` | `'low' \| 'medium' \| 'high'` | `'medium'` | Shadow elevation | No |
| `hoverable` | `boolean` | `false` | Enable hover effects | No |
| `header` | `ReactNode` | - | Header slot content | No |
| `footer` | `ReactNode` | - | Footer slot content | No |
| `title` | `ReactNode` | - | Card title | No |
| `subtitle` | `ReactNode` | - | Card subtitle | No |
| `coverImage` | `string` | - | Cover image URL | No |
| `coverImageAlt` | `string` | - | Cover image alt text | No |
| `actions` | `ReactNode` | - | Action buttons | No |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Internal padding | No |
| `grainIntensity` | `number` | `0.3` | Grain intensity | No |
| `className` | `string` | - | Additional CSS classes | No |
| `style` | `CSSProperties` | - | Inline style overrides | No |
| `children` | `ReactNode` | - | Card body content | No |
| `data-testid` | `string` | - | Test identifier | No |

### 4.4 Usage Examples

#### Basic Usage

```tsx
import { WoodCard } from 'vanguard-wooden-uikit';

// Simple card
<WoodCard>
  <p>Card content goes here</p>
</WoodCard>

// Card with title and subtitle
<WoodCard
  title="Card Title"
  subtitle="Card subtitle or description"
  padding="lg"
>
  <p>Main content area</p>
</WoodCard>

// Card with different elevations
<WoodCard elevation="low">Low Elevation</WoodCard>
<WoodCard elevation="medium">Medium Elevation</WoodCard>
<WoodCard elevation="high">High Elevation</WoodCard>
```

#### With Header and Footer Slots

```tsx
<WoodCard
  header={
    <div className="flex justify-between items-center">
      <h3>Card Header</h3>
      <span className="text-sm text-muted">Today</span>
    </div>
  }
  footer={
    <div className="flex justify-end gap-2">
      <WoodButton variant="ghost" size="sm">Cancel</WoodButton>
      <WoodButton variant="primary" size="sm">Confirm</WoodButton>
    </div>
  }
>
  <p>Card body content</p>
</WoodCard>
```

#### With Cover Image

```tsx
<WoodCard
  coverImage="/images/forest.jpg"
  coverImageAlt="Beautiful forest landscape"
  title="Nature Card"
  subtitle="Explore the beauty of nature"
  actions={
    <>
      <WoodButton variant="primary" size="sm">Learn More</WoodButton>
      <WoodButton variant="ghost" size="sm" isIconOnly>
        <HeartIcon />
      </WoodButton>
    </>
  }
>
  <p>Discover amazing natural wood textures inspired by real forests.</p>
</WoodCard>
```

#### Hoverable Card

```tsx
<WoodCard
  species="walnut"
  elevation="medium"
  hoverable
  className="cursor-pointer"
  onClick={handleCardClick}
  role="button"
  tabIndex={0}
  aria-label="View product details"
>
  <h3>Interactive Card</h3>
  <p>Click to view more details</p>
</WoodCard>
```

#### Complex Card Layout

```tsx
<WoodCard
  species="cherry"
  finish="satin"
  coverImage="/images/product.jpg"
  coverImageAlt="Product image"
  title="Premium Product"
  subtitle="Handcrafted with care"
  header={
    <div className="flex items-center gap-2">
      <Badge variant="new">New</Badge>
      <Badge variant="featured">Featured</Badge>
    </div>
  }
  actions={
    <div className="flex gap-2">
      <WoodButton variant="primary" size="sm">
        Add to Cart
      </WoodButton>
      <WoodButton variant="ghost" size="sm" isIconOnly aria-label="Add to wishlist">
        <HeartIcon />
      </WoodButton>
    </div>
  }
  footer={
    <div className="flex justify-between items-center">
      <span className="text-lg font-bold">$99.99</span>
      <div className="flex items-center gap-1">
        <StarIcon filled />
        <span>4.9 (128 reviews)</span>
      </div>
    </div>
  }
>
  <p>
    Experience the warmth and authenticity of real wood textures 
    in your digital products.
  </p>
  <ul className="list-disc list-inside mt-4 space-y-1">
    <li>Premium quality materials</li>
    <li>Eco-friendly production</li>
    <li>Lifetime warranty</li>
  </ul>
</WoodCard>
```

### 4.5 CSS Custom Properties

```css
/* WoodCard specific CSS Custom Properties */
.wood-card {
  /* Elevation shadows */
  --card-shadow-low: 0 2px 4px rgba(0,0,0,0.2);
  --card-shadow-medium: 0 10px 30px rgba(0,0,0,0.3);
  --card-shadow-high: 0 25px 50px -12px rgba(0,0,0,0.5);
  
  /* Hover effects */
  --card-hover-lift: -4px;
  --card-hover-shadow-scale: 1.1;
  --card-hover-transition: all 0.3s ease;
  
  /* Glass-wood fusion */
  --card-glass-opacity: 0.1;
  --card-glass-blur: 12px;
  --card-glass-border: rgba(255,255,255,0.2);
  
  /* Cover image */
  --cover-image-height: 200px;
  --cover-image-radius: var(--card-radius);
  
  /* Spacing */
  --card-padding: 1rem;
  --card-gap: 1rem;
  
  /* Typography */
  --card-title-size: 1.25rem;
  --card-subtitle-size: 0.875rem;
  --card-subtitle-opacity: 0.7;
}

/* Elevation variants */
.wood-card[data-elevation="low"] {
  --card-shadow: var(--card-shadow-low);
}

.wood-card[data-elevation="medium"] {
  --card-shadow: var(--card-shadow-medium);
}

.wood-card[data-elevation="high"] {
  --card-shadow: var(--card-shadow-high);
}

/* Hoverable cards */
.wood-card[data-hoverable="true"]:hover {
  transform: translateY(var(--card-hover-lift));
  box-shadow: calc(var(--card-shadow) * var(--card-hover-shadow-scale));
}
```

### 4.6 Accessibility Considerations

1. **Semantic Structure**: Use proper heading hierarchy (h2, h3, etc.) in title
2. **Interactive Cards**: If card is clickable, use `role="button"`, `tabIndex={0}`, and keyboard handlers
3. **Image Accessibility**: Always provide `coverImageAlt` for cover images
4. **Focus Management**: Hoverable cards should have visible focus indicators
5. **Screen Reader Structure**: Use ARIA landmarks for header, body, footer regions
6. **Color Contrast**: Ensure text maintains contrast against wood background

```tsx
// Accessible interactive card
<WoodCard
  hoverable
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }}
  role="article"
  aria-labelledby="card-title-1"
  tabIndex={0}
>
  <h3 id="card-title-1">Card Title</h3>
  <p>Card description</p>
</WoodCard>

// Accessible card with image
<WoodCard
  coverImage="/product.jpg"
  coverImageAlt="Vintage wooden desk with oak finish"
  title="Oak Desk"
  subtitle="Handcrafted furniture"
>
  <p>Description</p>
</WoodCard>
```

### 4.7 Slot Definitions

```typescript
// WoodCard slot structure
interface WoodCardSlots {
  /** 
   * Header slot
   * Renders above body, typically contains title/subtitle or badges
   */
  header: {
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    badges?: React.ReactNode;
    actions?: React.ReactNode;
  };
  
  /** 
   * Cover image slot
   * Renders at top of card
   */
  coverImage: {
    src?: string;
    alt?: string;
  };
  
  /** 
   * Body slot (children)
   * Main content area
   */
  body: React.ReactNode;
  
  /** 
   * Footer slot
   * Renders below body, typically contains actions or metadata
   */
  footer: {
    actions?: React.ReactNode;
    metadata?: React.ReactNode;
  };
}
```

---

## 5. WoodNavigation Component

### 5.1 Overview

**File:** `/src/components/WoodNavigation/WoodNavigation.tsx`

Responsive navigation component with wood texture, mobile menu support, and keyboard navigation.

### 5.2 TypeScript Interface

```typescript
// src/components/WoodNavigation/types.ts

import { HTMLAttributes, ReactNode, Ref } from 'react';
import { BaseWoodProps, NavItem } from '../../types';

export interface WoodNavigationProps 
  extends Omit<HTMLAttributes<HTMLElement>, 'role'>, 
          BaseWoodProps {
  
  /** 
   * Navigation items
   */
  items: NavItem[];
  
  /** 
   * Logo/branding element
   */
  logo?: ReactNode;
  
  /** 
   * Logo link URL
   */
  logoHref?: string;
  
  /** 
   * Logo alt text
   */
  logoAlt?: string;
  
  /** 
   * Enable sticky positioning
   * @default false
   */
  sticky?: boolean;
  
  /** 
   * Enable mobile hamburger menu
   * @default true
   */
  mobileMenu?: boolean;
  
  /** 
   * Mobile menu breakpoint
   * @default '768px'
   */
  mobileBreakpoint?: string;
  
  /** 
   * Active item indicator (auto-detected from route if not provided)
   */
  activeItemId?: string;
  
  /** 
   * Navigation actions (right side)
   */
  actions?: ReactNode;
  
  /** 
   * Navigation variant
   * @default 'horizontal'
   */
  variant?: 'horizontal' | 'vertical';
  
  /** 
   * On nav item click handler
   */
  onNavItemClick?: (item: NavItem) => void;
  
  /** Forwarded ref */
  ref?: Ref<HTMLElement>;
}

export interface WoodNavigationRef {
  element: HTMLElement | null;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}
```

### 5.3 Prop Table

| Name | Type | Default | Description | Required |
|------|------|---------|-------------|----------|
| `items` | `NavItem[]` | - | Navigation items array | **Yes** |
| `species` | `WoodSpecies` | `'oak'` | Wood species | No |
| `logo` | `ReactNode` | - | Logo component | No |
| `logoHref` | `string` | `'/'` | Logo link URL | No |
| `logoAlt` | `string` | `'Logo'` | Logo alt text | No |
| `sticky` | `boolean` | `false` | Sticky positioning | No |
| `mobileMenu` | `boolean` | `true` | Enable mobile menu | No |
| `mobileBreakpoint` | `string` | `'768px'` | Mobile breakpoint | No |
| `activeItemId` | `string` | - | Active item ID | No |
| `actions` | `ReactNode` | - | Right-side actions | No |
| `variant` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout variant | No |
| `onNavItemClick` | `(item: NavItem) => void` | - | Click handler | No |
| `className` | `string` | - | Additional CSS classes | No |
| `style` | `CSSProperties` | - | Inline style overrides | No |
| `data-testid` | `string` | - | Test identifier | No |

### 5.4 Usage Examples

#### Basic Usage

```tsx
import { WoodNavigation } from 'vanguard-wooden-uikit';

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

// Basic horizontal navigation
<WoodNavigation items={navItems} />

// With logo
<WoodNavigation
  items={navItems}
  logo={<img src="/logo.svg" alt="Vanguard Logo" />}
  logoHref="/"
/>

// With custom logo component
<WoodNavigation
  items={navItems}
  logo={
    <div className="flex items-center gap-2">
      <WoodIcon />
      <span className="font-serif text-xl">Vanguard</span>
    </div>
  }
/>
```

#### With Actions

```tsx
<WoodNavigation
  items={navItems}
  logo={<Logo />}
  actions={
    <div className="flex items-center gap-4">
      <WoodButton variant="ghost" size="sm">Sign In</WoodButton>
      <WoodButton variant="primary" size="sm">Get Started</WoodButton>
    </div>
  }
/>
```

#### With Dropdowns

```tsx
const navItemsWithDropdowns: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { 
    id: 'products', 
    label: 'Products', 
    href: '/products',
    children: [
      { id: 'panels', label: 'Wood Panels', href: '/products/panels' },
      { id: 'buttons', label: 'Wood Buttons', href: '/products/buttons' },
      { id: 'cards', label: 'Wood Cards', href: '/products/cards' },
    ]
  },
  { id: 'docs', label: 'Documentation', href: '/docs' },
  { id: 'about', label: 'About', href: '/about' },
];

<WoodNavigation
  items={navItemsWithDropdowns}
  logo={<Logo />}
  onNavItemClick={(item) => {
    console.log('Nav item clicked:', item);
  }}
/>
```

#### Vertical Navigation (Sidebar)

```tsx
<WoodNavigation
  items={navItems}
  variant="vertical"
  logo={<Logo />}
  activeItemId={currentRoute}
  className="w-64"
/>
```

#### Sticky Navigation

```tsx
<WoodNavigation
  items={navItems}
  logo={<Logo />}
  sticky
  species="walnut"
  finish="gloss"
/>
```

#### With Active State Detection

```tsx
import { usePathname } from 'next/navigation';

function Navigation() {
  const pathname = usePathname();
  
  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: '/', active: pathname === '/' },
    { id: 'products', label: 'Products', href: '/products', active: pathname.startsWith('/products') },
    { id: 'about', label: 'About', href: '/about', active: pathname === '/about' },
  ];
  
  return (
    <WoodNavigation
      items={navItems}
      logo={<Logo />}
      activeItemId={navItems.find(item => item.active)?.id}
    />
  );
}
```

### 5.5 CSS Custom Properties

```css
/* WoodNavigation specific CSS Custom Properties */
.wood-navigation {
  /* Dimensions */
  --nav-height: 4rem;
  --nav-padding: 1rem 2rem;
  
  /* Wood background */
  --nav-bg-opacity: 0.95;
  --nav-border-color: var(--wood-gold);
  --nav-border-width: 2px;
  
  /* Nav items */
  --nav-item-padding: 0.5rem 1rem;
  --nav-item-gap: 0.5rem;
  --nav-item-hover-bg: rgba(255,255,255,0.1);
  --nav-item-active-bg: rgba(255,255,255,0.15);
  
  /* Active indicator */
  --nav-active-indicator-color: var(--wood-gold);
  --nav-active-indicator-width: 2px;
  --nav-active-indicator-height: 3px;
  
  /* Mobile menu */
  --mobile-menu-width: 280px;
  --mobile-menu-bg: var(--wood-dark);
  --mobile-menu-animation: slide-in 0.3s ease;
  
  /* Dropdown */
  --dropdown-bg: var(--wood-medium);
  --dropdown-shadow: 0 10px 30px rgba(0,0,0,0.5);
  --dropdown-radius: 0.5rem;
  
  /* Transitions */
  --nav-transition: all 0.2s ease;
}

/* Sticky navigation */
.wood-navigation[data-sticky="true"] {
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(8px);
}

/* Mobile menu animation */
@keyframes slide-in {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
```

### 5.6 Accessibility Considerations

1. **Semantic HTML**: Use `<nav>` element with `aria-label`
2. **Landmark**: Provide `aria-label="Main navigation"` or similar
3. **Current Page**: Use `aria-current="page"` on active nav item
4. **Keyboard Navigation**: 
   - Tab through nav items
   - Arrow keys for dropdown menus
   - Escape to close dropdowns/mobile menu
5. **Mobile Menu**: 
   - `aria-expanded` on hamburger button
   - `aria-controls` referencing menu ID
   - Focus trap when mobile menu is open
6. **Dropdown Menus**: 
   - `aria-haspopup="true"` on parent items
   - `aria-expanded` state
   - Proper role attributes (`menu`, `menuitem`)

```tsx
// Accessible navigation structure
<nav aria-label="Main navigation">
  <WoodNavigation
    items={navItems}
    logo={<Logo />}
    aria-label="Main"
  />
</nav>

// NavItem with proper ARIA
{item.children ? (
  <button
    aria-haspopup="true"
    aria-expanded={isDropdownOpen}
    aria-controls={`dropdown-${item.id}`}
  >
    {item.label}
  </button>
) : (
  <a
    href={item.href}
    aria-current={isActive ? 'page' : undefined}
  >
    {item.label}
  </a>
)}

// Mobile menu button
<button
  aria-label="Toggle mobile menu"
  aria-expanded={isMobileMenuOpen}
  aria-controls="mobile-menu"
  onClick={toggleMobileMenu}
>
  <HamburgerIcon />
</button>
```

### 5.7 Slot Definitions

```typescript
// WoodNavigation slot structure
interface WoodNavigationSlots {
  /** 
   * Logo slot (left side)
   */
  logo: React.ReactNode;
  
  /** 
   * Nav items slot (center)
   * Auto-generated from items prop, but can be overridden
   */
  navItems: NavItem[];
  
  /** 
   * Actions slot (right side)
   */
  actions: React.ReactNode;
  
  /** 
   * Mobile menu trigger slot
   */
  mobileTrigger: React.ReactNode;
  
  /** 
   * Mobile menu content slot
   */
  mobileMenu: {
    items: NavItem[];
    actions?: React.ReactNode;
  };
}
```

---

## 6. WoodSpeciesShowcase Component

### 6.1 Overview

**File:** `/src/components/WoodSpeciesShowcase/WoodSpeciesShowcase.tsx`

Interactive component for displaying and selecting wood species with visual previews and detailed information.

### 6.2 TypeScript Interface

```typescript
// src/components/WoodSpeciesShowcase/types.ts

import { HTMLAttributes, ReactNode, Ref } from 'react';
import { BaseWoodProps, WoodSpecies } from '../../types';

export type ShowcaseDisplayMode = 'grid' | 'list' | 'carousel' | 'tabs';

export interface WoodSpeciesInfo {
  id: WoodSpecies;
  name: string;
  description: string;
  characteristics: string[];
  bestFor: string[];
  origin: string;
  durability: number; // 1-5
  priceRange: '$' | '$$' | '$$$' | '$$$$';
}

export interface WoodSpeciesShowcaseProps 
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>, 
          BaseWoodProps {
  
  /** 
   * Display mode
   * @default 'grid'
   */
  displayMode?: ShowcaseDisplayMode;
  
  /** 
   * Selected species (controlled)
   */
  selectedSpecies?: WoodSpecies;
  
  /** 
   * Default selected species (uncontrolled)
   * @default 'oak'
   */
  defaultSpecies?: WoodSpecies;
  
  /** 
   * Species selection callback
   */
  onSpeciesChange?: (species: WoodSpecies) => void;
  
  /** 
   * Show species information
   * @default true
   */
  showInfo?: boolean;
  
  /** 
   * Show interactive preview
   * @default true
   */
  showPreview?: boolean;
  
  /** 
   * Preview component (button, card, etc.)
   */
  previewComponent?: ReactNode;
  
  /** 
   * Custom species data (overrides defaults)
   */
  speciesData?: Partial<Record<WoodSpecies, Partial<WoodSpeciesInfo>>>;
  
  /** 
   * Number of columns in grid mode
   * @default 2
   */
  columns?: 1 | 2 | 3 | 4;
  
  /** 
   * Enable carousel autoplay
   * @default false
   */
  autoplay?: boolean;
  
  /** 
   * Autoplay interval in ms
   * @default 5000
   */
  autoplayInterval?: number;
  
  /** Forwarded ref */
  ref?: Ref<HTMLDivElement>;
}

export interface WoodSpeciesShowcaseRef {
  element: HTMLDivElement | null;
  selectSpecies: (species: WoodSpecies) => void;
  nextSpecies: () => void;
  previousSpecies: () => void;
}
```

### 6.3 Prop Table

| Name | Type | Default | Description | Required |
|------|------|---------|-------------|----------|
| `displayMode` | `'grid' \| 'list' \| 'carousel' \| 'tabs'` | `'grid'` | Display layout mode | No |
| `selectedSpecies` | `WoodSpecies` | - | Selected species (controlled) | No |
| `defaultSpecies` | `WoodSpecies` | `'oak'` | Default species (uncontrolled) | No |
| `onSpeciesChange` | `(species: WoodSpecies) => void` | - | Selection callback | No |
| `showInfo` | `boolean` | `true` | Show species information | No |
| `showPreview` | `boolean` | `true` | Show interactive preview | No |
| `previewComponent` | `ReactNode` | - | Custom preview component | No |
| `speciesData` | `Partial<Record<WoodSpecies, ...>>` | - | Custom species data | No |
| `columns` | `1 \| 2 \| 3 \| 4` | `2` | Grid columns | No |
| `autoplay` | `boolean` | `false` | Carousel autoplay | No |
| `autoplayInterval` | `number` | `5000` | Autoplay interval (ms) | No |
| `species` | `WoodSpecies` | `'oak'` | Base wood species | No |
| `className` | `string` | - | Additional CSS classes | No |
| `style` | `CSSProperties` | - | Inline style overrides | No |
| `data-testid` | `string` | - | Test identifier | No |

### 6.4 Usage Examples

#### Basic Usage

```tsx
import { WoodSpeciesShowcase } from 'vanguard-wooden-uikit';

// Grid display (default)
<WoodSpeciesShowcase />

// List display
<WoodSpeciesShowcase displayMode="list" />

// Carousel display
<WoodSpeciesShowcase displayMode="carousel" />

// Tabs display
<WoodSpeciesShowcase displayMode="tabs" />
```

#### Controlled Component

```tsx
function ProductConfigurator() {
  const [selectedSpecies, setSelectedSpecies] = useState<WoodSpecies>('oak');
  
  return (
    <div>
      <WoodSpeciesShowcase
        selectedSpecies={selectedSpecies}
        onSpeciesChange={setSelectedSpecies}
        displayMode="tabs"
      />
      
      <WoodPanel species={selectedSpecies} className="mt-8 p-8">
        <h2>Selected: {selectedSpecies}</h2>
        <p>Preview your product with {selectedSpecies} finish</p>
      </WoodPanel>
    </div>
  );
}
```

#### With Custom Preview

```tsx
<WoodSpeciesShowcase
  displayMode="grid"
  columns={2}
  showPreview
  previewComponent={
    <WoodButton species={selectedSpecies} variant="primary">
      Sample Button
    </WoodButton>
  }
  onSpeciesChange={handleSpeciesChange}
/>
```

#### With Custom Species Data

```tsx
const customSpeciesData = {
  oak: {
    description: 'Premium European oak with distinctive grain patterns',
    bestFor: ['Furniture', 'Flooring', 'Cabinetry'],
    durability: 5,
  },
  walnut: {
    description: 'Rich American black walnut with deep chocolate tones',
    bestFor: ['Fine furniture', 'Gunstocks', 'Veneer'],
    durability: 4,
  },
};

<WoodSpeciesShowcase
  speciesData={customSpeciesData}
  showInfo
  displayMode="list"
/>
```

#### Carousel with Autoplay

```tsx
<WoodSpeciesShowcase
  displayMode="carousel"
  autoplay
  autoplayInterval={6000}
  showPreview
  previewComponent={<WoodCard elevation="medium" />}
/>
```

#### Full Product Configurator

```tsx
function WoodProductConfigurator() {
  const [species, setSpecies] = useState<WoodSpecies>('oak');
  const [finish, setFinish] = useState<WoodFinish>('natural');
  
  return (
    <div className="space-y-8">
      <h2>Configure Your Product</h2>
      
      <WoodSpeciesShowcase
        selectedSpecies={species}
        onSpeciesChange={setSpecies}
        displayMode="tabs"
        showPreview={false}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <WoodCard
          species={species}
          title="Live Preview"
          elevation="high"
        >
          <WoodButton species={species} finish={finish} variant="primary">
            Sample Button
          </WoodButton>
          <WoodPanel species={species} finish={finish} className="mt-4 p-4">
            Sample Panel
          </WoodPanel>
        </WoodCard>
        
        <WoodCard title="Species Information">
          <SpeciesInfo species={species} />
        </WoodCard>
      </div>
    </div>
  );
}
```

### 6.5 CSS Custom Properties

```css
/* WoodSpeciesShowcase specific CSS Custom Properties */
.wood-species-showcase {
  /* Grid layout */
  --showcase-grid-columns: 2;
  --showcase-grid-gap: 1.5rem;
  
  /* Card styling */
  --showcase-card-padding: 1.5rem;
  --showcase-card-radius: 0.75rem;
  --showcase-card-shadow: 0 4px 6px rgba(0,0,0,0.2);
  
  /* Preview area */
  --preview-height: 200px;
  --preview-radius: 0.5rem;
  --preview-border-width: 2px;
  
  /* Info section */
  --info-title-size: 1.125rem;
  --info-text-size: 0.875rem;
  --info-text-opacity: 0.8;
  
  /* Tabs */
  --tab-padding: 0.75rem 1.5rem;
  --tab-gap: 0.5rem;
  --tab-active-bg: var(--wood-medium);
  --tab-inactive-bg: rgba(255,255,255,0.05);
  
  /* Carousel */
  --carousel-transition: transform 0.5s ease;
  --carousel-indicator-size: 0.75rem;
  --carousel-indicator-gap: 0.5rem;
  
  /* Durability rating */
  --rating-star-size: 1rem;
  --rating-star-filled: var(--wood-gold);
  --rating-star-empty: rgba(255,255,255,0.3);
}

/* Responsive grid */
.wood-species-showcase[data-columns="1"] {
  --showcase-grid-columns: 1;
}

.wood-species-showcase[data-columns="2"] {
  --showcase-grid-columns: 2;
}

.wood-species-showcase[data-columns="3"] {
  --showcase-grid-columns: 3;
}

.wood-species-showcase[data-columns="4"] {
  --showcase-grid-columns: 4;
}
```

### 6.6 Accessibility Considerations

1. **Selection Pattern**: Use `role="radiogroup"` for selection, `role="radio"` for options
2. **Keyboard Navigation**: Arrow keys to navigate, Enter/Space to select
3. **Screen Reader Announcements**: Announce species changes with `aria-live`
4. **Focus Management**: Clear focus indicators on selected items
5. **Carousel Controls**: Previous/Next buttons with proper labels
6. **Image Descriptions**: Provide alt text for wood texture previews

```tsx
// Accessible showcase structure
<div 
  role="radiogroup" 
  aria-label="Select wood species"
  aria-describedby="species-description"
>
  <p id="species-description" className="sr-only">
    Choose from our available wood species options
  </p>
  
  {speciesList.map((species) => (
    <button
      key={species.id}
      role="radio"
      aria-checked={isSelected}
      aria-label={`Select ${species.name}`}
      onClick={() => onSelect(species.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(species.id);
        }
      }}
    >
      <WoodTexturePreview species={species.id} />
      <span>{species.name}</span>
    </button>
  ))}
</div>

// Carousel with accessible controls
<div 
  role="region" 
  aria-label="Wood species carousel"
  aria-roledescription="carousel"
>
  <button 
    aria-label="Previous species"
    onClick={handlePrevious}
  >
    <ChevronLeftIcon />
  </button>
  
  <div 
    aria-live="polite"
    aria-atomic="true"
  >
    {/* Carousel content */}
  </div>
  
  <button 
    aria-label="Next species"
    onClick={handleNext}
  >
    <ChevronRightIcon />
  </button>
</div>
```

### 6.7 Slot Definitions

```typescript
// WoodSpeciesShowcase slot structure
interface WoodSpeciesShowcaseSlots {
  /** 
   * Species item slot
   * Renders individual species cards/tabs
   */
  speciesItem: {
    species: WoodSpecies;
    isSelected: boolean;
    onSelect: (species: WoodSpecies) => void;
  };
  
  /** 
   * Preview slot
   * Shows interactive preview of selected species
   */
  preview: {
    species: WoodSpecies;
    component?: React.ReactNode;
  };
  
  /** 
   * Information slot
   * Displays species details
   */
  info: {
    species: WoodSpeciesInfo;
  };
  
  /** 
   * Carousel controls slot
   */
  carouselControls: {
    onPrevious: () => void;
    onNext: () => void;
    currentIndex: number;
    totalItems: number;
  };
  
  /** 
   * Tab list slot
   */
  tabList: {
    species: WoodSpecies[];
    selectedSpecies: WoodSpecies;
    onSelect: (species: WoodSpecies) => void;
  };
}
```

---

## 7. CSS Custom Properties Reference

### 7.1 Global Wood Theme Variables

```css
:root {
  /* Oak Palette */
  --oak-dark: #3d2817;
  --oak-medium: #6b4423;
  --oak-light: #8b5a2b;
  --oak-gold: #c9a227;
  
  /* Walnut Palette */
  --walnut-dark: #1a0f0a;
  --walnut-medium: #3d2817;
  --walnut-light: #5d3a1a;
  --walnut-gold: #8b6f47;
  
  /* Cherry Palette */
  --cherry-dark: #2d1810;
  --cherry-medium: #5d3a2a;
  --cherry-light: #8b5a47;
  --cherry-gold: #d4a574;
  
  /* Mahogany Palette */
  --mahogany-dark: #1f1108;
  --mahogany-medium: #3d1f12;
  --mahogany-light: #5d2f1a;
  --mahogany-gold: #8b4513;
  
  /* Glass Effects */
  --glass-white: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  
  /* Typography */
  --font-serif: 'Cormorant Garamond', serif;
  --font-sans: 'Inter', sans-serif;
}
```

### 7.2 Texture Filter Variables

```css
.wood-texture {
  /* SVG Filter Controls */
  --turbulence-base-frequency: 0.02;
  --turbulence-num-octaves: 5;
  --turbulence-seed: 5;
  
  /* Color Matrix */
  --color-matrix-r: 0.4;
  --color-matrix-g: 0.3;
  --color-matrix-b: 0.2;
  --color-matrix-a: 1;
  
  /* Diffuse Lighting */
  --diffuse-surface-scale: 2;
  --diffuse-constant: 1.5;
  --light-azimuth: 45deg;
  --light-elevation: 60deg;
  
  /* Blend Modes */
  --grain-blend-mode: multiply;
  --rings-blend-mode: overlay;
}
```

### 7.3 Animation Variables

```css
.wood-animated {
  /* Grain Animation */
  --grain-animation-duration: 8s;
  --grain-animation-timing: steps(10);
  --grain-animation-iteration: infinite;
  
  /* Hover Transitions */
  --hover-transition-duration: 0.3s;
  --hover-transition-timing: ease;
  
  /* Focus Transitions */
  --focus-transition-duration: 0.2s;
  --focus-transition-timing: ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .wood-animated {
    --grain-animation-duration: 0s;
    --hover-transition-duration: 0s;
    --focus-transition-duration: 0s;
  }
}
```

---

## 8. Accessibility Guidelines

### 8.1 WCAG 2.1 AA Compliance

All Vanguard Wooden UI Kit components are designed to meet WCAG 2.1 Level AA standards:

| Criterion | Requirement | Implementation |
|-----------|-------------|----------------|
| **1.4.3 Contrast (Minimum)** | 4.5:1 for text, 3:1 for UI | Pre-calculated color combinations |
| **1.4.11 Non-text Contrast** | 3:1 for UI components | Focus rings, borders, icons |
| **2.1.1 Keyboard** | All functionality keyboard accessible | Tab order, Enter/Space activation |
| **2.4.3 Focus Order** | Logical focus order | Semantic HTML, proper tab index |
| **2.4.7 Focus Visible** | Visible focus indicator | Custom focus rings on all interactive elements |
| **4.1.2 Name, Role, Value** | ARIA attributes for custom components | Proper ARIA labels, roles, states |

### 8.2 Color Contrast Checker

```typescript
// src/utils/contrastChecker.ts

export function checkContrast(
  foreground: string,
  background: string
): { ratio: number; passes: boolean; level: 'AA' | 'AAA' | 'fail' } {
  // Implementation using WCAG luminance formula
  const ratio = calculateContrastRatio(foreground, background);
  
  return {
    ratio,
    passes: ratio >= 4.5,
    level: ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'fail'
  };
}

// Pre-validated combinations
export const validatedCombinations = {
  oak: {
    text: '#f5e6d3',
    background: '#6b4423',
    ratio: 8.2,
    level: 'AAA'
  },
  walnut: {
    text: '#f5e6d3',
    background: '#3d2817',
    ratio: 10.5,
    level: 'AAA'
  }
};
```

### 8.3 Focus Ring Guidelines

```css
/* Consistent focus ring across all components */
.wood-focus-ring {
  outline: 2px solid var(--wood-gold);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(201, 162, 39, 0.3);
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .wood-focus-ring {
    outline-width: 3px;
    outline-offset: 3px;
  }
}

/* Focus visible (modern browsers) */
.wood-button:focus-visible,
.wood-card:focus-visible,
.wood-navigation a:focus-visible {
  @apply wood-focus-ring;
}
```

### 8.4 Screen Reader Testing

Test all components with:
- **NVDA** (Windows)
- **VoiceOver** (macOS/iOS)
- **TalkBack** (Android)
- **JAWS** (Windows, enterprise)

**Testing Checklist:**
- [ ] Component announces correctly
- [ ] State changes are announced (loading, disabled, active)
- [ ] Interactive elements have proper roles
- [ ] Images have alt text
- [ ] Form controls have labels
- [ ] Keyboard navigation works
- [ ] Focus is managed correctly

---

## Appendix A: Component Quick Reference

| Component | File | Props Count | CSS Vars | ARIA Roles |
|-----------|------|-------------|----------|------------|
| WoodPanel | `WoodPanel.tsx` | 16 | 15 | region, article, section |
| WoodButton | `WoodButton.tsx` | 15 | 12 | button |
| WoodCard | `WoodCard.tsx` | 15 | 14 | article, region |
| WoodNavigation | `WoodNavigation.tsx` | 13 | 16 | navigation, menu, menuitem |
| WoodSpeciesShowcase | `WoodSpeciesShowcase.tsx` | 13 | 12 | radiogroup, radio, carousel |

---

**Document Status:** ✅ Complete
**Ready for Implementation:** Yes
**Next Steps:** Component implementation following these specifications
