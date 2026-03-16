/**
 * Core Type Definitions for Vanguard Wooden UI Kit
 * 
 * This module defines the fundamental types used throughout the component library,
 * including wood species, finishes, grain intensities, and other core enumerations.
 * 
 * @module types/core
 */

/**
 * Wood species enumeration
 * 
 * Represents different types of wood that can be applied to components.
 * Supports predefined species or custom species via string literal.
 * 
 * @example
 * const species: WoodSpecies = 'oak'
 * const customSpecies: WoodSpecies = 'teak'
 */
export type WoodSpecies = 'oak' | 'walnut' | 'cherry' | 'mahogany' | string

/**
 * Wood finish types
 * 
 * Defines the surface finish applied to wood components,
 * affecting reflectivity and visual appearance.
 * 
 * - `matte`: Non-reflective, flat finish
 * - `satin`: Semi-gloss with subtle sheen
 * - `gloss`: High-shine, reflective finish
 * - `natural`: Unfinished, raw wood appearance
 * 
 * @example
 * const finish: WoodFinish = 'satin'
 */
export type WoodFinish = 'matte' | 'satin' | 'gloss' | 'natural'

/**
 * Grain intensity levels
 * 
 * Controls the prominence of wood grain patterns in the texture.
 * Can be specified as predefined levels or a numeric value (0-1).
 * 
 * @example
 * const intensity: GrainIntensity = 'medium'
 * const customIntensity: GrainIntensity = 0.75
 */
export type GrainIntensity = number | 'low' | 'medium' | 'high'

/**
 * Elevation levels
 * 
 * Defines the shadow depth and perceived height of components.
 * Used for creating visual hierarchy through elevation.
 * 
 * @example
 * const elevation: ElevationLevel = 'medium'
 */
export type ElevationLevel = 'none' | 'low' | 'medium' | 'high'

/**
 * Size variants
 *
 * Standardized size options for components.
 * Provides consistent sizing across the component library.
 *
 * @example
 * const size: SizeVariant = 'lg'
 */
export type SizeVariant = 'sm' | 'md' | 'lg' | 'xl'

/**
 * Toggle size variants
 *
 * Size options specifically for toggle components.
 */
export type ToggleSize = 'sm' | 'md' | 'lg' | 'xl'

/**
 * Perforation patterns
 *
 * Pattern styles for perforated components.
 */
export type PerforationPattern = 'dots' | 'lines' | 'grid' | 'diamond'

/**
 * Text effects
 *
 * Visual text effect styles for embossed/engraved appearance.
 */
export type TextEffect = 'flat' | 'embossed' | 'engraved' | 'carved'

/**
 * Button variants
 * 
 * Visual style variants for button components.
 * Each variant serves different use cases and hierarchy levels.
 * 
 * - `primary`: Main call-to-action buttons
 * - `secondary`: Secondary actions
 * - `ghost`: Minimal, text-only appearance
 * - `outline`: Bordered button with transparent fill
 * 
 * @example
 * const variant: ButtonVariant = 'primary'
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

/**
 * Text alignment options
 * 
 * Horizontal text alignment for content within components.
 * 
 * @example
 * const align: TextAlignment = 'center'
 */
export type TextAlignment = 'left' | 'center' | 'right'

/**
 * Border radius presets
 * 
 * Predefined border radius values for consistent styling.
 * 
 * @example
 * const radius: BorderRadius = 'rounded-lg'
 */
export type BorderRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | string

/**
 * Animation states
 * 
 * Defines the animation state for interactive components.
 * 
 * @example
 * const state: AnimationState = 'hover'
 */
export type AnimationState = 'idle' | 'hover' | 'active' | 'focus' | 'disabled'

/**
 * Orientation
 * 
 * Layout orientation for components like navigation.
 * 
 * @example
 * const orientation: Orientation = 'horizontal'
 */
export type Orientation = 'horizontal' | 'vertical'

/**
 * Loading states
 * 
 * Represents the loading state of async components.
 * 
 * @example
 * const loading: LoadingState = 'loading'
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'
