/**
 * Legacy Wood Type Definitions
 * 
 * This file is maintained for backward compatibility.
 * New code should use the types from the main type modules.
 * 
 * @deprecated Use types from @/types instead
 * 
 * @module types/wood
 */

import type { CSSProperties } from 'react'
import type { WoodSpecies, WoodFinish, GrainIntensity } from './core'

/**
 * Available wood species (legacy type)
 * 
 * @deprecated Use WoodSpecies from ./core
 */
export type WoodSpeciesLegacy = 'oak' | 'walnut' | 'cherry' | 'mahogany'

/**
 * Wood species color palette (legacy)
 * 
 * @deprecated Use WoodColorPalette from ./theme
 */
export interface WoodSpeciesColors {
  /** Darkest tone for shadows and depth */
  dark: string
  /** Primary mid-tone for base texture */
  medium: string
  /** Lightest tone for highlights */
  light: string
  /** Golden accent tone for grain details */
  gold: string
}

/**
 * Wood texture finish variants (legacy)
 * 
 * @deprecated Use WoodFinish from ./core
 */
export type WoodVariant = 'natural' | 'varnished' | 'matte' | 'distressed'

/**
 * Configuration options for wood texture generation (legacy)
 * 
 * @deprecated Use WoodTextureOptions from ./hooks
 */
export interface WoodTextureOptionsLegacy {
  /** Wood species to use */
  species: WoodSpeciesLegacy
  /** Finish variant */
  variant?: WoodVariant
  /** Intensity of wood grain effect (0-1) */
  grainIntensity?: number
  /** Number of wood knots (0-10) */
  knotCount?: number
  /** Enable growth rings effect */
  withGrowthRings?: boolean
  /** Enable grain animation */
  withGrain?: boolean
  /** Animation speed for grain effect */
  animationSpeed?: number
}

/**
 * Result from useWoodTexture hook (legacy)
 * 
 * @deprecated Use UseWoodTextureReturn from ./hooks
 */
export interface WoodTextureResult {
  /** CSS custom properties for the texture */
  styles: CSSProperties
  /** SVG filter ID */
  filterId: string
  /** Wood species configuration */
  species: WoodSpeciesLegacy
  /** Current variant */
  variant: WoodVariant
}

/**
 * Result from useGrainEffect hook (legacy)
 * 
 * @deprecated Use UseGrainEffectReturn from ./hooks
 */
export interface GrainEffectResult {
  /** Grain animation state */
  isAnimating: boolean
  /** Current grain intensity (0-1) */
  intensity: number
  /** Animation speed */
  speed: number
  /** Start grain animation */
  start: () => void
  /** Stop grain animation */
  stop: () => void
  /** Set grain intensity */
  setIntensity: (value: number) => void
  /** Set animation speed */
  setSpeed: (value: number) => void
}

// Re-export modern types for convenience
export type { WoodSpecies, WoodFinish, GrainIntensity } from './core'
export type { WoodColorPalette, WoodSpeciesDefinition, WoodThemeContext } from './theme'
export type { UseWoodTextureReturn, UseGrainEffectReturn } from './hooks'
