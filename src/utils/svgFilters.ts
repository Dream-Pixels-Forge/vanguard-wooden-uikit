/**
 * SVG Filter Generator for Procedural Wood Texture Generation
 *
 * This module provides functions to generate SVG filters programmatically
 * for creating realistic wood grain textures using feTurbulence, feColorMatrix,
 * feDiffuseLighting, and feSpecularLighting elements.
 *
 * @module utils/svgFilters
 */

import type { WoodSpecies } from '@/types/core'
import type { WoodEffects } from './woodEffects'

/**
 * SVG filter configuration interface
 *
 * Controls the parameters for SVG filter generation, including
 * turbulence settings, octaves, and color matrix values.
 *
 * @example
 * const config: WoodFilterConfig = {
 *   baseFrequency: { x: 0.02, y: 0.1 },
 *   numOctaves: 5,
 *   seed: 5,
 *   stitchTiles: 'stitch',
 *   type: 'fractalNoise'
 * }
 */
export interface WoodFilterConfig {
  /** Base frequency for turbulence (x: horizontal, y: vertical) */
  baseFrequency: { x: number; y: number }
  /** Number of noise octaves for detail (1-10) */
  numOctaves: number
  /** Random seed for reproducible patterns */
  seed: number
  /** Whether to stitch tiles for seamless patterns */
  stitchTiles: 'stitch' | 'noStitch'
  /** Type of noise generation */
  type: 'fractalNoise' | 'turbulence'
}

/**
 * Default filter configurations for each wood species
 *
 * Based on analysis of the original HTML implementation,
 * these presets provide authentic wood grain patterns.
 */
export const WOOD_FILTER_PRESETS: Record<WoodSpecies, WoodFilterConfig> = {
  oak: {
    baseFrequency: { x: 0.02, y: 0.1 },
    numOctaves: 5,
    seed: 5,
    stitchTiles: 'stitch',
    type: 'fractalNoise',
  },
  walnut: {
    baseFrequency: { x: 0.015, y: 0.08 },
    numOctaves: 6,
    seed: 12,
    stitchTiles: 'stitch',
    type: 'fractalNoise',
  },
  cherry: {
    baseFrequency: { x: 0.025, y: 0.12 },
    numOctaves: 4,
    seed: 8,
    stitchTiles: 'stitch',
    type: 'fractalNoise',
  },
  mahogany: {
    baseFrequency: { x: 0.018, y: 0.09 },
    numOctaves: 5,
    seed: 15,
    stitchTiles: 'stitch',
    type: 'fractalNoise',
  },
}

/**
 * Wood species color matrix configurations
 *
 * RGB transformation matrices for converting noise patterns
 * into authentic wood color tones.
 */
export const WOOD_COLOR_MATRICES: Record<
  WoodSpecies,
  {
    values: string
    lightingColor: string
  }
> = {
  oak: {
    values: '0.4 0 0 0 0.3 0.3 0 0 0 0.2 0.2 0 0 0 0.1 0 0 0 1 0',
    lightingColor: '#d4a373',
  },
  walnut: {
    values: '0.3 0 0 0 0.15 0.25 0 0 0 0.1 0.2 0 0 0 0.05 0 0 0 1 0',
    lightingColor: '#8b7355',
  },
  cherry: {
    values: '0.5 0 0 0 0.3 0.3 0 0 0 0.15 0.25 0 0 0 0.1 0 0 0 1 0',
    lightingColor: '#d4a574',
  },
  mahogany: {
    values: '0.35 0 0 0 0.2 0.2 0 0 0 0.08 0.15 0 0 0 0.03 0 0 0 1 0',
    lightingColor: '#a0522d',
  },
}

/**
 * Generate SVG filter ID from species and configuration
 *
 * Creates a unique, sanitized ID for SVG filter references.
 *
 * @param species - Wood species name
 * @param config - Optional filter configuration for uniqueness
 * @returns Sanitized filter ID string
 *
 * @example
 * const filterId = generateFilterId('oak', { seed: 5 })
 * // Returns: "wood-filter-oak-5"
 */
export function generateFilterId(species: WoodSpecies, config?: Partial<WoodFilterConfig>): string {
  const seed = config?.seed ?? WOOD_FILTER_PRESETS[species]?.seed ?? 1
  return `wood-filter-${species.toLowerCase()}-${seed}`
}

/**
 * Generate feTurbulence SVG element
 *
 * Creates the core noise generation element for wood grain patterns.
 * This is the foundation of procedural wood texture generation.
 *
 * @param config - Turbulence configuration parameters
 * @returns SVG feTurbulence element as string
 *
 * @example
 * const turbulence = generateTurbulence({
 *   baseFrequency: { x: 0.02, y: 0.1 },
 *   numOctaves: 5,
 *   seed: 5,
 *   stitchTiles: 'stitch',
 *   type: 'fractalNoise'
 * })
 */
export function generateTurbulence(config: WoodFilterConfig): string {
  const { baseFrequency, numOctaves, seed, stitchTiles, type } = config

  return `<feTurbulence
    type="${type}"
    baseFrequency="${baseFrequency.x} ${baseFrequency.y}"
    numOctaves="${numOctaves}"
    seed="${seed}"
    stitchTiles="${stitchTiles}"
  />`
}

/**
 * Generate feColorMatrix SVG element for wood tones
 *
 * Applies color transformation to noise patterns to create
 * authentic wood coloration.
 *
 * @param species - Wood species for color palette
 * @returns SVG feColorMatrix element as string
 *
 * @example
 * const colorMatrix = generateColorMatrix('oak')
 */
export function generateColorMatrix(species: WoodSpecies): string {
  const matrix = WOOD_COLOR_MATRICES[species]

  if (!matrix) {
    // Default to oak-like values for unknown species
    return `<feColorMatrix
      type="matrix"
      values="0.4 0 0 0 0.3 0.3 0 0 0 0.2 0.2 0 0 0 0.1 0 0 0 1 0"
    />`
  }

  return `<feColorMatrix
    type="matrix"
    values="${matrix.values}"
  />`
}

/**
 * Generate feDiffuseLighting SVG element
 *
 * Creates 3D lighting effect on wood surface for depth and realism.
 * Simulates light interacting with wood grain texture.
 *
 * @param lightingColor - Color of the light source (hex)
 * @param surfaceScale - Height scale for surface displacement (0-5)
 * @param diffuseConstant - Light intensity (0-2)
 * @param azimuth - Horizontal light angle in degrees (0-360)
 * @param elevation - Vertical light angle in degrees (0-90)
 * @returns SVG feDiffuseLighting element as string
 *
 * @example
 * const lighting = generateDiffuseLighting('#d4a373', 2, 1.5, 45, 60)
 */
export function generateDiffuseLighting(
  lightingColor: string,
  surfaceScale: number,
  diffuseConstant: number,
  azimuth: number = 45,
  elevation: number = 60,
): string {
  return `<feDiffuseLighting
    lighting-color="${lightingColor}"
    surfaceScale="${surfaceScale}"
    diffuseConstant="${diffuseConstant}"
  >
    <feDistantLight
      azimuth="${azimuth}"
      elevation="${elevation}"
    />
  </feDiffuseLighting>`
}

/**
 * Generate feSpecularLighting SVG element for varnish effect
 *
 * Creates specular highlights that simulate glossy finishes
 * like varnish, lacquer, or polish on wood surfaces.
 *
 * @param specularConstant - Specular intensity (0-2)
 * @param specularExponent - Shininess exponent (1-20, higher = sharper highlights)
 * @param surfaceScale - Height scale for surface displacement (0-5)
 * @param lightingColor - Color of specular highlight
 * @param azimuth - Horizontal light angle in degrees
 * @param elevation - Vertical light angle in degrees
 * @returns SVG feSpecularLighting element as string
 *
 * @example
 * const specular = generateSpecularLighting(0.8, 10, 2, '#ffffff', 45, 60)
 */
export function generateSpecularLighting(
  specularConstant: number,
  specularExponent: number,
  surfaceScale: number = 2,
  lightingColor: string = '#ffffff',
  azimuth: number = 45,
  elevation: number = 60,
): string {
  return `<feSpecularLighting
    specularConstant="${specularConstant}"
    specularExponent="${specularExponent}"
    surfaceScale="${surfaceScale}"
    lighting-color="${lightingColor}"
  >
    <feDistantLight
      azimuth="${azimuth}"
      elevation="${elevation}"
    />
  </feSpecularLighting>`
}

/**
 * Generate feBlend element for layering effects
 *
 * Combines multiple filter effects using blend modes.
 *
 * @param in1 - First input (default: SourceGraphic)
 * @param in2 - Second input
 * @param mode - Blend mode (multiply, screen, overlay, etc.)
 * @returns SVG feBlend element as string
 *
 * @example
 * const blend = generateBlend('SourceGraphic', 'result1', 'multiply')
 */
export function generateBlend(
  in1: string = 'SourceGraphic',
  in2: string,
  mode: string = 'multiply',
): string {
  return `<feBlend
    in="${in1}"
    in2="${in2}"
    mode="${mode}"
  />`
}

/**
 * Generate feComposite element for masking
 *
 * Composites two images using Porter-Duff operations.
 *
 * @param in1 - First input
 * @param in2 - Second input
 * @param operator - Composite operator (over, in, out, etc.)
 * @returns SVG feComposite element as string
 */
export function generateComposite(
  in1: string,
  in2: string,
  operator: string = 'over',
): string {
  return `<feComposite
    in="${in1}"
    in2="${in2}"
    operator="${operator}"
  />`
}

/**
 * Generate feGaussianBlur element
 *
 * Applies Gaussian blur for softening effects.
 *
 * @param stdDeviation - Blur amount (single value or "x y")
 * @returns SVG feGaussianBlur element as string
 */
export function generateGaussianBlur(stdDeviation: number | string = 1): string {
  const deviation = typeof stdDeviation === 'number' ? stdDeviation : stdDeviation
  return `<feGaussianBlur
    stdDeviation="${deviation}"
  />`
}

/**
 * Generate complete SVG filter pipeline for wood texture
 *
 * Creates a complete filter chain including turbulence, color matrix,
 * diffuse lighting, and optional specular lighting for varnish effects.
 *
 * @param species - Wood species for preset configuration
 * @param effects - Wood effects configuration
 * @param config - Optional filter configuration overrides
 * @returns Complete SVG filter element as string
 *
 * @example
 * const filter = generateWoodFilterPipeline('oak', {
 *   finish: 'varnished',
 *   grainIntensity: 0.8,
 *   lighting: { intensity: 0.8 }
 * })
 */
export function generateWoodFilterPipeline(
  species: WoodSpecies,
  effects: WoodEffects,
  config?: Partial<WoodFilterConfig>,
): string {
  // Merge preset with overrides
  const preset = WOOD_FILTER_PRESETS[species] || WOOD_FILTER_PRESETS.oak
  const filterConfig: WoodFilterConfig = { ...preset, ...config }
  const colorMatrix = WOOD_COLOR_MATRICES[species] || WOOD_COLOR_MATRICES.oak

  const filterId = generateFilterId(species, filterConfig)

  // Build filter pipeline based on effects
  let filterContent = ''

  // Base turbulence
  filterContent += `\n  ${generateTurbulence(filterConfig)}`

  // Color matrix
  filterContent += `\n  ${generateColorMatrix(species)}`

  // Diffuse lighting for depth
  const diffuseConstant = effects.lighting?.intensity ?? 1.5
  const surfaceScale = effects.finish === 'varnished' ? 3 : 2
  filterContent += `\n  ${generateDiffuseLighting(
    colorMatrix.lightingColor,
    surfaceScale,
    diffuseConstant,
  )}`

  // Specular lighting for varnish/gloss finishes
  if (effects.finish === 'varnished' || effects.finish === 'gloss') {
    const specularConstant = effects.finish === 'varnished' ? 0.8 : 0.5
    const specularExponent = effects.finish === 'varnished' ? 12 : 8
    filterContent += `\n  ${generateSpecularLighting(
      specularConstant,
      specularExponent,
      surfaceScale,
    )}`
  }

  // Grain intensity adjustment via feColorMatrix
  if (effects.grainIntensity !== undefined && effects.grainIntensity !== 0.5) {
    const intensity = Math.max(0, Math.min(1, effects.grainIntensity))
    const scale = 0.3 + intensity * 0.4 // Range: 0.3 to 0.7
    filterContent += `\n  <feColorMatrix
    type="matrix"
    values="${scale} 0 0 0 0 0 ${scale} 0 0 0 0 0 ${scale} 0 0 0 0 0 1 0"
  />`
  }

  return `<filter id="${filterId}" xmlns="http://www.w3.org/2000/svg">${filterContent}\n</filter>`
}

/**
 * Generate complete SVG filter element with rectangle
 *
 * Creates a complete SVG element that can be used inline or
 * exported as a standalone SVG file.
 *
 * @param species - Wood species for preset configuration
 * @param config - Optional filter configuration overrides
 * @param width - SVG canvas width
 * @param height - SVG canvas height
 * @returns Complete SVG element as string
 *
 * @example
 * const svg = generateCompleteSVG('oak', undefined, 400, 400)
 */
export function generateCompleteSVG(
  species: WoodSpecies,
  config?: Partial<WoodFilterConfig>,
  width: number = 400,
  height: number = 400,
): string {
  const preset = WOOD_FILTER_PRESETS[species] || WOOD_FILTER_PRESETS.oak
  const filterConfig: WoodFilterConfig = { ...preset, ...config }
  const filterId = generateFilterId(species, filterConfig)
  const colorMatrix = WOOD_COLOR_MATRICES[species] || WOOD_COLOR_MATRICES.oak

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <filter id="${filterId}">
      ${generateTurbulence(filterConfig)}
      ${generateColorMatrix(species)}
      ${generateDiffuseLighting(colorMatrix.lightingColor, 2, 1.5)}
    </filter>
  </defs>
  <rect width="100%" height="100%" filter="url(#${filterId})" />
</svg>`
}

/**
 * Generate complete SVG filter as data URL
 *
 * Creates a base64-encoded data URL for use in CSS background-image.
 *
 * @param species - Wood species for preset configuration
 * @param config - Optional filter configuration overrides
 * @param width - SVG canvas width
 * @param height - SVG canvas height
 * @returns Base64-encoded data URL string
 *
 * @example
 * const dataUrl = generateDataURL('walnut', undefined, 400, 400)
 * // Returns: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0i..."
 */
export function generateDataURL(
  species: WoodSpecies,
  config?: Partial<WoodFilterConfig>,
  width: number = 400,
  height: number = 400,
): string {
  const svg = generateCompleteSVG(species, config, width, height)
  const encoded = btoa(unescape(encodeURIComponent(svg)))
  return `data:image/svg+xml;base64,${encoded}`
}

/**
 * Generate URL-encoded SVG for CSS background
 *
 * Creates a URL-encoded SVG string optimized for CSS background-image.
 *
 * @param species - Wood species for preset configuration
 * @param config - Optional filter configuration overrides
 * @param width - SVG canvas width
 * @param height - SVG canvas height
 * @returns URL-encoded SVG string
 *
 * @example
 * const url = generateURL('cherry', undefined, 400, 400)
 * // Returns: "data:image/svg+xml,%3Csvg xmlns='..."
 */
export function generateURL(
  species: WoodSpecies,
  config?: Partial<WoodFilterConfig>,
  width: number = 400,
  height: number = 400,
): string {
  const svg = generateCompleteSVG(species, config, width, height)
  // URL encode for CSS
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22')
    .replace(/#/g, '%23')
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E')
    .replace(/\s+/g, ' ')
  return `data:image/svg+xml,${encoded}`
}

/**
 * Generate wood texture CSS background
 *
 * Creates complete CSS background declaration with wood texture.
 *
 * @param species - Wood species for preset configuration
 * @param effects - Wood effects configuration
 * @param config - Optional filter configuration overrides
 * @returns CSS background declaration string
 *
 * @example
 * const css = generateWoodCSS('mahogany', { finish: 'natural' })
 */
export function generateWoodCSS(
  species: WoodSpecies,
  effects: WoodEffects,
  config?: Partial<WoodFilterConfig>,
): string {
  const url = generateURL(species, config)
  const colorMatrix = WOOD_COLOR_MATRICES[species] || WOOD_COLOR_MATRICES.oak

  // Determine blend mode based on finish
  const blendMode = effects.finish === 'varnished' ? 'soft-light' : 'multiply'

  return `background-image: url("${url}"), linear-gradient(180deg, ${colorMatrix.lightingColor} 0%, ${species === 'oak' ? '#3d2817' : '#1a0f0a'} 100%);
background-blend-mode: ${blendMode}, normal;`
}

/**
 * Generate SVG filter with custom result names
 *
 * Creates filter with named result ports for complex filter chains.
 *
 * @param species - Wood species for preset configuration
 * @param effects - Wood effects configuration
 * @param config - Optional filter configuration overrides
 * @returns SVG filter with result names
 */
export function generateFilterWithResults(
  species: WoodSpecies,
  effects: WoodEffects,
  config?: Partial<WoodFilterConfig>,
): string {
  const preset = WOOD_FILTER_PRESETS[species] || WOOD_FILTER_PRESETS.oak
  const filterConfig: WoodFilterConfig = { ...preset, ...config }
  const filterId = generateFilterId(species, filterConfig)
  const colorMatrix = WOOD_COLOR_MATRICES[species] || WOOD_COLOR_MATRICES.oak

  return `<filter id="${filterId}" xmlns="http://www.w3.org/2000/svg">
  ${generateTurbulence(filterConfig).replace('/>', 'result="turbulence" />')}
  ${generateColorMatrix(species).replace('/>', 'in="turbulence" result="colored" />')}
  ${generateDiffuseLighting(colorMatrix.lightingColor, 2, 1.5).replace(
    '</feDiffuseLighting>',
    '</feDiffuseLighting>\n    <feComposite in="colored" result="lit" operator="in" in2="turbulence" />',
  )}
  ${effects.finish === 'varnished' || effects.finish === 'gloss' ? `\n  ${generateSpecularLighting(0.8, 12).replace('/>', 'result="specular" />')}` : ''}
  ${effects.grainIntensity !== undefined ? `\n  <feBlend in="lit" in2="turbulence" mode="multiply" result="final" />` : ''}
</filter>`
}

/**
 * Validate filter configuration
 *
 * Ensures filter parameters are within valid ranges.
 *
 * @param config - Filter configuration to validate
 * @returns Validation result with errors if any
 *
 * @example
 * const validation = validateFilterConfig({ baseFrequency: { x: 0.5, y: 0.5 }, numOctaves: 15 })
 * if (!validation.valid) console.error(validation.errors)
 */
export function validateFilterConfig(config: WoodFilterConfig): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  // Validate base frequency (should be between 0 and 1)
  if (config.baseFrequency.x < 0 || config.baseFrequency.x > 1) {
    errors.push('baseFrequency.x must be between 0 and 1')
  }
  if (config.baseFrequency.y < 0 || config.baseFrequency.y > 1) {
    errors.push('baseFrequency.y must be between 0 and 1')
  }

  // Validate numOctaves (should be between 1 and 10)
  if (config.numOctaves < 1 || config.numOctaves > 10) {
    errors.push('numOctaves must be between 1 and 10')
  }

  // Validate seed (should be positive)
  if (config.seed < 0) {
    errors.push('seed must be positive')
  }

  // Validate type
  if (!['fractalNoise', 'turbulence'].includes(config.type)) {
    errors.push('type must be "fractalNoise" or "turbulence"')
  }

  // Validate stitchTiles
  if (!['stitch', 'noStitch'].includes(config.stitchTiles)) {
    errors.push('stitchTiles must be "stitch" or "noStitch"')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Create filter configuration from preset name
 *
 * Utility function to get filter config by species name.
 *
 * @param species - Wood species name
 * @returns Filter configuration or undefined if not found
 *
 * @example
 * const config = getFilterConfig('walnut')
 */
export function getFilterConfig(species: WoodSpecies): WoodFilterConfig | undefined {
  return WOOD_FILTER_PRESETS[species.toLowerCase() as WoodSpecies]
}

/**
 * Interpolate between two filter configurations
 *
 * Creates hybrid filter settings by blending two configurations.
 *
 * @param config1 - First configuration
 * @param config2 - Second configuration
 * @param factor - Interpolation factor (0-1, where 0 = config1, 1 = config2)
 * @returns Interpolated filter configuration
 *
 * @example
 * const hybrid = interpolateFilters(WOOD_FILTER_PRESETS.oak, WOOD_FILTER_PRESETS.walnut, 0.5)
 */
export function interpolateFilters(
  config1: WoodFilterConfig,
  config2: WoodFilterConfig,
  factor: number,
): WoodFilterConfig {
  const clampedFactor = Math.max(0, Math.min(1, factor))

  return {
    baseFrequency: {
      x: config1.baseFrequency.x + (config2.baseFrequency.x - config1.baseFrequency.x) * clampedFactor,
      y: config1.baseFrequency.y + (config2.baseFrequency.y - config1.baseFrequency.y) * clampedFactor,
    },
    numOctaves: Math.round(
      config1.numOctaves + (config2.numOctaves - config1.numOctaves) * clampedFactor,
    ),
    seed: Math.round(config1.seed + (config2.seed - config1.seed) * clampedFactor),
    stitchTiles: clampedFactor < 0.5 ? config1.stitchTiles : config2.stitchTiles,
    type: clampedFactor < 0.5 ? config1.type : config2.type,
  }
}
