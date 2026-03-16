/**
 * Theme Type Definitions for Vanguard Wooden UI Kit
 * 
 * This module defines types for wood theme configuration, including color palettes,
 * texture settings, lighting, and complete species definitions.
 * 
 * @module types/theme
 */

import { WoodSpecies, WoodFinish } from './core'
import type { ReactNode } from 'react'

/**
 * Wood color palette
 * 
 * Defines the color scheme for a wood species, including various tones
 * and accent colors used in procedural texture generation.
 * 
 * @example
 * const oakPalette: WoodColorPalette = {
 *   dark: '#5C4033',
 *   medium: '#8B6F47',
 *   light: '#D2B48C',
 *   gold: '#DAA520'
 * }
 */
export interface WoodColorPalette {
  /** Dark wood tone for shadows and depth */
  dark: string
  /** Medium wood tone for base color */
  medium: string
  /** Light wood tone for highlights */
  light: string
  /** Gold/accent tone for grain highlights */
  gold: string
}

/**
 * Wood texture configuration
 * 
 * Parameters for procedural wood texture generation using noise algorithms.
 * Controls the appearance of wood grain patterns.
 * 
 * @example
 * const textureConfig: WoodTextureConfig = {
 *   baseFrequency: { x: 0.02, y: 0.02 },
 *   numOctaves: 3,
 *   seed: 42,
 *   blendMode: 'multiply'
 * }
 */
export interface WoodTextureConfig {
  /** Base frequency for noise generation (x, y) */
  baseFrequency: {
    x: number
    y: number
  }
  /** Number of noise octaves for detail */
  numOctaves: number
  /** Random seed for reproducible textures */
  seed: number
  /** Blend mode for layering texture effects */
  blendMode: string
}

/**
 * Grain pattern types
 * 
 * Defines the visual pattern of wood grain.
 * 
 * @example
 * const pattern: GrainPattern = 'straight'
 */
export type GrainPattern = 'straight' | 'curly' | 'birdseye' | 'quartered' | 'rift' | 'custom'

/**
 * Complete wood species definition
 * 
 * Comprehensive definition of a wood species including visual properties,
 * texture parameters, and grain characteristics.
 * 
 * @example
 * const oak: WoodSpeciesDefinition = {
 *   name: 'oak',
 *   colors: { dark: '#5C4033', medium: '#8B6F47', light: '#D2B48C', gold: '#DAA520' },
 *   texture: { baseFrequency: { x: 0.02, y: 0.02 }, numOctaves: 3, seed: 42, blendMode: 'multiply' },
 *   grainPattern: 'straight'
 * }
 */
export interface WoodSpeciesDefinition {
  /** Species name identifier */
  name: string
  /** Color palette for the species */
  colors: WoodColorPalette
  /** Texture generation configuration */
  texture: WoodTextureConfig
  /** Grain pattern type */
  grainPattern: GrainPattern
  /** Optional description of the species */
  description?: string
  /** Optional origin region of the wood */
  origin?: string
}

/**
 * Lighting configuration
 * 
 * Defines lighting parameters for 3D wood appearance, including
 * direction, intensity, and color temperature.
 * 
 * @example
 * const lighting: LightingConfig = {
 *   direction: { x: 45, y: 30 },
 *   intensity: 0.8,
 *   colorTemperature: 5500,
 *   ambientOcclusion: true
 * }
 */
export interface LightingConfig {
  /** Light direction in degrees (x: horizontal, y: vertical) */
  direction: {
    x: number
    y: number
  }
  /** Light intensity (0-1) */
  intensity: number
  /** Color temperature in Kelvin (e.g., 5500 for daylight) */
  colorTemperature: number
  /** Enable ambient occlusion for depth */
  ambientOcclusion: boolean
  /** Optional shadow color */
  shadowColor?: string
  /** Optional highlight color */
  highlightColor?: string
}

/**
 * Theme context
 * 
 * Complete theme configuration combining species, finish, and lighting
 * for consistent wood appearance across components.
 * 
 * @example
 * const theme: WoodThemeContext = {
 *   species: oak,
 *   finish: 'satin',
 *   grainIntensity: 0.7,
 *   lighting: { direction: { x: 45, y: 30 }, intensity: 0.8, colorTemperature: 5500, ambientOcclusion: true }
 * }
 */
export interface WoodThemeContext {
  /** Wood species definition */
  species: WoodSpeciesDefinition
  /** Surface finish type */
  finish: WoodFinish
  /** Grain pattern intensity (0-1) */
  grainIntensity: number
  /** Lighting configuration */
  lighting: LightingConfig
  /** Optional theme name */
  name?: string
  /** Optional dark mode override */
  darkMode?: Partial<WoodThemeContext>
}

/**
 * Theme provider props
 * 
 * Props for the WoodThemeProvider component.
 * 
 * @example
 * <WoodThemeProvider theme={theme}>
 *   <App />
 * </WoodThemeProvider>
 */
export interface WoodThemeProviderProps {
  /** Theme configuration */
  theme: WoodThemeContext
  /** Child components */
  children: ReactNode
  /** Optional className for wrapper */
  className?: string
}

/**
 * Theme hook return type
 * 
 * Return type for useWoodTheme hook.
 * 
 * @example
 * const { theme, species, finish, colors } = useWoodTheme()
 */
export interface UseWoodThemeReturn {
  /** Current theme context */
  theme: WoodThemeContext
  /** Current wood species */
  species: WoodSpeciesDefinition
  /** Current finish type */
  finish: WoodFinish
  /** Current color palette */
  colors: WoodColorPalette
  /** Current grain intensity */
  grainIntensity: number
  /** Current lighting config */
  lighting: LightingConfig
  /** Function to update theme */
  setTheme: (theme: Partial<WoodThemeContext>) => void
}

/**
 * Predefined wood species registry
 * 
 * Map of available wood species with their definitions.
 * 
 * @example
 * const species = WOOD_SPECIES_MAP.oak
 */
export interface WoodSpeciesRegistry {
  oak: WoodSpeciesDefinition
  walnut: WoodSpeciesDefinition
  cherry: WoodSpeciesDefinition
  mahogany: WoodSpeciesDefinition
  [key: string]: WoodSpeciesDefinition
}

/**
 * Theme variants
 * 
 * Predefined theme configurations for common use cases.
 * 
 * @example
 * const theme = THEME_VARIANTS.classic
 */
export type ThemeVariant = 'classic' | 'modern' | 'rustic' | 'luxury' | 'natural'

/**
 * Theme variant configuration
 * 
 * Configuration for a specific theme variant.
 */
export interface ThemeVariantConfig {
  /** Variant name */
  name: ThemeVariant
  /** Default species */
  defaultSpecies: WoodSpecies
  /** Default finish */
  defaultFinish: WoodFinish
  /** Default grain intensity */
  defaultGrainIntensity: number
  /** Description */
  description: string
}
