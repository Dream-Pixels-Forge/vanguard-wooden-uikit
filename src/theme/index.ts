/**
 * Vanguard Wooden UI Kit - Theme Module Exports
 *
 * Central export point for all theme-related modules, tokens, and utilities.
 * Provides a clean API for consuming theme functionality throughout the application.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import type { WoodSpecies, ThemeMode } from './tokens';

// ==========================================================================
// TYPE EXPORTS
// ==========================================================================

export type {
  WoodSpecies,
  WoodColorPalette,
  WoodTextureFilters,
  WoodSpeciesConfig,
  ThemeMode,
  ThemeModeConfig,
  ColorTokens,
  TextureTokens,
  SpacingTokens,
  BorderRadiusTokens,
  TypographyTokens,
  AnimationTokens,
  ShadowTokens,
  ZIndexTokens,
  BreakpointTokens,
  OpacityTokens,
  ThemeTokens,
  ThemeState,
  ThemeActions,
  ThemeContextType,
  ThemePreferences,
  CssVarName,
  TokenKeys,
  TokenToCssVarMap,
} from './tokens';

export { STORAGE_KEYS } from './tokens';

// Validation utilities
export { 
  isValidThemePreferences, 
  safeParsePreferences 
} from './tokens';

// ==========================================================================
// WOOD SPECIES EXPORTS
// ==========================================================================

export {
  oak,
  walnut,
  cherry,
  mahogany,
  woodSpecies,
  woodSpeciesMap,
  getWoodSpecies,
  getWoodSpeciesOrDefault,
  isValidSpecies,
  compareDarkness,
  compareWarmth,
  compareGrainProminence,
  createCustomWoodSpecies,
} from './woodSpecies';

// ==========================================================================
// THEME PROVIDER EXPORTS
// ==========================================================================

export {
  ThemeProvider,
  useTheme,
  useWoodSpecies,
  useThemeMode,
  withTheme,
  ThemeConsumer,
  themeContext,
} from './theme-provider';

export type {
  ThemeProviderProps,
  WithThemeProps,
} from './theme-provider';

// ==========================================================================
// CSS TOKEN UTILITIES
// ==========================================================================

/**
 * Get CSS variable name for a token
 * @param tokenName - The token name in camelCase
 * @returns The CSS variable name (e.g., '--wood-oak-dark')
 */
export function getCssVarName(tokenName: string): string {
  return `--${tokenName
    .replace(/([A-Z])/g, '-$1')
    .replace(/^-/, '')
    .toLowerCase()}`;
}

/**
 * Get CSS variable reference for use in styles
 * @param tokenName - The token name in camelCase
 * @returns CSS var() reference string
 */
export function cssVar(tokenName: string): string {
  return `var(${getCssVarName(tokenName)})`;
}

/**
 * Get CSS variable reference with fallback
 * @param tokenName - The token name in camelCase
 * @param fallback - Fallback value if variable is not defined
 * @returns CSS var() reference string with fallback
 */
export function cssVarWithFallback(tokenName: string, fallback: string): string {
  return `var(${getCssVarName(tokenName)}, ${fallback})`;
}

// ==========================================================================
// TOKEN VALUE HELPERS
// ==========================================================================

/**
 * Token name to CSS variable mapping
 */
const tokenMap: Record<string, string> = {
  // Wood colors
  woodOakDark: '--wood-oak-dark',
  woodOakMedium: '--wood-oak-medium',
  woodOakLight: '--wood-oak-light',
  woodOakGold: '--wood-oak-gold',
  woodWalnutDark: '--wood-walnut-dark',
  woodWalnutMedium: '--wood-walnut-medium',
  woodWalnutLight: '--wood-walnut-light',
  woodWalnutGold: '--wood-walnut-gold',
  woodCherryDark: '--wood-cherry-dark',
  woodCherryMedium: '--wood-cherry-medium',
  woodCherryLight: '--wood-cherry-light',
  woodCherryGold: '--wood-cherry-gold',
  woodMahoganyDark: '--wood-mahogany-dark',
  woodMahoganyMedium: '--wood-mahogany-medium',
  woodMahoganyLight: '--wood-mahogany-light',
  woodMahoganyGold: '--wood-mahogany-gold',

  // Semantic colors
  bgPrimary: '--bg-primary',
  bgSecondary: '--bg-secondary',
  bgTertiary: '--bg-tertiary',
  bgSurface: '--bg-surface',
  textPrimary: '--text-primary',
  textSecondary: '--text-secondary',
  textTertiary: '--text-tertiary',
  borderDefault: '--border-default',
  borderFocus: '--border-focus',

  // Spacing
  space1: '--space-1',
  space2: '--space-2',
  space3: '--space-3',
  space4: '--space-4',
  space6: '--space-6',
  space8: '--space-8',

  // Typography
  fontFamilyDisplay: '--font-family-display',
  fontFamilyBody: '--font-family-body',
  fontSizeBase: '--font-size-base',
  fontSizeLg: '--font-size-lg',
  fontSizeXl: '--font-size-xl',

  // Animation
  durationFast: '--duration-fast',
  durationNormal: '--duration-normal',
  durationSlow: '--duration-slow',
  easeOut: '--ease-out',
  easeInOut: '--ease-in-out',

  // Shadows
  elevation1: '--elevation-1',
  elevation2: '--elevation-2',
  elevation3: '--elevation-3',
  shadowWoodSm: '--shadow-wood-sm',
  shadowWoodMd: '--shadow-wood-md',
  shadowWoodLg: '--shadow-wood-lg',
};

/**
 * Get the CSS variable name for a known token
 * @param token - The token key
 * @returns The CSS variable name or undefined if not found
 */
export function getTokenCssVar(token: keyof typeof tokenMap): string | undefined {
  return tokenMap[token];
}

// ==========================================================================
// THEME DETECTION UTILITIES
// ==========================================================================

/**
 * Detect system color scheme preference
 * @returns 'light' or 'dark' based on system preference
 */
export function detectSystemColorScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light';
  }

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  return 'light';
}

/**
 * Check if reduced motion is preferred
 * @returns True if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Check if high contrast mode is enabled
 * @returns True if high contrast is preferred
 */
export function prefersHighContrast(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches;
}

// ==========================================================================
// INLINE STYLE HELPERS
// ==========================================================================

/**
 * Generate inline styles from token values
 * @param tokens - Object mapping CSS property names to token keys
 * @returns React CSSProperties object
 */
export function getTokenStyles(tokens: Record<string, string>): React.CSSProperties {
  const styles: Record<string, string> = {};

  for (const [property, tokenKey] of Object.entries(tokens)) {
    const cssVar = tokenMap[tokenKey] || getCssVarName(tokenKey);
    styles[property] = `var(${cssVar})`;
  }

  return styles;
}

/**
 * Create a style hook for component theming
 * @param baseStyles - Base styles object
 * @returns Function to generate themed styles
 */
export function createThemedStyles<T extends Record<string, React.CSSProperties>>(
  baseStyles: T
): () => T {
  return () => baseStyles;
}

// ==========================================================================
// CONSTANTS
// ==========================================================================

/**
 * Current theme version
 */
export const THEME_VERSION = '1.0.0';

/**
 * Default wood species
 */
export const DEFAULT_WOOD_SPECIES: WoodSpecies = 'oak';

/**
 * Default theme mode
 */
export const DEFAULT_THEME_MODE: ThemeMode = 'light';

/**
 * All available theme modes
 */
export const THEME_MODES: ThemeMode[] = ['light', 'dark'];

/**
 * All available wood species IDs
 */
export const WOOD_SPECIES_IDS = ['oak', 'walnut', 'cherry', 'mahogany'] as const;
