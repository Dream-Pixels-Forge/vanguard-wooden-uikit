/**
 * WoodPanel Component Type Definitions
 *
 * TypeScript interfaces for the WoodPanel component props and configuration.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import { HTMLAttributes, CSSProperties, ReactNode } from 'react'
import type { WoodSpecies, WoodFinish, GrainIntensity, SizeVariant, TextAlignment, BorderRadius } from '@/types'

/**
 * Border style options for WoodPanel
 */
export type WoodPanelBorder = 'none' | 'subtle' | 'default' | 'strong' | 'gold'

/**
 * WoodPanel Props
 *
 * Props for the WoodPanel component - a foundational container with wood texture background.
 *
 * @example
 * ```tsx
 * <WoodPanel species="walnut" finish="gloss" padding="lg">
 *   <Content />
 * </WoodPanel>
 * ```
 */
export interface WoodPanelProps extends HTMLAttributes<HTMLDivElement> {
  // ==========================================================================
  // WOOD PROPERTIES
  // ==========================================================================

  /**
   * Wood species for the panel texture
   * @default 'oak'
   */
  species?: WoodSpecies

  /**
   * Wood finish type - affects surface reflectivity
   * @default 'natural'
   */
  finish?: WoodFinish

  /**
   * Grain pattern intensity
   * @default 'medium'
   */
  grainIntensity?: GrainIntensity

  // ==========================================================================
  // LAYOUT & SPACING
  // ==========================================================================

  /**
   * Internal padding size
   * @default 'md'
   */
  padding?: SizeVariant

  /**
   * Text alignment for content
   */
  textAlign?: TextAlignment

  /**
   * Border radius preset
   * @default 'md'
   */
  borderRadius?: BorderRadius

  /**
   * Border style variant
   * @default 'none'
   */
  border?: WoodPanelBorder

  // ==========================================================================
  // ANIMATION & INTERACTION
  // ==========================================================================

  /**
   * Enable wood grain animation
   * @default false
   */
  animated?: boolean

  /**
   * Enable hover elevation effect
   * @default false
   */
  hoverable?: boolean

  // ==========================================================================
  // STYLING
  // ==========================================================================

  /**
   * Additional CSS class names
   */
  className?: string

  /**
   * Inline styles (merged with generated wood styles)
   */
  style?: CSSProperties

  /**
   * CSS custom properties to apply
   */
  cssVars?: CSSProperties

  // ==========================================================================
  // CONTENT
  // ==========================================================================

  /**
   * Panel content
   */
  children?: ReactNode

  // ==========================================================================
  // ACCESSIBILITY
  // ==========================================================================

  /**
   * ARIA label for the panel
   */
  'aria-label'?: string

  /**
   * ARIA labelled by element ID
   */
  'aria-labelledby'?: string

  /**
   * ARIA described by element ID
   */
  'aria-describedby'?: string

  /**
   * Role attribute
   */
  role?: string

  // ==========================================================================
  // DATA ATTRIBUTES
  // ==========================================================================

  /**
   * Test ID for testing
   */
  'data-testid'?: string
}

/**
 * WoodPanel style configuration
 *
 * Internal type for computed styles
 */
export interface WoodPanelStyles {
  /** Base panel class */
  base: string
  /** Species modifier class */
  species: string
  /** Finish modifier class */
  finish: string
  /** Padding modifier class */
  padding: string
  /** Border modifier class */
  border: string
  /** State classes */
  states: string[]
  /** Custom CSS properties */
  cssVars: CSSProperties
}
