/**
 * WoodSpeciesShowcase Component Type Definitions
 *
 * TypeScript type definitions for the WoodSpeciesShowcase component
 * and its associated sub-components.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import { HTMLAttributes, ReactNode } from 'react'
import { WoodSpecies, WoodFinish, GrainIntensity } from '@/types/core'

/**
 * Layout modes for WoodSpeciesShowcase
 *
 * - `grid`: Responsive grid layout (default)
 * - `list`: Vertical list layout
 * - `carousel`: Horizontal carousel (future)
 */
export type WoodSpeciesShowcaseLayout = 'grid' | 'list' | 'carousel'

/**
 * Props for the WoodSpeciesShowcase component
 *
 * The WoodSpeciesShowcase component displays all available wood species
 * with visual samples, color swatches, and detailed information.
 * It supports interactive selection, comparison mode, and various layouts.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <WoodSpeciesShowcase />
 *
 * // Controlled mode with grid layout
 * <WoodSpeciesShowcase
 *   layout="grid"
 *   selectedSpecies={selectedSpecies}
 *   onSpeciesChange={handleSpeciesChange}
 *   showDescriptions
 *   showColorSwatches
 * />
 *
 * // Comparison mode with technical details
 * <WoodSpeciesShowcase
 *   comparisonMode
 *   showTechnical
 *   showDescriptions
 *   showColorSwatches
 * />
 *
 * // List layout without colors
 * <WoodSpeciesShowcase
 *   layout="list"
 *   showColorSwatches={false}
 * />
 *
 * // With custom title and description
 * <WoodSpeciesShowcase
 *   title="Choose Your Wood"
 *   description="Select from our premium wood species"
 * />
 *
 * // Filtered species
 * <WoodSpeciesShowcase
 *   filter={['oak', 'walnut']}
 * />
 *
 * // Non-interactive display mode
 * <WoodSpeciesShowcase
 *   interactive={false}
 *   selectedSpecies="oak"
 * />
 * ```
 */
export interface WoodSpeciesShowcaseProps extends HTMLAttributes<HTMLDivElement> {
  // ========================================================================
  // WOOD PROPERTIES
  // ========================================================================

  /**
   * Wood species for the showcase panel background
   * @default 'oak'
   */
  species?: WoodSpecies

  /**
   * Wood finish type for the showcase panel
   * @default 'natural'
   */
  finish?: WoodFinish

  /**
   * Grain intensity for the showcase panel
   * @default 'medium'
   */
  grainIntensity?: GrainIntensity

  // ========================================================================
  // DISPLAY PROPERTIES
  // ========================================================================

  /**
   * Layout mode for displaying species
   * @default 'grid'
   */
  layout?: WoodSpeciesShowcaseLayout

  /**
   * Show species descriptions
   * @default true
   */
  showDescriptions?: boolean

  /**
   * Show color swatches for each species
   * @default true
   */
  showColorSwatches?: boolean

  /**
   * Show technical details (grain pattern, specs, recommended uses)
   * @default false
   */
  showTechnical?: boolean

  /**
   * Enable interactive selection
   * @default true
   */
  interactive?: boolean

  /**
   * Enable comparison mode (side-by-side display)
   * @default false
   */
  comparisonMode?: boolean

  /**
   * Show variant selector
   * @default true
   */
  withVariants?: boolean

  // ========================================================================
  // SELECTION (CONTROLLED MODE)
  // ========================================================================

  /**
   * Selected species ID (controlled mode)
   * When provided, the component operates in controlled mode
   * and requires onSpeciesChange to update selection
   */
  selectedSpecies?: WoodSpecies

  // ========================================================================
  // SELECTION (UNCONTROLLED MODE)
  // ========================================================================

  /**
   * Default selected species ID (uncontrolled mode)
   * @default 'oak'
   */
  defaultSpecies?: WoodSpecies

  // ========================================================================
  // CALLBACKS
  // ========================================================================

  /**
   * Callback when species selection changes
   * @param species - The selected species ID
   */
  onSpeciesChange?: (species: WoodSpecies) => void

  // ========================================================================
  // FILTERING
  // ========================================================================

  /**
   * Filter which species to display
   * If not provided, all species are shown
   * @example
   * filter={['oak', 'walnut']}
   */
  filter?: WoodSpecies[]

  // ========================================================================
  // CUSTOMIZATION
  // ========================================================================

  /**
   * Custom title displayed above the species grid
   */
  title?: ReactNode

  /**
   * Custom description/subtitle displayed below the title
   */
  description?: ReactNode

  // ========================================================================
  // STYLING
  // ========================================================================

  /**
   * Additional CSS class names
   */
  className?: string

  /**
   * Inline styles
   */
  style?: HTMLAttributes<HTMLDivElement>['style']

  // ========================================================================
  // CHILDREN
  // ========================================================================

  /**
   * Custom children content
   * If provided, overrides the default species grid rendering
   */
  children?: ReactNode
}

/**
 * Props for the internal SpeciesCard sub-component
 *
 * @internal
 */
export interface SpeciesCardProps {
  /** Species ID */
  species: string
  /** Selected state */
  selected: boolean
  /** Click handler */
  onClick: (species: string) => void
  /** Show description */
  showDescription: boolean
  /** Show color swatches */
  showColors: boolean
  /** Show technical details */
  showTechnical: boolean
  /** Interactive mode */
  interactive: boolean
}
