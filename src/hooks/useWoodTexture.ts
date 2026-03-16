/**
 * useWoodTexture Hook
 *
 * Generates procedural wood textures using SVG filters based on wood species,
 * finish, and grain intensity parameters. Returns texture URL and loading state.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import { useState, useEffect, useMemo, useCallback } from 'react'
import type { WoodSpecies, WoodFinish, GrainIntensity } from '@/types'
import { getWoodSpeciesOrDefault } from '@/theme'

/**
 * Hook options for wood texture generation
 */
export interface UseWoodTextureOptions {
  /** Wood species to use */
  species: WoodSpecies
  /** Wood finish type */
  finish?: WoodFinish
  /** Grain intensity level */
  grainIntensity?: GrainIntensity
  /** Enable growth rings effect */
  withGrowthRings?: boolean
  /** Enable knot generation */
  withKnots?: boolean
  /** Animation speed (0 = no animation) */
  animationSpeed?: number
}

/**
 * Hook return type
 */
export interface UseWoodTextureReturn {
  /** Generated texture data URL or null */
  textureUrl: string | null
  /** Loading state */
  loading: boolean
  /** Error if texture generation failed */
  error: Error | null
  /** SVG filter ID for reference */
  filterId: string
  /** Regenerate texture */
  regenerate: () => void
}

/**
 * Normalize grain intensity to 0-1 range
 */
function normalizeGrainIntensity(intensity: GrainIntensity | undefined): number {
  if (typeof intensity === 'number') {
    return Math.max(0, Math.min(1, intensity))
  }
  
  switch (intensity) {
    case 'low':
      return 0.3
    case 'high':
      return 0.9
    case 'medium':
    default:
      return 0.6
  }
}

/**
 * Get finish multiplier for visual effects
 */
function getFinishMultiplier(finish: WoodFinish | undefined): number {
  switch (finish) {
    case 'gloss':
      return 1.3
    case 'satin':
      return 1.1
    case 'matte':
      return 0.8
    case 'natural':
    default:
      return 1.0
  }
}

/**
 * Get finish opacity for overlay effects
 */
function getFinishOpacity(finish: WoodFinish | undefined): number {
  switch (finish) {
    case 'gloss':
      return 0.3
    case 'satin':
      return 0.2
    case 'matte':
      return 0.1
    case 'natural':
    default:
      return 0.05
  }
}

/**
 * Generate SVG filter string for wood texture
 */
function generateWoodSVGFilter(
  species: WoodSpecies,
  finish: WoodFinish | undefined,
  grainIntensity: number,
  withGrowthRings: boolean,
  withKnots: boolean,
  seed: number
): string {
  const config = getWoodSpeciesOrDefault(species)
  const filters = config.filters
  const finishMult = getFinishMultiplier(finish)
  
  // Calculate effective filter parameters
  const baseFrequency = filters.baseFrequency * (1 + (1 - grainIntensity) * 0.5)
  const numOctaves = Math.round(filters.numOctaves * (0.5 + grainIntensity * 0.7))
  const grainScale = filters.grainScale * finishMult
  const knotSize = filters.knotSize * grainIntensity
  
  return `<svg xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Base wood grain noise -->
      <feTurbulence
        id="wood-grain-base-${seed}"
        type="fractalNoise"
        baseFrequency="${baseFrequency} ${baseFrequency * 0.5}"
        numOctaves="${numOctaves}"
        seed="${seed}"
        stitchTiles="stitch"
      />
      
      <!-- Grain displacement map -->
      <feDisplacementMap
        id="wood-grain-displace-${seed}"
        in="SourceGraphic"
        in2="wood-grain-base-${seed}"
        scale="${grainScale * 10 * grainIntensity}"
        xChannelSelector="R"
        yChannelSelector="G"
      />
      
      <!-- Growth rings (optional) -->
      ${withGrowthRings ? `
      <feTurbulence
        id="wood-rings-${seed}"
        type="fractalNoise"
        baseFrequency="${1 / filters.growthRingSpacing} 0.001"
        numOctaves="2"
        seed="${seed + 1}"
        stitchTiles="stitch"
      />
      <feColorMatrix
        id="wood-rings-matrix-${seed}"
        in="wood-rings-${seed}"
        type="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${filters.growthRingWidth / 10} 0"
      />
      ` : ''}
      
      <!-- Knots (optional) -->
      ${withKnots ? `
      <feTurbulence
        id="wood-knots-${seed}"
        type="fractalNoise"
        baseFrequency="${filters.knotFrequency}"
        numOctaves="3"
        seed="${seed + 2}"
        stitchTiles="stitch"
      />
      <feColorMatrix
        id="wood-knots-matrix-${seed}"
        in="wood-knots-${seed}"
        type="threshold"
        values="${1 - grainIntensity * 0.5}"
      />
      <feGaussianBlur
        id="wood-knots-blur-${seed}"
        in="wood-knots-matrix-${seed}"
        stdDeviation="${knotSize * grainIntensity / 4}"
      />
      ` : ''}
      
      <!-- Finish gloss overlay -->
      <feSpecularLighting
        id="wood-gloss-${seed}"
        in="wood-grain-displace-${seed}"
        surfaceScale="${finishMult * 2}"
        specularConstant="${getFinishOpacity(finish)}"
        specularExponent="20"
        lighting-color="${config.colors.gold}"
      >
        <feDistantLight azimuth="45" elevation="60" />
      </feSpecularLighting>
      
      <!-- Composite all layers -->
      <feComposite
        id="wood-gloss-composite-${seed}"
        in="wood-gloss-${seed}"
        operator="in"
        in2="wood-grain-displace-${seed}"
      />
      
      <!-- Final color matrix for wood tones -->
      <feColorMatrix
        id="wood-color-${seed}"
        type="matrix"
        values="
          1 0 0 0 0
          0 1 0 0 0
          0 0 1 0 0
          0 0 0 1 0
        "
      />
    </defs>
  </svg>`
}

/**
 * Convert SVG string to data URL
 */
function svgToDataUrl(svgString: string): string {
  const encoded = encodeURIComponent(svgString)
  return `data:image/svg+xml,${encoded}`
}

/**
 * useWoodTexture Hook
 *
 * Generates procedural wood textures using SVG filters.
 *
 * @param options - Texture generation options
 * @returns Texture URL, loading state, error, filter ID, and regenerate function
 *
 * @example
 * ```tsx
 * const { textureUrl, loading, filterId } = useWoodTexture({
 *   species: 'walnut',
 *   finish: 'varnished',
 *   grainIntensity: 'medium'
 * })
 * ```
 */
export function useWoodTexture(options: UseWoodTextureOptions): UseWoodTextureReturn {
  const {
    species,
    finish = 'natural',
    grainIntensity = 'medium',
    withGrowthRings = false,
    withKnots = false,
    animationSpeed = 0,
  } = options

  // Normalize grain intensity
  const normalizedIntensity = useMemo(
    () => normalizeGrainIntensity(grainIntensity),
    [grainIntensity]
  )

  // Generate unique seed based on parameters
  const seed = useMemo(() => {
    const base = getWoodSpeciesOrDefault(species).filters.seed
    const finishFactor = finish === 'gloss' ? 1000 : finish === 'matte' ? 2000 : 0
    const intensityFactor = Math.round(normalizedIntensity * 100)
    return base + finishFactor + intensityFactor
  }, [species, finish, normalizedIntensity])

  // State
  const [textureUrl, setTextureUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  // Generate filter ID
  const filterId = useMemo(
    () => `wood-filter-${species}-${finish}-${seed}`,
    [species, finish, seed]
  )

  // Generate texture
  const generateTexture = useCallback(() => {
    setLoading(true)
    setError(null)

    try {
      // Generate SVG filter string
      const svgFilter = generateWoodSVGFilter(
        species,
        finish,
        normalizedIntensity,
        withGrowthRings,
        withKnots,
        seed
      )

      // Convert to data URL
      const url = svgToDataUrl(svgFilter)
      setTextureUrl(url)
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to generate wood texture'))
      setLoading(false)
    }
  }, [species, finish, normalizedIntensity, withGrowthRings, withKnots, seed])

  // Generate texture on mount and when dependencies change
  useEffect(() => {
    generateTexture()
  }, [generateTexture])

  // Handle animation (if enabled)
  useEffect(() => {
    if (animationSpeed <= 0 || !textureUrl) return

    const interval = setInterval(() => {
      // For animation, we would regenerate with slightly different seed
      // This is a simplified version - full animation would use CSS transforms
    }, 1000 / animationSpeed)

    return () => clearInterval(interval)
  }, [animationSpeed, textureUrl])

  return {
    textureUrl,
    loading,
    error,
    filterId,
    regenerate: generateTexture,
  }
}

/**
 * Hook for getting wood texture CSS custom properties
 *
 * @param species - Wood species
 * @param finish - Wood finish
 * @param grainIntensity - Grain intensity
 * @returns CSS custom properties object
 *
 * @example
 * ```tsx
 * const cssVars = useWoodTextureCSS('oak', 'natural', 'medium')
 * <div style={cssVars}>Content</div>
 * ```
 */
export function useWoodTextureCSS(
  species: WoodSpecies,
  finish?: WoodFinish,
  grainIntensity?: GrainIntensity
): React.CSSProperties {
  const config = useMemo(() => getWoodSpeciesOrDefault(species), [species])
  const intensity = useMemo(() => normalizeGrainIntensity(grainIntensity), [grainIntensity])

  return useMemo(() => {
    const finishMult = getFinishMultiplier(finish)

    return {
      '--wood-species': species,
      '--wood-finish': finish || 'natural',
      '--wood-grain-intensity': intensity.toString(),
      '--wood-grain-scale': (config.filters.grainScale * finishMult).toString(),
      '--wood-grain-rotation': `${config.filters.grainRotation}deg`,
      '--texture-base-frequency': config.filters.baseFrequency.toString(),
      '--texture-num-octaves': config.filters.numOctaves.toString(),
      '--texture-seed': config.filters.seed.toString(),
      '--wood-color-dark': config.colors.dark,
      '--wood-color-medium': config.colors.medium,
      '--wood-color-light': config.colors.light,
      '--wood-color-gold': config.colors.gold,
    } as React.CSSProperties
  }, [species, finish, intensity, config])
}
