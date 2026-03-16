# Product Requirements Document (PRD)
# Vanguard Wooden UI Kit - npm Package

**Version:** 1.0.0  
**Status:** Draft  
**Last Updated:** 2026-03-16  
**Author:** Vanguard Development Team  
**Stakeholders:** Frontend Team, Design System Team, DX Team

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Goals & Objectives](#2-product-goals--objectives)
3. [User Personas](#3-user-personas)
4. [Functional Requirements](#4-functional-requirements)
5. [Technical Requirements](#5-technical-requirements)
6. [Component Specifications](#6-component-specifications)
7. [API Design](#7-api-design)
8. [Quality Requirements](#8-quality-requirements)
9. [Documentation Requirements](#9-documentation-requirements)
10. [Release Criteria](#10-release-criteria)

---

## 1. Executive Summary

### 1.1 Product Vision

**Vanguard Wooden UI Kit** is a premium React component library that brings authentic, procedurally-generated wood textures to modern web applications. Unlike traditional UI kits that rely on static images or flat colors, Vanguard uses advanced SVG filter algorithms (`feTurbulence`, `feColorMatrix`, `feDiffuseLighting`) to create realistic, performant, and customizable wood grain effects for four distinct wood species: Oak, Walnut, Cherry, and Mahogany.

Our vision is to become the go-to solution for developers and designers seeking warm, organic, and distinctive UI aesthetics without the performance overhead of image assets.

### 1.2 Problem Statement

| Problem | Impact | Current Solutions |
|---------|--------|-------------------|
| **Generic UI aesthetics** | Applications look identical, lacking brand distinction | Bootstrap, Tailwind, Material UI (all flat/minimal) |
| **Image-based textures** | Large bundle sizes, slow load times, scaling issues | Texture image packs, background images |
| **Complex CSS implementations** | Developers must manually recreate effects (as seen in the MVP HTML file) | Custom CSS, SVG filters (requires expertise) |
| **No framework integration** | Cannot reuse wood texture system across React/Vue/Angular apps | Standalone HTML/CSS demos only |
| **Accessibility concerns** | Text contrast and focus states not guaranteed with custom textures | Manual WCAG compliance testing required |

### 1.3 Solution Overview

**Vanguard Wooden UI Kit** transforms the existing single-file HTML/CSS prototype into a production-ready npm package with:

- **Framework-native components** (React first, with Vue/Angular wrappers)
- **TypeScript support** with full type definitions
- **Tree-shakeable ES modules** for optimal bundle size
- **CSS custom properties** for runtime customization
- **Accessibility-first design** (WCAG 2.1 AA compliant)
- **Comprehensive documentation** with Storybook integration
- **Theme customization** API for wood species, finishes, and effects

### 1.4 Target Users

| User Segment | Primary Need | Success Metric |
|--------------|--------------|----------------|
| **Frontend Developers** | Easy-to-integrate wood texture components | Time to first component < 5 minutes |
| **UI/UX Designers** | Unique, warm aesthetic for premium brands | Design differentiation, brand alignment |
| **Design System Maintainers** | Consistent, documented component API | Adoption rate, customization flexibility |
| **Indie Developers** | Stand out in crowded app markets | User engagement, visual appeal |

---

## 2. Product Goals & Objectives

### 2.1 Primary Goals (SMART Format)

| Goal | Specific | Measurable | Achievable | Relevant | Time-bound |
|------|----------|------------|------------|----------|------------|
| **G1: npm Package Launch** | Publish `vanguard-wooden-uikit` to npm registry | 1.0.0 release, >1000 downloads in first month | Yes (MVP exists) | Core deliverable | Q2 2026 |
| **G2: Framework Support** | Support React, Vue, and Angular | 3 framework packages published | Yes (wrapper pattern) | Market coverage | Q3 2026 |
| **G3: Performance** | Maintain <50KB gzipped bundle size | Bundle size <50KB (core), <100KB (full) | Yes (procedural, no images) | Developer experience | Q2 2026 |
| **G4: Accessibility** | Achieve WCAG 2.1 AA compliance | 100% automated tests pass, manual audit complete | Yes (built-in contrast checks) | Legal/ethical requirement | Q2 2026 |
| **G5: Documentation** | Complete docs with Storybook | 100% component coverage, 20+ stories | Yes (standard tooling) | Developer adoption | Q2 2026 |
| **G6: Test Coverage** | >80% code coverage | Coverage report >80% | Yes (Jest/VTL) | Quality assurance | Q2 2026 |

### 2.2 Success Metrics

| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| **npm Downloads** | 1,000+ (month 1), 5,000+ (month 3) | npm registry analytics |
| **GitHub Stars** | 500+ (month 1), 2,000+ (month 6) | GitHub insights |
| **Bundle Size** | <50KB gzipped (core) | BundlePhobia, package size limits |
| **Lighthouse Score** | >90 (Performance, Accessibility, Best Practices) | Lighthouse CI |
| **Test Coverage** | >80% | Jest coverage reports |
| **Developer Satisfaction** | >4.5/5 rating | npm reviews, GitHub discussions |
| **Time to First Component** | <5 minutes | Documentation quickstart timing |
| **Issue Resolution Time** | <48 hours for critical bugs | GitHub issue tracking |

### 2.3 Non-Goals (What We're NOT Building)

| Non-Goal | Rationale | Future Consideration |
|----------|-----------|---------------------|
| **Native mobile components** | Focus on web-first, React Native later | Phase 2 (Q4 2026) |
| **Additional wood species** | Launch with 4 core species (Oak, Walnut, Cherry, Mahogany) | Community contributions welcome |
| **3D wood rendering** | Out of scope for UI component library | WebGL/Three.js integration (future) |
| **Drag-and-drop builder** | Not a visual editor, but a code-first library | Potential partnership opportunity |
| **Figma plugin** | Separate product, focus on code components | Phase 2 (design-dev handoff) |
| **Animation library** | Focus on static textures first | Motion primitives (future) |
| **Dark mode variants** | Wood textures are inherently warm/dark | Light wood species (future) |

---

## 3. User Personas

### 3.1 Frontend Developer - "Code-Conscious Chris"

**Demographics:**
- Age: 25-35
- Role: Senior Frontend Engineer
- Experience: 5+ years
- Tech Stack: React, TypeScript, Next.js

**Goals:**
- Integrate unique UI components quickly
- Maintain type safety and code quality
- Minimize bundle size impact
- Ensure accessibility compliance

**Frustrations:**
- Spending hours recreating custom effects from design mockups
- Large image assets slowing down page load
- UI libraries that all look the same
- Poor documentation and missing TypeScript types

**How Vanguard Helps:**
```typescript
// Chris can import and use components in minutes
import { WoodPanel, WoodButton } from 'vanguard-wooden-uikit';

<WoodPanel species="walnut" variant="varnished">
  <WoodButton species="oak">Click Me</WoodButton>
</WoodPanel>
```

**Success Criteria:**
- TypeScript types work out of the box
- Bundle size impact <10KB
- Components are accessible by default
- Easy to customize via CSS custom properties

---

### 3.2 UI/UX Designer - "Design-Driven Diana"

**Demographics:**
- Age: 28-40
- Role: Lead Product Designer
- Experience: 7+ years
- Tools: Figma, Sketch, Adobe Creative Suite

**Goals:**
- Create distinctive, memorable user interfaces
- Maintain design consistency across products
- Communicate design intent to developers
- Ensure accessibility for all users

**Frustrations:**
- Developers can't replicate design fidelity
- Stock textures look generic or low-quality
- Handoff process loses design details
- Accessibility as an afterthought

**How Vanguard Helps:**
- Provides design tokens (CSS custom properties)
- Consistent wood species across components
- Built-in accessibility (contrast ratios, focus states)
- Storybook for visual reference

**Success Criteria:**
- Design matches implementation
- Wood species are visually distinct
- Components work in dark/light contexts
- Easy to propose design variations

---

### 3.3 Design System Maintainer - "Systematic Sam"

**Demographics:**
- Age: 30-45
- Role: Design System Lead
- Experience: 8+ years
- Responsibilities: Component library governance

**Goals:**
- Maintain consistent component API
- Document usage patterns
- Ensure long-term maintainability
- Support multiple teams and products

**Frustrations:**
- Inconsistent component implementations
- Missing or outdated documentation
- Breaking changes in dependencies
- Accessibility compliance across components

**How Vanguard Helps:**
- Consistent props API across all components
- Comprehensive Storybook documentation
- Semantic versioning with migration guides
- Built-in WCAG 2.1 AA compliance

**Success Criteria:**
- Clear component API documentation
- Easy to extend/customize components
- Stable, well-maintained package
- Accessibility audit reports available

---

### 3.4 Indie Developer - "Indie Ian"

**Demographics:**
- Age: 22-35
- Role: Solo Founder / Indie Hacker
- Experience: 3+ years
- Projects: SaaS, portfolios, side projects

**Goals:**
- Make products stand out visually
- Ship features quickly
- Minimize dependencies and complexity
- Create premium feel without premium cost

**Frustrations:**
- Limited design skills
- No budget for custom design work
- Overwhelmed by complex UI libraries
- Need to focus on core product features

**How Vanguard Helps:**
- Instant visual differentiation
- Copy-paste components with sensible defaults
- Free, open-source core library
- Minimal configuration required

**Success Criteria:**
- Can build a landing page in <1 hour
- Components look professional out of the box
- No design expertise required
- Free tier is genuinely usable

---

## 4. Functional Requirements

### 4.1 Requirements Prioritization

| Priority | Definition | Criteria |
|----------|------------|----------|
| **P0 (Must-Have)** | Critical for launch | Product is unusable without |
| **P1 (Should-Have)** | Important for v1.0 | Significant value add, can defer if blocked |
| **P2 (Nice-to-Have)** | Enhances experience | Differentiation, not critical |
| **P3 (Future)** | Post-launch features | Roadmap items for v2.0+ |

### 4.2 Must-Have Features (P0)

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|---------------------|
| **F01** | **WoodPanel Component** | Base container with wood texture | Renders oak, walnut, cherry, mahogany textures |
| **F02** | **WoodButton Component** | Interactive button with wood texture | Supports all wood species, hover/active states |
| **F03** | **WoodCard Component** | Elevated card with glass-wood fusion | Backdrop blur, wood grain overlay, shadow |
| **F04** | **WoodSpecies Enum** | Type-safe wood species selection | TypeScript enum with 4 species |
| **F05** | **CSS Custom Properties** | Runtime customization via CSS variables | All colors, textures customizable |
| **F06** | **TypeScript Support** | Full type definitions for all components | No `any` types, strict mode compliant |
| **F07** | **Accessibility (WCAG 2.1 AA)** | Built-in accessibility features | Contrast ratios, focus states, ARIA labels |
| **F08** | **Tree-Shaking Support** | ES modules for optimal bundle size | Unused components excluded from bundle |
| **F09** | **React 18+ Support** | Compatible with React 18+ and Next.js 14+ | Works in App Router and Pages Router |
| **F10** | **Basic Documentation** | README with installation and usage | Quick start, API reference, examples |

### 4.3 Should-Have Features (P1)

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|---------------------|
| **F11** | **WoodNavigation Component** | Navigation bar with wood texture | Responsive, sticky positioning, mobile menu |
| **F12** | **WoodSpeciesShowcase Component** | Visual preview of wood species | Interactive species selector, color swatches |
| **F13** | **useWoodTexture Hook** | React hook for texture customization | Returns texture styles, species config |
| **F14** | **useGrainEffect Hook** | React hook for grain animation | Controls grain intensity, animation speed |
| **F15** | **Storybook Integration** | Interactive component documentation | All components documented with stories |
| **F16** | **Variant System** | Multiple finish variants per component | Natural, varnished, matte, distressed |
| **F17** | **Focus Ring Customization** | Accessible focus states | Configurable color, width, offset |
| **F18** | **Dark/Light Context** | Components adapt to color scheme | Respects `prefers-color-scheme` |
| **F19** | **Migration Guide** | Guide for migrating from MVP HTML | Step-by-step migration instructions |
| **F20** | **Unit Tests** | Jest + React Testing Library | >80% coverage, critical paths tested |

### 4.4 Nice-to-Have Features (P2)

| ID | Feature | Description | Acceptance Criteria |
|----|---------|-------------|---------------------|
| **F21** | **WoodInput Component** | Form input with wood texture | Text, email, password types |
| **F22** | **WoodModal Component** | Modal dialog with wood frame | Accessible, focus trap, animations |
| **F23** | **WoodTooltip Component** | Tooltip with wood styling | Positioning, delay, accessibility |
| **F24** | **Custom Knot Placement** | Developer-controlled wood knot positions | Props for knot count, placement |
| **F25** | **Growth Ring Animation** | Subtle animated growth ring effect | CSS animation, reduced motion support |
| **F26** | **Bundle Size Report** | Automated bundle size tracking | CI integration, size limits enforced |
| **F27** | **Performance Profiling** | Built-in performance monitoring | Render time metrics, optimization tips |
| **F28** | **Figma Design Tokens** | Export tokens to Figma | JSON format, Figma plugin compatible |
| **F29** | **CDN Distribution** | Unpkg/CDNJS availability | Works without npm install |
| **F30** | **CodeSandbox Templates** | Pre-configured sandbox environments | React, Next.js, Vite templates |

### 4.5 Future Considerations (P3)

| ID | Feature | Description | Target Release |
|----|---------|-------------|----------------|
| **F31** | **Vue 3 Support** | Vue 3 component wrappers | v2.0 (Q3 2026) |
| **F32** | **Angular Support** | Angular component library | v2.0 (Q3 2026) |
| **F33** | **React Native Support** | Mobile wood texture components | v2.0 (Q4 2026) |
| **F34** | **Additional Wood Species** | Pine, Maple, Teak, Rosewood | Community PRs |
| **F35** | **Figma Plugin** | Design-to-code handoff tool | v2.5 (Q1 2027) |
| **F36** | **Animation Library** | Wood-specific motion primitives | v2.0 (Q4 2026) |
| **F37** | **3D Wood Effects** | WebGL-based depth and parallax | v3.0 (2027) |
| **F38** | **AI Texture Generator** | Custom wood species via AI | v3.0 (2027) |
| **F39** | **Theme Builder UI** | Visual customization interface | v2.5 (Q1 2027) |
| **F40** | **Enterprise Support** | Priority support, SLA | Ongoing |

---

## 5. Technical Requirements

### 5.1 Framework Support

| Framework | Version | Support Level | Package |
|-----------|---------|---------------|---------|
| **React** | 18.0+ | First-class (native) | `vanguard-wooden-uikit` |
| **Next.js** | 14.0+ | First-class (tested) | `vanguard-wooden-uikit` |
| **Vue** | 3.3+ | Planned (wrapper) | `vanguard-wooden-uikit-vue` (v2.0) |
| **Angular** | 17.0+ | Planned (wrapper) | `vanguard-wooden-uikit-angular` (v2.0) |
| **Svelte** | 4.0+ | Community | Not officially supported |
| **Solid** | 1.8+ | Community | Not officially supported |

**React Peer Dependency:**
```json
{
  "peerDependencies": {
    "react": ">=18.3.1",
    "react-dom": ">=18.3.1"
  }
}
```

### 5.2 Browser Compatibility

| Browser | Minimum Version | Support Level | Notes |
|---------|-----------------|---------------|-------|
| **Chrome** | 90+ | Full | Primary test target |
| **Firefox** | 88+ | Full | SVG filter tested |
| **Safari** | 14.1+ | Full | macOS + iOS |
| **Edge** | 90+ | Full | Chromium-based |
| **Opera** | 76+ | Full | Chromium-based |
| **Samsung Internet** | 14+ | Full | Mobile testing |
| **iOS Safari** | 14.5+ | Full | iPhone + iPad |
| **Chrome Android** | 90+ | Full | Mobile testing |

**Not Supported:**
- Internet Explorer 11 (end of life)
- Legacy Edge (pre-Chromium)
- Safari <14.1 (backdrop-filter support)

**Feature Detection:**
```typescript
// Check for required features
const hasBackdropFilter = 'backdropFilter' in document.documentElement.style;
const hasSvgFilters = SVGElement && 'getBBox' in SVGElement.prototype;

if (!hasBackdropFilter || !hasSvgFilters) {
  // Fallback to solid colors
  console.warn('Vanguard: Using fallback styling due to unsupported browser features');
}
```

### 5.3 Performance Budgets

| Metric | Budget | Measurement | Target |
|--------|--------|-------------|--------|
| **Bundle Size (Core)** | <30KB gzipped | `bundlephobia.com` | <25KB |
| **Bundle Size (Full)** | <50KB gzipped | `bundlephobia.com` | <45KB |
| **First Paint** | <1.5s | Lighthouse | <1.2s |
| **Time to Interactive** | <3.5s | Lighthouse | <3.0s |
| **Component Render Time** | <16ms | React DevTools | <10ms |
| **Re-renders on Theme Change** | <1 per component | React Profiler | 0 (CSS variables) |
| **Memory Usage** | <5MB per 100 components | Chrome DevTools | <3MB |
| **SVG Filter Complexity** | <10 operations | SVG performance | <7 operations |

**Bundle Size Limits (enforced in CI):**
```json
{
  "sizeLimits": {
    "core": "30KB",
    "full": "50KB",
    "css": "10KB",
    "types": "15KB"
  }
}
```

### 5.4 Accessibility Standards (WCAG 2.1 AA)

| Requirement | Standard | Implementation | Verification |
|-------------|----------|----------------|--------------|
| **Color Contrast** | 4.5:1 (text), 3:1 (UI) | Pre-calculated contrast ratios | axe-core, manual testing |
| **Focus Indicators** | Visible, 3:1 contrast | Custom focus rings on all interactive elements | Keyboard navigation testing |
| **Keyboard Navigation** | All interactive elements accessible | Tab order, Enter/Space activation | Manual keyboard testing |
| **Screen Reader Support** | ARIA labels, roles | Semantic HTML, ARIA attributes | NVDA, VoiceOver testing |
| **Reduced Motion** | Respect `prefers-reduced-motion` | CSS media query, disable animations | System preference testing |
| **Text Resizing** | Up to 200% without loss | Responsive typography, flexible layouts | Browser zoom testing |
| **Touch Targets** | 44x44px minimum | Minimum button/input sizes | Mobile testing |
| **Error Identification** | Clear error messages | Form validation with ARIA live regions | Manual testing |

**Accessibility Testing Tools:**
- **Automated:** axe-core, eslint-plugin-jsx-a11y
- **Manual:** NVDA (Windows), VoiceOver (macOS/iOS), TalkBack (Android)
- **CI Integration:** GitHub Actions with axe-core

**Example: Accessible Button Component**
```tsx
interface WoodButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  species?: WoodSpecies;
  variant?: 'primary' | 'secondary' | 'ghost';
  isLoading?: boolean;
}

export const WoodButton = forwardRef<HTMLButtonElement, WoodButtonProps>(
  ({ species = 'oak', variant = 'primary', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn('wood-button', `wood-${species}`, `variant-${variant}`)}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="sr-only">Loading</span>
            <Spinner aria-hidden="true" />
            {children}
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);
```

### 5.5 TypeScript Support

**TypeScript Configuration:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Type Definitions:**
- All components export TypeScript interfaces
- Props interfaces use `HTMLAttributes` extension pattern
- No `any` types allowed
- Strict null checks enabled
- Exported types available via `vanguard-wooden-uikit/types`

**Example Type Exports:**
```typescript
// types/index.ts
export type WoodSpecies = 'oak' | 'walnut' | 'cherry' | 'mahogany';

export interface WoodSpeciesColors {
  dark: string;
  medium: string;
  light: string;
  gold: string;
}

export interface WoodTextureOptions {
  species: WoodSpecies;
  variant?: 'natural' | 'varnished' | 'matte' | 'distressed';
  grainIntensity?: number;
  knotCount?: number;
}

export interface WoodPanelProps extends HTMLAttributes<HTMLDivElement> {
  species?: WoodSpecies;
  variant?: WoodTextureOptions['variant'];
  withGrain?: boolean;
  withGrowthRings?: boolean;
}
```

### 5.6 Tree-Shaking Support

**Package Structure:**
```
vanguard-wooden-uikit/
├── dist/
│   ├── index.mjs          # ES modules (tree-shakeable)
│   ├── index.cjs          # CommonJS (bundled)
│   ├── components/        # Individual component exports
│   │   ├── WoodPanel.mjs
│   │   ├── WoodButton.mjs
│   │   └── ...
│   ├── hooks/
│   │   ├── useWoodTexture.mjs
│   │   └── useGrainEffect.mjs
│   └── styles/
│       └── index.css      # Separated CSS
├── package.json
└── types/
```

**Package.json Exports:**
```json
{
  "type": "module",
  "exports": {
    ".": {
      "types": "./types/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./components/*": {
      "types": "./types/components/*.d.ts",
      "import": "./dist/components/*.mjs",
      "require": "./dist/components/*.cjs"
    },
    "./hooks": {
      "types": "./types/hooks/index.d.ts",
      "import": "./dist/hooks/index.mjs",
      "require": "./dist/hooks/index.cjs"
    },
    "./styles": "./dist/styles/index.css"
  },
  "sideEffects": ["./dist/styles/index.css"]
}
```

**Tree-Shaking Verification:**
```bash
# Verify tree-shaking with rollup-plugin-visualizer
npm run build -- --visualize

# Expected: Importing single component includes only that component
import { WoodButton } from 'vanguard-wooden-uikit';
// Bundle should NOT include WoodPanel, WoodCard, etc.
```

---

## 6. Component Specifications

### 6.1 WoodPanel Component (Base Texture Component)

**Purpose:** Foundational container component that applies wood textures to any content area.

**File:** `/src/components/WoodPanel/WoodPanel.tsx`

**Props Interface:**
```typescript
interface WoodPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Wood species for texture (default: 'oak') */
  species?: WoodSpecies;
  
  /** Finish variant (default: 'natural') */
  variant?: 'natural' | 'varnished' | 'matte' | 'distressed';
  
  /** Enable wood grain overlay animation (default: false) */
  withGrain?: boolean;
  
  /** Enable growth rings effect (default: false) */
  withGrowthRings?: boolean;
  
  /** Custom knot count (default: 0) */
  knotCount?: number;
  
  /** CSS custom property overrides */
  style?: CSSProperties;
  
  /** Additional CSS classes */
  className?: string;
  
  /** Child components */
  children?: ReactNode;
}
```

**CSS Custom Properties Exposed:**
```css
--wood-panel-bg: var(--oak-medium);
--wood-panel-grain-opacity: 0.3;
--wood-panel-varnish-gloss: 0.5;
--wood-panel-shadow: 0 10px 30px rgba(0,0,0,0.5);
```

**Usage Example:**
```tsx
<WoodPanel 
  species="walnut" 
  variant="varnished"
  withGrain
  className="p-8 rounded-2xl"
>
  <h2>Panel Content</h2>
</WoodPanel>
```

**Accessibility Features:**
- Semantic `<div>` with optional `role` prop
- Focus management for interactive panels
- Respects `prefers-reduced-motion` for grain animation

---

### 6.2 WoodButton Component

**Purpose:** Interactive button with authentic wood texture and tactile feedback.

**File:** `/src/components/WoodButton/WoodButton.tsx`

**Props Interface:**
```typescript
interface WoodButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Wood species (default: 'oak') */
  species?: WoodSpecies;
  
  /** Button variant (default: 'primary') */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  
  /** Button size (default: 'md') */
  size?: 'sm' | 'md' | 'lg';
  
  /** Loading state (default: false) */
  isLoading?: boolean;
  
  /** Left icon component */
  leftIcon?: ReactNode;
  
  /** Right icon component */
  rightIcon?: ReactNode;
  
  /** Full width button (default: false) */
  fullWidth?: boolean;
}
```

**States:**
- Default
- Hover (lift + brightness increase)
- Active (press down effect)
- Focus (accessible ring)
- Disabled (reduced opacity)
- Loading (spinner + disabled)

**Usage Example:**
```tsx
<WoodButton 
  species="cherry" 
  variant="primary"
  leftIcon={<SendIcon />}
  isLoading={isSubmitting}
  onClick={handleSubmit}
>
  Send Message
</WoodButton>
```

**Accessibility Features:**
- Native `<button>` element
- `aria-busy` for loading state
- `aria-disabled` for disabled state
- 44x44px minimum touch target
- Visible focus ring (3:1 contrast)

---

### 6.3 WoodCard Component

**Purpose:** Elevated card component with glass-wood fusion effect for content containers.

**File:** `/src/components/WoodCard/WoodCard.tsx`

**Props Interface:**
```typescript
interface WoodCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Wood species for background (default: 'walnut') */
  species?: WoodSpecies;
  
  /** Elevation level (default: 'md') */
  elevation?: 'sm' | 'md' | 'lg' | 'xl';
  
  /** Enable glass fusion effect (default: true) */
  glassFusion?: boolean;
  
  /** Backdrop blur intensity in pixels (default: 12) */
  blurIntensity?: number;
  
  /** Border radius in pixels (default: 16) */
  borderRadius?: number;
  
  /** Hover lift effect (default: false) */
  hoverable?: boolean;
}
```

**CSS Custom Properties:**
```css
--card-backdrop-blur: 12px;
--card-border-opacity: 0.3;
--card-shadow-elevation: var(--shadow-md);
--card-glass-opacity: 0.1;
```

**Usage Example:**
```tsx
<WoodCard 
  species="walnut"
  elevation="lg"
  glassFusion
  hoverable
  className="p-6"
>
  <h3>Card Title</h3>
  <p>Card content goes here...</p>
</WoodCard>
```

**Accessibility Features:**
- Semantic structure (use with proper headings)
- Focus management for interactive cards
- Reduced motion support for hover effects

---

### 6.4 WoodNavigation Component

**Purpose:** Responsive navigation bar with wood texture and glass effects.

**File:** `/src/components/WoodNavigation/WoodNavigation.tsx`

**Props Interface:**
```typescript
interface WoodNavigationProps extends HTMLAttributes<HTMLElement> {
  /** Wood species (default: 'walnut') */
  species?: WoodSpecies;
  
  /** Navigation items */
  items?: Array<{
    label: string;
    href: string;
    active?: boolean;
  }>;
  
  /** Logo component */
  logo?: ReactNode;
  
  /** Right-side actions (buttons, etc.) */
  actions?: ReactNode;
  
  /** Sticky positioning (default: false) */
  sticky?: boolean;
  
  /** Mobile breakpoint (default: 'md') */
  mobileBreakpoint?: 'sm' | 'md' | 'lg';
  
  /** Mobile menu open state (controlled) */
  mobileMenuOpen?: boolean;
  
  /** Mobile menu toggle handler */
  onMobileMenuToggle?: (open: boolean) => void;
}
```

**Features:**
- Responsive mobile menu with hamburger toggle
- Sticky positioning option
- Active state highlighting
- Glass-wood fusion backdrop
- Accessible keyboard navigation

**Usage Example:**
```tsx
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

<WoodNavigation
  species="walnut"
  logo={<VanguardLogo />}
  items={[
    { label: 'Species', href: '#species' },
    { label: 'Components', href: '#components', active: true },
    { label: 'Docs', href: '#docs' },
  ]}
  actions={
    <WoodButton species="oak" size="sm">Get Started</WoodButton>
  }
  sticky
  mobileMenuOpen={mobileMenuOpen}
  onMobileMenuToggle={setMobileMenuOpen}
/>
```

**Accessibility Features:**
- Semantic `<nav>` element
- `aria-current="page"` for active links
- Mobile menu with `aria-expanded`
- Keyboard navigation (Tab, Escape to close)
- Focus trap in mobile menu

---

### 6.5 WoodSpeciesShowcase Component

**Purpose:** Interactive showcase component for displaying and selecting wood species.

**File:** `/src/components/WoodSpeciesShowcase/WoodSpeciesShowcase.tsx`

**Props Interface:**
```typescript
interface WoodSpeciesShowcaseProps {
  /** Currently selected species (controlled) */
  selectedSpecies?: WoodSpecies;
  
  /** Species selection handler */
  onSpeciesSelect?: (species: WoodSpecies) => void;
  
  /** Display mode (default: 'grid') */
  variant?: 'grid' | 'list' | 'carousel';
  
  /** Show species details (default: true) */
  showDetails?: boolean;
  
  /** Show color swatches (default: true) */
  showSwatches?: boolean;
  
  /** Custom species metadata override */
  speciesMetadata?: Partial<Record<WoodSpecies, {
    description: string;
    category: string;
    colors: string[];
  }>>;
}
```

**Features:**
- Visual preview of all four wood species
- Interactive selection with callback
- Species metadata (description, category, colors)
- Multiple display variants
- Responsive layout

**Usage Example:**
```tsx
<WoodSpeciesShowcase
  selectedSpecies={selectedSpecies}
  onSpeciesSelect={setSelectedSpecies}
  variant="grid"
  showDetails
  showSwatches
/>
```

**Accessibility Features:**
- Radio group pattern for selection
- `aria-selected` for current choice
- Keyboard navigation (Arrow keys)
- Screen reader announcements on selection

---

### 6.6 Utility Hooks

#### useWoodTexture Hook

**Purpose:** React hook for accessing and customizing wood texture styles.

**File:** `/src/hooks/useWoodTexture/useWoodTexture.ts`

**Interface:**
```typescript
interface UseWoodTextureOptions {
  species: WoodSpecies;
  variant?: 'natural' | 'varnished' | 'matte' | 'distressed';
  grainIntensity?: number; // 0-1
  knotCount?: number;
}

interface UseWoodTextureReturn {
  textureStyles: CSSProperties;
  grainStyles: CSSProperties;
  cssVariables: Record<string, string>;
  speciesColors: WoodSpeciesColors;
}

export function useWoodTexture(options: UseWoodTextureOptions): UseWoodTextureReturn;
```

**Usage Example:**
```tsx
function CustomWoodComponent() {
  const { textureStyles, grainStyles, cssVariables } = useWoodTexture({
    species: 'cherry',
    variant: 'varnished',
    grainIntensity: 0.5,
  });

  return (
    <div style={{ ...textureStyles, ...grainStyles }}>
      Custom wood content
    </div>
  );
}
```

---

#### useGrainEffect Hook

**Purpose:** React hook for controlling wood grain animation.

**File:** `/src/hooks/useGrainEffect/useGrainEffect.ts`

**Interface:**
```typescript
interface UseGrainEffectOptions {
  /** Animation speed in seconds (default: 8) */
  duration?: number;
  
  /** Grain intensity (default: 0.3) */
  intensity?: number;
  
  /** Pause animation (default: false) */
  paused?: boolean;
  
  /** Respect prefers-reduced-motion (default: true) */
  respectReducedMotion?: boolean;
}

interface UseGrainEffectReturn {
  animationStyles: CSSProperties;
  grainRef: RefObject<HTMLDivElement>;
  isAnimating: boolean;
  toggleAnimation: () => void;
}

export function useGrainEffect(options?: UseGrainEffectOptions): UseGrainEffectReturn;
```

**Usage Example:**
```tsx
function AnimatedWoodPanel() {
  const { animationStyles, grainRef, toggleAnimation } = useGrainEffect({
    duration: 10,
    intensity: 0.4,
  });

  return (
    <div className="relative">
      <div ref={grainRef} style={animationStyles} />
      <button onClick={toggleAnimation}>Toggle Grain</button>
    </div>
  );
}
```

---

## 7. API Design

### 7.1 Props Interface Summary

| Component | Main Props | HTML Props | Custom Props |
|-----------|------------|------------|--------------|
| **WoodPanel** | `species`, `variant`, `withGrain` | `HTMLAttributes<HTMLDivElement>` | `knotCount`, `withGrowthRings` |
| **WoodButton** | `species`, `variant`, `size` | `ButtonHTMLAttributes<HTMLButtonElement>` | `isLoading`, `leftIcon`, `rightIcon` |
| **WoodCard** | `species`, `elevation`, `glassFusion` | `HTMLAttributes<HTMLDivElement>` | `blurIntensity`, `borderRadius`, `hoverable` |
| **WoodNavigation** | `species`, `items`, `logo` | `HTMLAttributes<HTMLElement>` | `actions`, `sticky`, `mobileBreakpoint` |
| **WoodSpeciesShowcase** | `selectedSpecies`, `onSpeciesSelect` | N/A | `variant`, `showDetails`, `showSwatches` |

### 7.2 CSS Custom Properties Exposure

**Global Theme Variables:**
```css
:root {
  /* Wood Species - Oak */
  --vanguard-oak-dark: #3d2817;
  --vanguard-oak-medium: #6b4423;
  --vanguard-oak-light: #8b5a2b;
  --vanguard-oak-gold: #c9a227;

  /* Wood Species - Walnut */
  --vanguard-walnut-dark: #1a0f0a;
  --vanguard-walnut-medium: #3d2817;
  --vanguard-walnut-light: #5d3a1a;
  --vanguard-walnut-gold: #8b6f47;

  /* Wood Species - Cherry */
  --vanguard-cherry-dark: #2d1810;
  --vanguard-cherry-medium: #5d3a2a;
  --vanguard-cherry-light: #8b5a47;
  --vanguard-cherry-gold: #d4a574;

  /* Wood Species - Mahogany */
  --vanguard-mahogany-dark: #1f1108;
  --vanguard-mahogany-medium: #3d1f12;
  --vanguard-mahogany-light: #5d2f1a;
  --vanguard-mahogany-gold: #8b4513;

  /* Global Settings */
  --vanguard-grain-animation-duration: 8s;
  --vanguard-focus-ring-color: var(--vanguard-oak-gold);
  --vanguard-focus-ring-width: 3px;
  --vanguard-focus-ring-offset: 2px;
}
```

**Component-Specific Variables:**
```css
.wood-panel {
  --panel-bg: var(--vanguard-oak-medium);
  --panel-grain-opacity: 0.3;
  --panel-varnish-gloss: 0.5;
  --panel-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.wood-button {
  --button-border-width: 2px;
  --button-border-color: var(--vanguard-oak-gold);
  --button-shadow-lift: -2px;
}

.wood-card {
  --card-backdrop-blur: 12px;
  --card-border-opacity: 0.3;
  --card-glass-opacity: 0.1;
}
```

### 7.3 Theme Customization Options

**Programmatic Theme Override:**
```tsx
import { VanguardProvider } from 'vanguard-wooden-uikit';

function App() {
  const customTheme = {
    woodSpecies: {
      oak: {
        dark: '#4a3020',
        medium: '#7b5530',
        light: '#9c6f3d',
        gold: '#d4af37',
      },
      // Override other species...
    },
    focusRing: {
      color: '#ffd700',
      width: '4px',
      offset: '3px',
    },
    grainAnimation: {
      duration: '10s',
      intensity: 0.4,
    },
  };

  return (
    <VanguardProvider theme={customTheme}>
      <AppContent />
    </VanguardProvider>
  );
}
```

**CSS Custom Property Override (Recommended):**
```css
:root {
  /* Override specific species */
  --vanguard-oak-medium: #7b5530;
  
  /* Override focus ring */
  --vanguard-focus-ring-color: #ffd700;
  
  /* Override animation */
  --vanguard-grain-animation-duration: 10s;
}
```

**Dark Mode Support:**
```tsx
import { useTheme } from 'next-themes';

function ThemedComponent() {
  const { theme } = useTheme();
  
  return (
    <WoodPanel 
      species={theme === 'dark' ? 'walnut' : 'oak'}
      variant={theme === 'dark' ? 'varnished' : 'natural'}
    >
      Content adapts to theme
    </WoodPanel>
  );
}
```

---

## 8. Quality Requirements

### 8.1 Test Coverage

| Coverage Type | Target | Minimum | Measurement |
|---------------|--------|---------|-------------|
| **Statement Coverage** | >85% | >80% | Istanbul/nyc |
| **Branch Coverage** | >80% | >75% | Istanbul/nyc |
| **Function Coverage** | >90% | >85% | Istanbul/nyc |
| **Line Coverage** | >85% | >80% | Istanbul/nyc |

**Testing Strategy:**
```typescript
// Unit Tests (Jest + React Testing Library)
describe('WoodButton', () => {
  it('renders with default oak species', () => {
    render(<WoodButton>Click</WoodButton>);
    expect(screen.getByRole('button')).toHaveClass('wood-oak');
  });

  it('applies correct species class', () => {
    render(<WoodButton species="walnut">Click</WoodButton>);
    expect(screen.getByRole('button')).toHaveClass('wood-walnut');
  });

  it('shows loading state with aria-busy', () => {
    render(<WoodButton isLoading>Click</WoodButton>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('is keyboard accessible', async () => {
    render(<WoodButton>Click</WoodButton>);
    const button = screen.getByRole('button');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(button).toHaveBeenClicked();
  });
});

// Hook Tests
describe('useWoodTexture', () => {
  it('returns correct texture styles for oak', () => {
    const { result } = renderHook(() => 
      useWoodTexture({ species: 'oak' })
    );
    expect(result.current.textureStyles).toHaveProperty('backgroundImage');
  });

  it('respects grain intensity option', () => {
    const { result } = renderHook(() => 
      useWoodTexture({ species: 'oak', grainIntensity: 0.8 })
    );
    expect(result.current.grainStyles.opacity).toBe(0.8);
  });
});

// Accessibility Tests
describe('Accessibility', () => {
  it('passes axe-core audit', async () => {
    const { container } = render(<WoodPanel>Test</WoodPanel>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

**CI Integration:**
```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - run: npm ci
      - run: npm run test:coverage
      
      - name: Coverage Check
        uses: codecov/codecov-action@v3
        with:
          fail_ci_if_below_threshold: true
          threshold: 80
```

---

### 8.2 Bundle Size Limits

| Bundle Type | Limit | Ideal | Measurement Tool |
|-------------|-------|-------|------------------|
| **Core (ESM)** | <30KB gzipped | <25KB | bundlephobia.com |
| **Full (ESM)** | <50KB gzipped | <45KB | bundlephobia.com |
| **CSS Only** | <10KB gzipped | <8KB | gzip size check |
| **Type Definitions** | <15KB | <12KB | npm pack |
| **Individual Component** | <5KB gzipped | <3KB | Rollup visualizer |

**Size Monitoring:**
```json
// package.json
{
  "scripts": {
    "build": "rollup -c",
    "size": "size-limit",
    "prepublishOnly": "npm run size"
  },
  "sizeLimit": [
    {
      "path": "dist/index.mjs",
      "limit": "30 KB",
      "gzip": true
    },
    {
      "path": "dist/components/WoodButton.mjs",
      "limit": "5 KB",
      "gzip": true
    }
  ]
}
```

**CI Size Check:**
```yaml
# .github/workflows/size-check.yml
name: Bundle Size Check

on: [pull_request]

jobs:
  size:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      
      - run: npm ci
      - run: npm run build
      - run: npm run size
      
      - name: Report Size
        uses: andresz1/size-limit-action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

---

### 8.3 Lighthouse Scores

| Category | Target | Minimum | Measurement |
|----------|--------|---------|-------------|
| **Performance** | >95 | >90 | Lighthouse CI |
| **Accessibility** | 100 | >90 | Lighthouse CI |
| **Best Practices** | 100 | >90 | Lighthouse CI |
| **SEO** | 100 | >90 | Lighthouse CI |
| **PWA** | N/A | N/A | Not applicable |

**Lighthouse CI Configuration:**
```yaml
# .lighthouserc.yml
ci:
  collect:
    staticDistPath: ./storybook-static
    url:
      - 'http://localhost/wood-panel'
      - 'http://localhost/wood-button'
      - 'http://localhost/wood-card'
  
  assert:
    assertions:
      categories:performance: ['warn', {'minScore': 0.9}]
      categories:accessibility: ['error', {'minScore': 0.9}]
      categories:best-practices: ['error', {'minScore': 0.9}]
      first-contentful-paint: ['warn', {'maxNumericValue': 1500}]
      largest-contentful-paint: ['warn', {'maxNumericValue': 2500}]
      total-byte-weight: ['warn', {'maxNumericValue': 50000}]
  
  upload:
    target: temporary-public-storage
```

**Performance Optimization Checklist:**
- [ ] Code splitting for components
- [ ] CSS extracted to separate file
- [ ] SVG filters optimized (minimal operations)
- [ ] No runtime CSS-in-JS (CSS custom properties only)
- [ ] Tree-shaking enabled
- [ ] Lazy loading for heavy components (WoodSpeciesShowcase)

---

### 8.4 Security Requirements

| Requirement | Implementation | Verification |
|-------------|----------------|--------------|
| **No External Dependencies** | Zero or minimal runtime dependencies | `npm ls --production` |
| **No eval() or Function()** | Static code analysis | eslint security plugin |
| **No Dangerous innerHTML** | Use React's built-in XSS protection | eslint-plugin-security |
| **No Sensitive Data** | No analytics, telemetry, or tracking | Code review |
| **Secure Build Pipeline** | Pinned dependency versions | npm audit, Dependabot |
| **Content Security Policy** | Compatible with strict CSP | CSP header testing |
| **No Prototype Pollution** | Safe object merging | Code review, tests |

**Security Audit Script:**
```bash
# Run security audits
npm audit --production
npm run lint:security
npx audit-ci --config audit-ci.jsonc

# Check for dangerous patterns
npx eslint . --plugin security --rule 'security/detect-eval-with-expression: error'
```

**Dependency Policy:**
```json
{
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  },
  "dependencies": {},
  "devDependencies": {
    "@types/react": "^18.0.0",
    "typescript": "^5.0.0",
    "rollup": "^4.0.0"
  }
}
```

**Security Checklist for Release:**
- [ ] `npm audit` passes with no critical/high vulnerabilities
- [ ] No eval(), Function(), or innerHTML usage
- [ ] CSP-compatible (no inline styles/scripts in production)
- [ ] No sensitive data or telemetry
- [ ] Dependencies pinned to specific versions
- [ ] Code review completed by security-conscious developer

---

## 9. Documentation Requirements

### 9.1 README with Quick Start

**File:** `/README.md`

**Structure:**
```markdown
# Vanguard Wooden UI Kit

[![npm version](https://badge.fury.io/js/vanguard-wooden-uikit.svg)](https://badge.fury.io/js/vanguard-wooden-uikit)
[![Bundle Size](https://badgen.net/bundlephobia/minzip/vanguard-wooden-uikit)](https://bundlephobia.com/package/vanguard-wooden-uikit)
[![Accessibility](https://img.shields.io/badge/accessibility-WCAG%202.1%20AA-blue)](https://www.w3.org/WAI/WCAG21/quickstart/)
[![TypeScript](https://img.shields.io/badge/types-TypeScript-blue)](https://www.typescriptlang.org/)

Beautiful, procedurally-generated wood texture components for React applications.

![Vanguard Wooden UI Kit Preview](./preview.png)

## Features

- 🌲 **4 Wood Species**: Oak, Walnut, Cherry, Mahogany
- 🎨 **Procedural Textures**: SVG feTurbulence filters (no images)
- ♿ **Accessible**: WCAG 2.1 AA compliant
- 📦 **Tree-Shakeable**: Import only what you need
- 🎯 **TypeScript**: Full type definitions included
- ⚡ **Performant**: <30KB gzipped core bundle

## Installation

```bash
npm install vanguard-wooden-uikit
# or
yarn add vanguard-wooden-uikit
# or
pnpm add vanguard-wooden-uikit
```

## Quick Start

```tsx
import { WoodPanel, WoodButton, WoodCard } from 'vanguard-wooden-uikit';
import 'vanguard-wooden-uikit/styles';

function App() {
  return (
    <WoodPanel species="walnut" variant="varnished" className="p-8">
      <WoodCard species="oak" elevation="md">
        <h2>Hello, Wood!</h2>
        <WoodButton species="cherry">Click Me</WoodButton>
      </WoodCard>
    </WoodPanel>
  );
}
```

## Components

| Component | Description |
|-----------|-------------|
| [`<WoodPanel />`](./docs/components/wood-panel.md) | Base container with wood texture |
| [`<WoodButton />`](./docs/components/wood-button.md) | Interactive button with wood texture |
| [`<WoodCard />`](./docs/components/wood-card.md) | Elevated card with glass-wood fusion |
| [`<WoodNavigation />`](./docs/components/wood-navigation.md) | Responsive navigation bar |
| [`<WoodSpeciesShowcase />`](./docs/components/wood-species-showcase.md) | Interactive species selector |

## Hooks

| Hook | Description |
|------|-------------|
| [`useWoodTexture`](./docs/hooks/use-wood-texture.md) | Access and customize wood textures |
| [`useGrainEffect`](./docs/hooks/use-grain-effect.md) | Control wood grain animation |

## Customization

### Wood Species

```tsx
<WoodPanel species="oak">...</WoodPanel>      // Warm, prominent grain
<WoodPanel species="walnut">...</WoodPanel>   // Dark, rich tones
<WoodPanel species="cherry">...</WoodPanel>   // Reddish-brown, classic
<WoodPanel species="mahogany">...</WoodPanel> // Deep, exotic red
```

### CSS Custom Properties

```css
:root {
  --vanguard-oak-medium: #7b5530;  /* Override oak color */
  --vanguard-focus-ring-color: #ffd700;  /* Custom focus ring */
}
```

## Documentation

- [Full API Reference](./docs/api-reference.md)
- [Component Gallery](https://vanguard-wooden-uikit.vercel.app)
- [Migration Guide](./docs/migration-guide.md)
- [Accessibility Guide](./docs/accessibility.md)
- [Performance Guide](./docs/performance.md)

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14.1+ |
| Edge | 90+ |

## Contributing

We welcome contributions! See our [Contributing Guide](./CONTRIBUTING.md).

## License

MIT © [Vanguard Team](./LICENSE)
```

---

### 9.2 API Documentation

**File:** `/docs/api-reference.md`

**Structure:**
```markdown
# API Reference

Complete API documentation for all Vanguard Wooden UI Kit components and hooks.

## Components

### WoodPanel

**Import:**
```tsx
import { WoodPanel } from 'vanguard-wooden-uikit';
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `species` | `WoodSpecies` | `'oak'` | Wood species for texture |
| `variant` | `'natural' \| 'varnished' \| 'matte' \| 'distressed'` | `'natural'` | Finish variant |
| `withGrain` | `boolean` | `false` | Enable grain overlay animation |
| `withGrowthRings` | `boolean` | `false` | Enable growth rings effect |
| `knotCount` | `number` | `0` | Number of decorative knots |
| `className` | `string` | - | Additional CSS classes |
| `style` | `CSSProperties` | - | Inline style overrides |

**Example:**
```tsx
<WoodPanel 
  species="walnut" 
  variant="varnished"
  withGrain
  className="p-8 rounded-2xl"
>
  <h2>Panel Content</h2>
</WoodPanel>
```

---

### WoodButton

**Import:**
```tsx
import { WoodButton } from 'vanguard-wooden-uikit';
```

**Props:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `species` | `WoodSpecies` | `'oak'` | Wood species |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | Button variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `isLoading` | `boolean` | `false` | Loading state |
| `leftIcon` | `ReactNode` | - | Icon on left side |
| `rightIcon` | `ReactNode` | - | Icon on right side |
| `fullWidth` | `boolean` | `false` | Full width button |

**Example:**
```tsx
<WoodButton 
  species="cherry"
  variant="primary"
  leftIcon={<SendIcon />}
  isLoading={isSubmitting}
  onClick={handleSubmit}
>
  Send Message
</WoodButton>
```

---

## Hooks

### useWoodTexture

**Import:**
```tsx
import { useWoodTexture } from 'vanguard-wooden-uikit';
```

**Options:**

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `species` | `WoodSpecies` | (required) | Wood species |
| `variant` | `string` | `'natural'` | Finish variant |
| `grainIntensity` | `number` | `0.3` | Grain opacity (0-1) |
| `knotCount` | `number` | `0` | Number of knots |

**Returns:**

| Return Value | Type | Description |
|--------------|------|-------------|
| `textureStyles` | `CSSProperties` | Wood texture styles |
| `grainStyles` | `CSSProperties` | Grain overlay styles |
| `cssVariables` | `Record<string, string>` | CSS custom properties |
| `speciesColors` | `WoodSpeciesColors` | Color palette for species |

**Example:**
```tsx
function CustomComponent() {
  const { textureStyles, grainStyles } = useWoodTexture({
    species: 'oak',
    grainIntensity: 0.5,
  });

  return (
    <div style={{ ...textureStyles, ...grainStyles }}>
      Custom wood content
    </div>
  );
}
```

---

### useGrainEffect

**Import:**
```tsx
import { useGrainEffect } from 'vanguard-wooden-uikit';
```

**Options:**

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `duration` | `number` | `8` | Animation duration (seconds) |
| `intensity` | `number` | `0.3` | Grain intensity (0-1) |
| `paused` | `boolean` | `false` | Pause animation |
| `respectReducedMotion` | `boolean` | `true` | Respect system preferences |

**Returns:**

| Return Value | Type | Description |
|--------------|------|-------------|
| `animationStyles` | `CSSProperties` | Animation CSS |
| `grainRef` | `RefObject` | Ref for grain element |
| `isAnimating` | `boolean` | Animation state |
| `toggleAnimation` | `() => void` | Toggle function |

**Example:**
```tsx
function AnimatedPanel() {
  const { animationStyles, toggleAnimation } = useGrainEffect({
    duration: 10,
    intensity: 0.4,
  });

  return (
    <div>
      <div style={animationStyles} />
      <button onClick={toggleAnimation}>Toggle</button>
    </div>
  );
}
```
```

---

### 9.3 Usage Examples

**File:** `/examples/`

**Directory Structure:**
```
examples/
├── basic/
│   └── README.md         # Basic usage examples
├── advanced/
│   └── README.md         # Advanced customization
├── nextjs/
│   └── README.md         # Next.js integration
├── theming/
│   └── README.md         # Theme customization
└── accessibility/
    └── README.md         # Accessibility patterns
```

**Example: Basic Usage**
```tsx
// examples/basic/button-variants.tsx
import { WoodButton } from 'vanguard-wooden-uikit';

function ButtonVariants() {
  return (
    <div className="flex gap-4">
      <WoodButton species="oak" variant="primary">Primary</WoodButton>
      <WoodButton species="walnut" variant="secondary">Secondary</WoodButton>
      <WoodButton species="cherry" variant="ghost">Ghost</WoodButton>
      <WoodButton species="mahogany" variant="danger">Danger</WoodButton>
    </div>
  );
}
```

**Example: Next.js Integration**
```tsx
// examples/nextjs/app/page.tsx
'use client';

import { WoodPanel, WoodNavigation, WoodCard } from 'vanguard-wooden-uikit';
import 'vanguard-wooden-uikit/styles';

export default function Home() {
  return (
    <main>
      <WoodNavigation
        species="walnut"
        logo={<Logo />}
        items={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
        sticky
      />
      
      <WoodPanel species="oak" withGrain className="py-20">
        <WoodCard species="walnut" elevation="lg">
          <h1>Welcome to Vanguard</h1>
          <p>Beautiful wood textures for your UI</p>
        </WoodCard>
      </WoodPanel>
    </main>
  );
}
```

---

### 9.4 Migration Guide

**File:** `/docs/migration-guide.md`

**Structure:**
```markdown
# Migration Guide

## From MVP HTML to npm Package

If you're migrating from the original `vanguard-wooden-uikit.html` file to the npm package, follow this guide.

### Step 1: Install Package

```bash
npm install vanguard-wooden-uikit
```

### Step 2: Replace CSS Classes with Components

**Before (HTML/CSS):**
```html
<div class="wood-oak wood-grain-overlay p-8">
  <button class="btn-wood-authentic">Click Me</button>
</div>
```

**After (React Component):**
```tsx
import { WoodPanel, WoodButton } from 'vanguard-wooden-uikit';

<WoodPanel species="oak" withGrain className="p-8">
  <WoodButton>Click Me</WoodButton>
</WoodPanel>
```

### Step 3: Replace CSS Custom Properties

**Before:**
```css
--oak-medium: #6b4423;
--oak-gold: #c9a227;
```

**After:**
```css
--vanguard-oak-medium: #6b4423;
--vanguard-oak-gold: #c9a227;
```

### Step 4: Use Hooks for Custom Implementations

**Before:**
```javascript
// Manual SVG filter creation
const woodTexture = `url("data:image/svg+xml,...")`;
```

**After:**
```tsx
const { textureStyles } = useWoodTexture({ species: 'oak' });
<div style={textureStyles}>Content</div>
```

### Breaking Changes

| MVP HTML | npm Package | Notes |
|----------|-------------|-------|
| `.wood-oak` class | `<WoodPanel species="oak" />` | Component-based API |
| `.btn-wood-authentic` | `<WoodButton />` | Props-based configuration |
| CSS variables without prefix | `--vanguard-*` prefix | Namespaced variables |
| Manual SVG filters | `useWoodTexture` hook | Abstracted implementation |

### Common Patterns

#### Navigation Bar

**Before:**
```html
<nav class="nav-wood px-6 py-4">...</nav>
```

**After:**
```tsx
<WoodNavigation species="walnut" sticky />
```

#### Card with Glass Effect

**Before:**
```html
<div class="vanguard-card p-8">...</div>
```

**After:**
```tsx
<WoodCard species="walnut" glassFusion className="p-8" />
```

#### Form Input

**Before:**
```html
<input class="bg-black/30 border border-wood-gold/30 ...">
```

**After:**
```tsx
<WoodInput species="oak" type="email" />
```

## Troubleshooting

### Issue: Styles not applying

**Solution:** Ensure you import the CSS:
```tsx
import 'vanguard-wooden-uikit/styles';
```

### Issue: TypeScript errors

**Solution:** Make sure you're using the correct props:
```tsx
// ✅ Correct
<WoodPanel species="oak" />

// ❌ Incorrect
<WoodPanel woodType="oak" />
```

### Issue: Wood texture not visible

**Solution:** Check that the component has dimensions:
```tsx
<WoodPanel species="oak" className="min-h-[200px]">
  Content
</WoodPanel>
```
```

---

### 9.5 Storybook Stories

**File:** `/.storybook/main.ts`

**Configuration:**
```typescript
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
};

export default config;
```

**Example Story: WoodButton**
```tsx
// src/components/WoodButton/WoodButton.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { WoodButton } from './WoodButton';

const meta = {
  title: 'Components/WoodButton',
  component: WoodButton,
  parameters: {
    layout: 'centered',
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    species: {
      control: 'select',
      options: ['oak', 'walnut', 'cherry', 'mahogany'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof WoodButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    children: 'Click Me',
    species: 'oak',
    variant: 'primary',
  },
};

// All species
export const AllSpecies: Story = {
  render: () => (
    <div className="flex gap-4">
      <WoodButton species="oak">Oak</WoodButton>
      <WoodButton species="walnut">Walnut</WoodButton>
      <WoodButton species="cherry">Cherry</WoodButton>
      <WoodButton species="mahogany">Mahogany</WoodButton>
    </div>
  ),
};

// All variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <WoodButton variant="primary">Primary</WoodButton>
      <WoodButton variant="secondary">Secondary</WoodButton>
      <WoodButton variant="ghost">Ghost</WoodButton>
      <WoodButton variant="danger">Danger</WoodButton>
    </div>
  ),
};

// Loading state
export const Loading: Story = {
  args: {
    children: 'Loading...',
    isLoading: true,
  },
};

// With icons
export const WithIcons: Story = {
  args: {
    children: 'Send',
    leftIcon: <SendIcon />,
    rightIcon: <ArrowRightIcon />,
  },
};

// Disabled state
export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
};

// Accessibility test
export const A11y: Story = {
  args: {
    children: 'Accessible Button',
    species: 'walnut',
  },
  parameters: {
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'button-name', enabled: true },
        ],
      },
    },
  },
};
```

**Example Story: WoodPanel**
```tsx
// src/components/WoodPanel/WoodPanel.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { WoodPanel } from './WoodPanel';

const meta = {
  title: 'Components/WoodPanel',
  component: WoodPanel,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    species: {
      control: 'select',
      options: ['oak', 'walnut', 'cherry', 'mahogany'],
    },
    variant: {
      control: 'select',
      options: ['natural', 'varnished', 'matte', 'distressed'],
    },
  },
} satisfies Meta<typeof WoodPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    species: 'oak',
    children: (
      <div className="p-8">
        <h2>Panel Content</h2>
        <p>This is a wood panel with procedural texture.</p>
      </div>
    ),
  },
};

export const Varnished: Story = {
  args: {
    species: 'walnut',
    variant: 'varnished',
    children: (
      <div className="p-8">
        <h2>Varnished Finish</h2>
        <p>High-gloss varnish effect with specular highlights.</p>
      </div>
    ),
  },
};

export const WithGrain: Story = {
  args: {
    species: 'cherry',
    withGrain: true,
    children: (
      <div className="p-8">
        <h2>Animated Grain</h2>
        <p>Wood grain with subtle animation.</p>
      </div>
    ),
  },
};

export const WithGrowthRings: Story = {
  args: {
    species: 'mahogany',
    withGrowthRings: true,
    children: (
      <div className="p-8">
        <h2>Growth Rings</h2>
        <p>Natural growth ring patterns.</p>
      </div>
    ),
  },
};
```

---

## 10. Release Criteria

### 10.1 Pre-Launch Checklist

**Code Quality:**
- [ ] All P0 (Must-Have) features implemented
- [ ] All P1 (Should-Have) features implemented or deferred with documentation
- [ ] TypeScript strict mode enabled, no `any` types
- [ ] ESLint passes with zero errors
- [ ] Prettier formatting consistent
- [ ] No console.log() statements in production code
- [ ] No TODO/FIXME comments in critical paths

**Testing:**
- [ ] Unit test coverage >80%
- [ ] All tests passing (CI green)
- [ ] Accessibility tests passing (axe-core)
- [ ] Manual keyboard navigation tested
- [ ] Screen reader testing completed (NVDA, VoiceOver)
- [ ] Cross-browser testing completed (Chrome, Firefox, Safari, Edge)
- [ ] Mobile testing completed (iOS Safari, Chrome Android)

**Performance:**
- [ ] Bundle size <30KB gzipped (core)
- [ ] Bundle size <50KB gzipped (full)
- [ ] Lighthouse Performance score >90
- [ ] Component render time <16ms
- [ ] No memory leaks detected

**Documentation:**
- [ ] README.md complete with quick start
- [ ] API reference documentation complete
- [ ] All components have Storybook stories
- [ ] Usage examples provided
- [ ] Migration guide written
- [ ] CONTRIBUTING.md present
- [ ] CHANGELOG.md initialized

**Security:**
- [ ] npm audit passes (no critical/high vulnerabilities)
- [ ] No eval(), Function(), or dangerous innerHTML
- [ ] CSP-compatible implementation
- [ ] No sensitive data or telemetry
- [ ] Dependencies pinned to specific versions

**Package:**
- [ ] package.json configured correctly
- [ ] Peer dependencies specified
- [ ] Exports map configured for tree-shaking
- [ ] TypeScript types included
- [ ] LICENSE file present (MIT)
- [ ] .npmignore configured
- [ ] Repository links correct

**CI/CD:**
- [ ] GitHub Actions workflows configured
- [ ] Tests run on PR and push
- [ ] Bundle size check on PR
- [ ] Lighthouse CI configured
- [ ] Automated npm publish on tag

**Final Review:**
- [ ] Code review completed by 2+ developers
- [ ] Accessibility audit completed
- [ ] Performance audit completed
- [ ] Documentation review completed
- [ ] Stakeholder sign-off obtained

---

### 10.2 v1.0.0 Definition of Done

**v1.0.0 is considered "Done" when:**

1. **All P0 Features Complete**
   - WoodPanel, WoodButton, WoodCard components working
   - All 4 wood species (Oak, Walnut, Cherry, Mahogany) functional
   - CSS custom properties exposed and customizable
   - TypeScript types complete and accurate
   - Tree-shaking working correctly

2. **Quality Gates Passed**
   - Test coverage >80%
   - Bundle size <30KB gzipped
   - Lighthouse scores >90 (Performance, Accessibility)
   - WCAG 2.1 AA compliance verified
   - Security audit clean

3. **Documentation Complete**
   - README with working quick start
   - API reference for all components
   - Storybook with all component stories
   - Migration guide for MVP users
   - Usage examples for common patterns

4. **Developer Experience Validated**
   - Time to first component <5 minutes
   - TypeScript types work out of the box
   - No breaking changes from beta
   - Error messages are helpful and actionable

5. **Stakeholder Approval**
   - Product owner sign-off
   - Technical lead sign-off
   - Design team sign-off
   - Accessibility audit sign-off

---

### 10.3 Go/No-Go Criteria

**GO Criteria (All Must Be True):**

| Criteria | Verification Method | Owner |
|----------|---------------------|-------|
| All P0 features implemented | Feature checklist | Tech Lead |
| Test coverage >80% | Coverage report | QA Lead |
| Bundle size <30KB | BundlePhobia | Tech Lead |
| Lighthouse >90 | Lighthouse CI | Performance Lead |
| Accessibility AA compliant | axe-core + manual audit | Accessibility Lead |
| Security audit clean | npm audit | Security Lead |
| Documentation complete | Documentation checklist | Docs Lead |
| Stakeholder sign-off | Approval form | Product Owner |

**NO-GO Criteria (Any Single Item Triggers No-Go):**

| Issue | Severity | Resolution Required |
|-------|----------|---------------------|
| Critical security vulnerability | Critical | Patch and re-audit |
| Accessibility violation (critical) | Critical | Fix and re-test |
| Bundle size >50KB | High | Optimize or defer features |
| Test coverage <70% | High | Write additional tests |
| Breaking change from beta | High | Revert or version bump |
| Missing P0 feature | High | Implement or descoped with approval |
| Documentation incomplete | Medium | Complete documentation |
| Cross-browser issue | Medium | Fix or document limitation |

**Go/No-Go Meeting Agenda:**

1. Review feature completeness (P0, P1 status)
2. Review quality metrics (coverage, bundle size, Lighthouse)
3. Review accessibility audit results
4. Review security audit results
5. Review documentation completeness
6. Discuss any known issues or limitations
7. Stakeholder feedback
8. Final Go/No-Go decision
9. If Go: Set release date and communication plan
10. If No-Go: Identify blockers and timeline for resolution

---

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| **Wood Species** | One of four wood types: Oak, Walnut, Cherry, Mahogany |
| **Procedural Texture** | Computer-generated texture using algorithms (not images) |
| **feTurbulence** | SVG filter element for creating noise patterns |
| **feColorMatrix** | SVG filter for color manipulation |
| **feDiffuseLighting** | SVG filter for lighting effects |
| **Grain Overlay** | Animated wood grain effect layer |
| **Growth Rings** | Concentric ring patterns in wood texture |
| **Varnished Finish** | High-gloss wood finish variant |
| **Glass Fusion** | Combination of frosted glass and wood effects |
| **WCAG 2.1 AA** | Web Content Accessibility Guidelines Level AA |

---

## Appendix B: References

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickstart/)
- [SVG Filter Tutorial](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Filters)
- [React TypeScript Cheatsheets](https://react-typescript-cheatsheet.netlify.app/)
- [npm Package Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [Storybook Documentation](https://storybook.js.org/docs)
- [BundlePhobia](https://bundlephobia.com/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

---

## Appendix C: Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1 | 2026-03-16 | Vanguard Team | Initial draft |
| 1.0 | TBD | Vanguard Team | Final release |

---

**PRD Approval:**

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner | | | |
| Technical Lead | | | |
| Design Lead | | | |
| Accessibility Lead | | | |

---

**End of Document**
