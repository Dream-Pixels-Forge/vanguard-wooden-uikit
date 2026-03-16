/**
 * Vanguard Wooden UI Kit - TypeScript Theme Token Definitions
 *
 * Type-safe definitions for all CSS custom properties and theme configurations.
 * Provides IntelliSense support and compile-time validation for theme tokens.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import { isValidSpecies } from './woodSpecies';

// ==========================================================================
// WOOD SPECIES TYPES
// ==========================================================================

/**
 * Available wood species for the UI kit
 */
export type WoodSpecies = 'oak' | 'walnut' | 'cherry' | 'mahogany';

/**
 * Color palette for a wood species
 */
export interface WoodColorPalette {
  /** Darkest wood tone - used for text, borders, shadows */
  dark: string;
  /** Medium wood tone - primary brand color */
  medium: string;
  /** Light wood tone - backgrounds, highlights */
  light: string;
  /** Gold accent color - focus states, special elements */
  gold: string;
  /** Muted gold (rgba) - overlays, subtle accents */
  goldMuted: string;
}

/**
 * SVG filter parameters for procedural wood texture generation
 */
export interface WoodTextureFilters {
  /** Base frequency for noise generation (controls grain fineness) */
  baseFrequency: number;
  /** Number of octaves for turbulence (controls grain complexity) */
  numOctaves: number;
  /** Random seed for reproducible grain patterns */
  seed: number;
  /** Scale factor for grain pattern (0.5-2.0) */
  grainScale: number;
  /** Rotation angle for grain direction */
  grainRotation: number;
  /** Spacing between growth rings in pixels */
  growthRingSpacing: number;
  /** Width of growth rings in pixels */
  growthRingWidth: number;
  /** Frequency of knots in the grain (0.001-0.01) */
  knotFrequency: number;
  /** Average knot size in pixels */
  knotSize: number;
  /** Blur radius for knot softening */
  knotBlur: number;
}

/**
 * Complete wood species configuration
 */
export interface WoodSpeciesConfig {
  /** Species identifier */
  id: WoodSpecies;
  /** Display name */
  name: string;
  /** Description of visual characteristics */
  description: string;
  /** Color palette */
  colors: WoodColorPalette;
  /** Texture filter parameters */
  filters: WoodTextureFilters;
  /** Grain pattern description for documentation */
  grainPattern: string;
  /** Recommended use cases */
  recommendedUses: string[];
  /** CSS class name */
  className: string;
  /** Data attribute value */
  dataAttribute: string;
}

// ==========================================================================
// THEME MODE TYPES
// ==========================================================================

/**
 * Available theme modes
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Theme mode configuration
 */
export interface ThemeModeConfig {
  /** Mode identifier */
  id: ThemeMode;
  /** Display name */
  name: string;
  /** CSS class name */
  className: string;
  /** Data attribute value */
  dataAttribute: string;
}

// ==========================================================================
// CSS CUSTOM PROPERTY TYPES
// ==========================================================================

/**
 * Color token categories
 */
export interface ColorTokens {
  // Wood species colors
  woodOakDark: string;
  woodOakMedium: string;
  woodOakLight: string;
  woodOakGold: string;
  woodOakGoldMuted: string;

  woodWalnutDark: string;
  woodWalnutMedium: string;
  woodWalnutLight: string;
  woodWalnutGold: string;
  woodWalnutGoldMuted: string;

  woodCherryDark: string;
  woodCherryMedium: string;
  woodCherryLight: string;
  woodCherryGold: string;
  woodCherryGoldMuted: string;

  woodMahoganyDark: string;
  woodMahoganyMedium: string;
  woodMahoganyLight: string;
  woodMahoganyGold: string;
  woodMahoganyGoldMuted: string;

  // Semantic colors
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  bgSurface: string;
  bgSurfaceOverlay: string;

  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  textMuted: string;
  textDisabled: string;

  borderDefault: string;
  borderSubtle: string;
  borderStrong: string;
  borderFocus: string;

  // State colors
  stateHoverOverlay: string;
  stateHoverBorder: string;
  stateHoverText: string;

  stateActiveOverlay: string;
  stateActiveBorder: string;
  stateActiveText: string;

  stateFocusRing: string;
  stateFocusOutline: string;
  stateFocusOffset: string;

  stateDisabledBg: string;
  stateDisabledText: string;
  stateDisabledBorder: string;
  stateDisabledOpacity: string;

  stateSelectedBg: string;
  stateSelectedBorder: string;
  stateSelectedText: string;
}

/**
 * Texture token definitions
 */
export interface TextureTokens {
  // Oak texture
  textureOakBaseFrequency: string;
  textureOakNumOctaves: string;
  textureOakSeed: string;
  textureOakGrainScale: string;
  textureOakGrainRotation: string;
  textureOakGrowthRingSpacing: string;
  textureOakGrowthRingWidth: string;
  textureOakKnotFrequency: string;
  textureOakKnotSize: string;
  textureOakKnotBlur: string;

  // Walnut texture
  textureWalnutBaseFrequency: string;
  textureWalnutNumOctaves: string;
  textureWalnutSeed: string;
  textureWalnutGrainScale: string;
  textureWalnutGrainRotation: string;
  textureWalnutGrowthRingSpacing: string;
  textureWalnutGrowthRingWidth: string;
  textureWalnutKnotFrequency: string;
  textureWalnutKnotSize: string;
  textureWalnutKnotBlur: string;

  // Cherry texture
  textureCherryBaseFrequency: string;
  textureCherryNumOctaves: string;
  textureCherrySeed: string;
  textureCherryGrainScale: string;
  textureCherryGrainRotation: string;
  textureCherryGrowthRingSpacing: string;
  textureCherryGrowthRingWidth: string;
  textureCherryKnotFrequency: string;
  textureCherryKnotSize: string;
  textureCherryKnotBlur: string;

  // Mahogany texture
  textureMahoganyBaseFrequency: string;
  textureMahoganyNumOctaves: string;
  textureMahoganySeed: string;
  textureMahoganyGrainScale: string;
  textureMahoganyGrainRotation: string;
  textureMahoganyGrowthRingSpacing: string;
  textureMahoganyGrowthRingWidth: string;
  textureMahoganyKnotFrequency: string;
  textureMahoganyKnotSize: string;
  textureMahoganyKnotBlur: string;

  // Generic texture controls
  textureGrainOpacity: string;
  textureGrainBlendMode: string;
  textureGlossOpacity: string;
  textureGlossBlendMode: string;
}

/**
 * Spacing token definitions
 */
export interface SpacingTokens {
  // Base scale
  space0: string;
  space1: string;
  space2: string;
  space3: string;
  space4: string;
  space5: string;
  space6: string;
  space8: string;
  space10: string;
  space12: string;
  space16: string;
  space20: string;
  space24: string;

  // Component padding
  paddingXs: string;
  paddingSm: string;
  paddingMd: string;
  paddingLg: string;
  paddingXl: string;

  // Gap utilities
  gapXs: string;
  gapSm: string;
  gapMd: string;
  gapLg: string;
  gapXl: string;
}

/**
 * Border radius token definitions
 */
export interface BorderRadiusTokens {
  radiusNone: string;
  radiusSm: string;
  radiusMd: string;
  radiusLg: string;
  radiusXl: string;
  radius2xl: string;
  radiusFull: string;

  // Wood-specific
  radiusWoodSm: string;
  radiusWoodMd: string;
  radiusWoodLg: string;
}

/**
 * Typography token definitions
 */
export interface TypographyTokens {
  // Font families
  fontFamilyDisplay: string;
  fontFamilyBody: string;
  fontFamilyMono: string;

  // Font sizes
  fontSizeXs: string;
  fontSizeSm: string;
  fontSizeBase: string;
  fontSizeLg: string;
  fontSizeXl: string;
  fontSize2xl: string;
  fontSize3xl: string;
  fontSize4xl: string;
  fontSize5xl: string;
  fontSize6xl: string;

  // Font weights
  fontWeightLight: string;
  fontWeightNormal: string;
  fontWeightMedium: string;
  fontWeightSemibold: string;
  fontWeightBold: string;
  fontWeightExtrabold: string;

  // Line heights
  lineHeightNone: string;
  lineHeightTight: string;
  lineHeightSnug: string;
  lineHeightNormal: string;
  lineHeightRelaxed: string;
  lineHeightLoose: string;

  // Letter spacing
  letterSpacingTighter: string;
  letterSpacingTight: string;
  letterSpacingNormal: string;
  letterSpacingWide: string;
  letterSpacingWider: string;
  letterSpacingWidest: string;
}

/**
 * Animation token definitions
 */
export interface AnimationTokens {
  // Timing functions
  easeLinear: string;
  easeIn: string;
  easeOut: string;
  easeInOut: string;
  easeBounce: string;
  easeWood: string;

  // Duration
  durationInstant: string;
  durationFast: string;
  durationNormal: string;
  durationSlow: string;
  durationSlower: string;
  durationSlowest: string;

  // Grain animation
  grainAnimationDuration: string;
  grainAnimationIteration: string;
  grainAnimationDirection: string;
  grainAnimationTiming: string;

  // Hover transitions
  hoverTransitionDuration: string;
  hoverTransitionTiming: string;
  hoverTransitionProperty: string;

  // Transform values
  transformScaleHover: string;
  transformScaleActive: string;
  transformScaleFocus: string;
  transformTranslateHoverY: string;
  transformRotateSubtle: string;
}

/**
 * Shadow and elevation token definitions
 */
export interface ShadowTokens {
  // Elevation levels
  elevation0: string;
  elevation1: string;
  elevation2: string;
  elevation3: string;
  elevation4: string;
  elevation5: string;

  // Wood depth shadows
  shadowWoodSm: string;
  shadowWoodMd: string;
  shadowWoodLg: string;
  shadowWoodXl: string;

  // Inner shadows
  shadowWoodInnerSm: string;
  shadowWoodInnerMd: string;
  shadowWoodInnerLg: string;

  // Glow effects
  glowGoldSm: string;
  glowGoldMd: string;
  glowGoldLg: string;
  glowGoldXl: string;
}

/**
 * Z-index token definitions
 */
export interface ZIndexTokens {
  zIndexBase: string;
  zIndexDropdown: string;
  zIndexSticky: string;
  zIndexFixed: string;
  zIndexOverlay: string;
  zIndexModal: string;
  zIndexPopover: string;
  zIndexTooltip: string;
  zIndexToast: string;
}

/**
 * Breakpoint token definitions
 */
export interface BreakpointTokens {
  breakpointSm: string;
  breakpointMd: string;
  breakpointLg: string;
  breakpointXl: string;
  breakpoint2xl: string;

  // Container max widths
  containerSm: string;
  containerMd: string;
  containerLg: string;
  containerXl: string;
  container2xl: string;
  containerFull: string;
}

/**
 * Opacity token definitions
 */
export interface OpacityTokens {
  opacity0: string;
  opacity25: string;
  opacity50: string;
  opacity75: string;
  opacity100: string;

  // Wood grain opacity layers
  opacityGrainBase: string;
  opacityGrainMid: string;
  opacityGrainHighlight: string;
  opacityGloss: string;
  opacityVarnish: string;
}

// ==========================================================================
// COMPLETE THEME TOKEN INTERFACE
// ==========================================================================

/**
 * Complete theme token collection
 */
export interface ThemeTokens extends 
  ColorTokens, 
  TextureTokens, 
  SpacingTokens, 
  BorderRadiusTokens,
  TypographyTokens,
  AnimationTokens,
  ShadowTokens,
  ZIndexTokens,
  BreakpointTokens,
  OpacityTokens {}

// ==========================================================================
// THEME CONTEXT TYPES
// ==========================================================================

/**
 * Theme context state
 */
export interface ThemeState {
  /** Current wood species */
  woodSpecies: WoodSpecies;
  /** Current theme mode (light/dark) */
  mode: ThemeMode;
  /** Whether theme is being loaded */
  isLoading: boolean;
  /** Whether user has manually overridden the theme */
  isUserOverride: boolean;
}

/**
 * Theme context actions
 */
export interface ThemeActions {
  /** Set wood species */
  setWoodSpecies: (species: WoodSpecies) => void;
  /** Set theme mode */
  setMode: (mode: ThemeMode) => void;
  /** Toggle between light and dark mode */
  toggleMode: () => void;
  /** Reset to system preferences */
  resetToSystem: () => void;
}

/**
 * Theme context type
 */
export interface ThemeContextType extends ThemeState, ThemeActions {
  /** Available wood species configurations */
  availableSpecies: WoodSpeciesConfig[];
  /** Get current species configuration */
  getCurrentSpecies: () => WoodSpeciesConfig;
  /** Get CSS variable name for a token */
  getCssVar: (tokenName: keyof ThemeTokens) => string;
  /** Get computed token value */
  getTokenValue: (tokenName: keyof ThemeTokens) => string;
}

// ==========================================================================
// STORAGE TYPES
// ==========================================================================

/**
 * Theme preferences stored in localStorage
 */
export interface ThemePreferences {
  woodSpecies: WoodSpecies;
  mode: ThemeMode;
  isUserOverride: boolean;
  lastUpdated: number;
}

/**
 * Storage key constants
 */
export const STORAGE_KEYS = {
  THEME_PREFERENCES: 'vanguard-wooden-theme-preferences',
  THEME_VERSION: 'vanguard-wooden-theme-version',
} as const;

// ==========================================================================
// VALIDATION UTILITIES
// ==========================================================================

/**
 * Type guard to validate ThemePreferences structure at runtime
 * 
 * @param data - Unknown data to validate
 * @returns True if data is valid ThemePreferences
 */
export function isValidThemePreferences(data: unknown): data is ThemePreferences {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const prefs = data as Record<string, unknown>;

  // Check for prototype pollution attempts
  const dangerousKeys = ['__proto__', 'constructor', 'prototype'];
  if (dangerousKeys.some(key => key in prefs)) {
    console.warn('[Security] Potential prototype pollution detected');
    return false;
  }

  // Validate required fields exist
  const requiredFields = ['woodSpecies', 'mode', 'isUserOverride', 'lastUpdated'];
  if (!requiredFields.every(field => field in prefs)) {
    return false;
  }

  // Validate field types
  return (
    typeof prefs.woodSpecies === 'string' &&
    isValidSpecies(prefs.woodSpecies) &&
    (prefs.mode === 'light' || prefs.mode === 'dark') &&
    typeof prefs.isUserOverride === 'boolean' &&
    typeof prefs.lastUpdated === 'number' &&
    // Validate lastUpdated is a reasonable timestamp (not in the future)
    prefs.lastUpdated <= Date.now() + 86400000 && // Allow 1 day clock skew
    prefs.lastUpdated >= 0
  );
}

/**
 * Safely parse and validate theme preferences from localStorage
 * 
 * @param stored - Raw string from localStorage
 * @returns Validated preferences or null if invalid
 */
export function safeParsePreferences(stored: string): ThemePreferences | null {
  try {
    const parsed: unknown = JSON.parse(stored);

    if (!isValidThemePreferences(parsed)) {
      console.warn('[Security] Invalid theme preferences structure');
      return null;
    }

    // Return sanitized object with only known fields
    return {
      woodSpecies: parsed.woodSpecies,
      mode: parsed.mode,
      isUserOverride: parsed.isUserOverride,
      lastUpdated: parsed.lastUpdated,
    };
  } catch (error) {
    console.warn('[Security] Failed to parse theme preferences:', 
      error instanceof Error ? error.message : 'Unknown error');
    return null;
  }
}

// ==========================================================================
// UTILITY TYPES
// ==========================================================================

/**
 * CSS variable name mapper
 * Converts camelCase token names to kebab-case CSS variable names
 * 
 * @example
 * CssVarName<'woodOakDark'> // '--wood-oak-dark'
 * CssVarName<'fontSizeBase'> // '--font-size-base'
 */
export type CssVarName<T extends string> = T extends `${infer First}${infer Rest}`
  ? First extends Uppercase<First>
    ? `--${Lowercase<First>}${CssVarName<Rest>}`
    : `${First}${CssVarName<Rest>}`
  : T;

/**
 * Extract CSS custom property names from token interface
 */
export type TokenKeys = keyof ThemeTokens;

/**
 * Map of token keys to CSS variable names (for documentation)
 * This interface shows the mapping between token names and CSS variables
 */
export interface TokenToCssVarMap {
  // Color tokens - Oak
  woodOakDark: '--wood-oak-dark';
  woodOakMedium: '--wood-oak-medium';
  woodOakLight: '--wood-oak-light';
  woodOakGold: '--wood-oak-gold';
  woodOakGoldMuted: '--wood-oak-gold-muted';
  
  // Color tokens - Walnut
  woodWalnutDark: '--wood-walnut-dark';
  woodWalnutMedium: '--wood-walnut-medium';
  woodWalnutLight: '--wood-walnut-light';
  woodWalnutGold: '--wood-walnut-gold';
  woodWalnutGoldMuted: '--wood-walnut-gold-muted';
  
  // Color tokens - Cherry
  woodCherryDark: '--wood-cherry-dark';
  woodCherryMedium: '--wood-cherry-medium';
  woodCherryLight: '--wood-cherry-light';
  woodCherryGold: '--wood-cherry-gold';
  woodCherryGoldMuted: '--wood-cherry-gold-muted';
  
  // Color tokens - Mahogany
  woodMahoganyDark: '--wood-mahogany-dark';
  woodMahoganyMedium: '--wood-mahogany-medium';
  woodMahoganyLight: '--wood-mahogany-light';
  woodMahoganyGold: '--wood-mahogany-gold';
  woodMahoganyGoldMuted: '--wood-mahogany-gold-muted';
}
