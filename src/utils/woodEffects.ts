/**
 * Wood Effects System for Procedural Texture Generation
 *
 * This module provides functions to generate CSS-based wood effects
 * including grain overlays, growth rings, knots, varnish finishes,
 * and aged/weathered effects.
 *
 * @module utils/woodEffects
 */

import type { WoodSpecies } from '@/types/core'

/**
 * Wood effects configuration interface
 *
 * Comprehensive configuration for all wood texture effects.
 *
 * @example
 * const effects: WoodEffects = {
 *   finish: 'varnished',
 *   grainIntensity: 0.8,
 *   knotCount: 3,
 *   withGrowthRings: true,
 *   lighting: { intensity: 0.8 }
 * }
 */
export interface WoodEffects {
  /** Finish type: natural, varnished, matte, gloss, distressed */
  finish?: 'natural' | 'varnished' | 'matte' | 'gloss' | 'distressed'
  /** Grain pattern intensity (0-1) */
  grainIntensity?: number
  /** Number of wood knots (0-10) */
  knotCount?: number
  /** Enable growth rings effect */
  withGrowthRings?: boolean
  /** Enable aged/weathered effect */
  withAged?: boolean
  /** Enable grain animation */
  withGrain?: boolean
  /** Animation speed for grain effect */
  animationSpeed?: number
  /** Lighting configuration */
  lighting?: {
    intensity?: number
    direction?: { x: number; y: number }
  }
  /** Custom knot positions */
  knotPositions?: Array<{ x: number; y: number; size: number }>
  /** Wear pattern for aged effect */
  wearPattern?: string
}

/**
 * Default wood effects configuration
 *
 * Balanced preset suitable for most use cases.
 */
export const DEFAULT_WOOD_EFFECTS: WoodEffects = {
  finish: 'natural',
  grainIntensity: 0.5,
  knotCount: 0,
  withGrowthRings: false,
  withAged: false,
  withGrain: false,
  animationSpeed: 1,
  lighting: {
    intensity: 1,
    direction: { x: 45, y: 60 },
  },
}

/**
 * Generate grain overlay CSS
 *
 * Creates repeating linear gradient patterns that simulate
 * wood grain texture overlay for extra realism.
 *
 * @param direction - Grain angle in degrees (0 = horizontal, 90 = vertical)
 * @param spacing - Distance between grain lines in pixels
 * @param opacity - Grain visibility (0-1)
 * @returns CSS string for grain overlay
 *
 * @example
 * const grainCSS = generateGrainOverlay(90, 50, 0.3)
 */
export function generateGrainOverlay(
  direction: number = 90,
  spacing: number = 50,
  opacity: number = 0.3,
): string {
  const clampedOpacity = Math.max(0, Math.min(1, opacity))
  const normalizedSpacing = Math.max(10, spacing)

  return `
.repeating-linear-gradient(
  ${direction}deg,
  transparent,
  transparent ${normalizedSpacing * 0.5}px,
  rgba(0, 0, 0, ${clampedOpacity * 0.03}) ${normalizedSpacing * 0.5}px,
  rgba(0, 0, 0, ${clampedOpacity * 0.03}) ${normalizedSpacing * 0.52}px,
  transparent ${normalizedSpacing * 0.52}px,
  transparent ${normalizedSpacing}px,
  rgba(255, 255, 255, ${clampedOpacity * 0.02}) ${normalizedSpacing}px,
  rgba(255, 255, 255, ${clampedOpacity * 0.02}) ${normalizedSpacing * 1.02}px
)
`.trim()
}

/**
 * Generate growth rings CSS
 *
 * Creates concentric ring patterns using radial gradients
 * to simulate tree growth rings.
 *
 * @param centerX - Center X position as percentage or pixel value
 * @param centerY - Center Y position as percentage or pixel value
 * @param ringSpacing - Distance between rings in pixels
 * @param ringCount - Number of rings to generate
 * @param opacity - Ring visibility (0-1)
 * @returns CSS string for growth rings
 *
 * @example
 * const ringsCSS = generateGrowthRings('30%', '70%', 20, 5, 0.6)
 */
export function generateGrowthRings(
  centerX: string = '30%',
  centerY: string = '70%',
  ringSpacing: number = 20,
  ringCount: number = 5,
  opacity: number = 0.6,
): string {
  const clampedOpacity = Math.max(0, Math.min(1, opacity))
  const rings: string[] = []

  for (let i = 0; i < ringCount; i++) {
    const start = ringSpacing * i * 2
    const mid = start + ringSpacing * 0.8
    const end = start + ringSpacing * 2

    rings.push(
      `transparent ${start}px,
      rgba(0, 0, 0, ${clampedOpacity * 0.05}) ${start}px,
      rgba(0, 0, 0, ${clampedOpacity * 0.05}) ${start + 2}px,
      transparent ${start + 2}px,
      transparent ${mid}px,
      rgba(0, 0, 0, ${clampedOpacity * 0.03}) ${mid}px,
      rgba(0, 0, 0, ${clampedOpacity * 0.03}) ${mid + 2}px,
      transparent ${mid + 2}px,
      transparent ${end}px`,
    )
  }

  return `
repeating-radial-gradient(
  circle at ${centerX} ${centerY},
  ${rings.join(',\n    ')}
)
`.trim()
}

/**
 * Generate knot effect CSS
 *
 * Creates elliptical knot patterns with concentric rings
 * to simulate natural wood imperfections.
 *
 * @param width - Knot width in pixels
 * @param height - Knot height in pixels
 * @param position - Position { x, y } in pixels or percentage
 * @param rotation - Rotation angle in degrees
 * @param opacity - Knot visibility (0-1)
 * @param darkColor - Dark color for knot center
 * @param mediumColor - Medium color for knot ring
 * @returns CSS string for wood knot
 *
 * @example
 * const knotCSS = generateKnot(80, 60, { x: 100, y: 150 }, -15, 0.8)
 */
export function generateKnot(
  width: number = 80,
  height: number = 60,
  position: { x: number | string; y: number | string } = { x: 0, y: 0 },
  rotation: number = -15,
  opacity: number = 0.8,
  darkColor: string = 'rgba(0, 0, 0, 0.3)',
  mediumColor: string = 'rgba(0, 0, 0, 0.15)',
): string {
  const clampedOpacity = Math.max(0, Math.min(1, opacity))
  const x = typeof position.x === 'number' ? `${position.x}px` : position.x
  const y = typeof position.y === 'number' ? `${position.y}px` : position.y

  return `
position: absolute;
left: ${x};
top: ${y};
width: ${width}px;
height: ${height}px;
background: radial-gradient(
  ellipse at center,
  ${darkColor} 0%,
  ${mediumColor} 40%,
  transparent 70%
);
border-radius: 50%;
filter: blur(1px);
opacity: ${clampedOpacity};
transform: rotate(${rotation}deg);
pointer-events: none;
`.trim()
}

/**
 * Generate knot as inline style object
 *
 * Creates a React-compatible style object for knot positioning.
 *
 * @param width - Knot width in pixels
 * @param height - Knot height in pixels
 * @param position - Position { x, y } in pixels or percentage
 * @param rotation - Rotation angle in degrees
 * @param opacity - Knot visibility (0-1)
 * @returns React CSSProperties object
 *
 * @example
 * const knotStyle = generateKnotStyle(80, 60, { x: '20%', y: '30%' })
 */
export function generateKnotStyle(
  width: number = 80,
  height: number = 60,
  position: { x: number | string; y: number | string } = { x: 0, y: 0 },
  rotation: number = -15,
  opacity: number = 0.8,
): React.CSSProperties {
  const clampedOpacity = Math.max(0, Math.min(1, opacity))
  const x = typeof position.x === 'number' ? `${position.x}px` : position.x
  const y = typeof position.y === 'number' ? `${position.y}px` : position.y

  return {
    position: 'absolute',
    left: x,
    top: y,
    width: `${width}px`,
    height: `${height}px`,
    background: `radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 40%, transparent 70%)`,
    borderRadius: '50%',
    filter: 'blur(1px)',
    opacity: clampedOpacity,
    transform: `rotate(${rotation}deg)`,
    pointerEvents: 'none',
  }
}

/**
 * Generate varnish finish CSS
 *
 * Creates specular highlights and gloss effects to simulate
 * different levels of varnish finish on wood surfaces.
 *
 * @param finish - Finish type: 'matte', 'satin', or 'gloss'
 * @param intensity - Varnish intensity (0-1)
 * @param angle - Light reflection angle in degrees
 * @returns CSS string for varnish finish
 *
 * @example
 * const varnishCSS = generateVarnishFinish('satin', 0.7, 135)
 */
export function generateVarnishFinish(
  finish: 'matte' | 'satin' | 'gloss' = 'satin',
  intensity: number = 0.5,
  angle: number = 135,
): string {
  const clampedIntensity = Math.max(0, Math.min(1, intensity))

  // Configure finish properties
  const finishConfig = {
    matte: {
      glossOpacity: 0.05,
      highlightOpacity: 0.08,
      shadowOpacity: 0.15,
      blurAmount: '20px',
    },
    satin: {
      glossOpacity: 0.1,
      highlightOpacity: 0.15,
      shadowOpacity: 0.2,
      blurAmount: '15px',
    },
    gloss: {
      glossOpacity: 0.2,
      highlightOpacity: 0.25,
      shadowOpacity: 0.3,
      blurAmount: '10px',
    },
  }

  const config = finishConfig[finish]

  return `
position: relative;
&::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    ${angle}deg,
    rgba(255, 255, 255, ${config.glossOpacity * clampedIntensity}) 0%,
    transparent 50%,
    rgba(0, 0, 0, ${config.shadowOpacity * clampedIntensity}) 100%
  );
  pointer-events: none;
  mix-blend-mode: overlay;
  filter: blur(${config.blurAmount});
}
&::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 30%;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, ${config.highlightOpacity * clampedIntensity}) 0%,
    transparent 100%
  );
  pointer-events: none;
  mix-blend-mode: screen;
}
`.trim()
}

/**
 * Generate varnish finish as inline style
 *
 * Creates a React-compatible pseudo-element simulation using
 * absolute positioned divs.
 *
 * @param finish - Finish type: 'matte', 'satin', or 'gloss'
 * @param intensity - Varnish intensity (0-1)
 * @param angle - Light reflection angle in degrees
 * @returns Object with overlay styles
 *
 * @example
 * const varnishStyles = generateVarnishStyles('gloss', 0.8)
 */
export function generateVarnishStyles(
  finish: 'matte' | 'satin' | 'gloss' = 'satin',
  intensity: number = 0.5,
  angle: number = 135,
): {
  overlay: React.CSSProperties
  highlight: React.CSSProperties
} {
  const clampedIntensity = Math.max(0, Math.min(1, intensity))

  const finishConfig = {
    matte: {
      glossOpacity: 0.05,
      highlightOpacity: 0.08,
      shadowOpacity: 0.15,
    },
    satin: {
      glossOpacity: 0.1,
      highlightOpacity: 0.15,
      shadowOpacity: 0.2,
    },
    gloss: {
      glossOpacity: 0.2,
      highlightOpacity: 0.25,
      shadowOpacity: 0.3,
    },
  }

  const config = finishConfig[finish]
  const angleRad = (angle * Math.PI) / 180

  return {
    overlay: {
      position: 'absolute',
      inset: 0,
      background: `linear-gradient(${angle}deg, rgba(255,255,255,${config.glossOpacity * clampedIntensity}) 0%, transparent 50%, rgba(0,0,0,${config.shadowOpacity * clampedIntensity}) 100%)`,
      pointerEvents: 'none',
      mixBlendMode: 'overlay',
      filter: 'blur(20px)',
    },
    highlight: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '30%',
      background: `linear-gradient(180deg, rgba(255,255,255,${config.highlightOpacity * clampedIntensity}) 0%, transparent 100%)`,
      pointerEvents: 'none',
      mixBlendMode: 'screen',
    },
  }
}

/**
 * Generate aged/weathered effect CSS
 *
 * Creates weathered appearance with wear patterns, discoloration,
 * and surface texture variations.
 *
 * @param intensity - Aging intensity (0-1)
 * @param wearPattern - Wear pattern type: 'edges', 'center', 'random', 'stripes'
 * @param color - Weathering color tone
 * @returns CSS string for aged effect
 *
 * @example
 * const agedCSS = generateAgedEffect(0.7, 'edges', 'rgba(139, 111, 87, 0.3)')
 */
export function generateAgedEffect(
  intensity: number = 0.5,
  wearPattern: 'edges' | 'center' | 'random' | 'stripes' = 'edges',
  color: string = 'rgba(139, 111, 87, 0.3)',
): string {
  const clampedIntensity = Math.max(0, Math.min(1, intensity))

  const patterns = {
    edges: `
      background: radial-gradient(
        ellipse at center,
        transparent 60%,
        ${color} 100%
      );
      mask-image: radial-gradient(
        ellipse at center,
        transparent 50%,
        black 100%
      );
    `,
    center: `
      background: radial-gradient(
        ellipse at center,
        ${color} 0%,
        transparent 70%
      );
    `,
    random: `
      background-image:
        radial-gradient(circle at 20% 30%, ${color}, transparent 20%),
        radial-gradient(circle at 80% 70%, ${color}, transparent 25%),
        radial-gradient(circle at 50% 50%, ${color}, transparent 30%);
      background-blend-mode: multiply;
    `,
    stripes: `
      background: repeating-linear-gradient(
        90deg,
        transparent,
        transparent 50px,
        ${color} 50px,
        ${color} 52px,
        transparent 52px,
        transparent 100px
      );
    `,
  }

  return `
position: relative;
&::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: ${clampedIntensity * 0.5};
  pointer-events: none;
  ${patterns[wearPattern]}
  mix-blend-mode: multiply;
}
`.trim()
}

/**
 * Generate animated grain effect CSS
 *
 * Creates subtle animation of grain texture for dynamic appearance.
 *
 * @param speed - Animation speed multiplier (0.5 = slow, 2 = fast)
 * @param intensity - Animation intensity (subtle to pronounced)
 * @param duration - Base animation duration in seconds
 * @returns CSS string with @keyframes animation
 *
 * @example
 * const animatedCSS = generateAnimatedGrain(1.5, 0.3, 8)
 */
export function generateAnimatedGrain(
  speed: number = 1,
  intensity: number = 0.3,
  duration: number = 8,
): string {
  const clampedIntensity = Math.max(0, Math.min(1, intensity))
  const adjustedDuration = Math.max(4, duration / speed)

  return `
@keyframes grainShift {
  0%, 100% {
    transform: translate(0, 0);
  }
  10% {
    transform: translate(-${clampedIntensity * 5}%, -${clampedIntensity * 5}%);
  }
  20% {
    transform: translate(-${clampedIntensity * 10}%, ${clampedIntensity * 5}%);
  }
  30% {
    transform: translate(${clampedIntensity * 5}%, -${clampedIntensity * 10}%);
  }
  40% {
    transform: translate(-${clampedIntensity * 5}%, ${clampedIntensity * 15}%);
  }
  50% {
    transform: translate(-${clampedIntensity * 10}%, ${clampedIntensity * 5}%);
  }
  60% {
    transform: translate(${clampedIntensity * 15}%, 0);
  }
  70% {
    transform: translate(0, ${clampedIntensity * 10}%);
  }
  80% {
    transform: translate(-${clampedIntensity * 15}%, 0);
  }
  90% {
    transform: translate(${clampedIntensity * 10}%, ${clampedIntensity * 5}%);
  }
}

.animate-grain {
  animation: grainShift ${adjustedDuration}s steps(10) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-grain {
    animation: none;
  }
}
`.trim()
}

/**
 * Generate distressed effect CSS
 *
 * Creates worn, aged appearance with scratches, dents, and
 * uneven coloration.
 *
 * @param intensity - Distress intensity (0-1)
 * @param scratchDensity - Number of scratches per 100px
 * @param dentCount - Number of dent effects
 * @returns CSS string for distressed effect
 *
 * @example
 * const distressedCSS = generateDistressedEffect(0.6, 5, 3)
 */
export function generateDistressedEffect(
  intensity: number = 0.5,
  scratchDensity: number = 5,
  dentCount: number = 3,
): string {
  const clampedIntensity = Math.max(0, Math.min(1, intensity))
  const scratches: string[] = []

  // Generate random-looking scratches
  for (let i = 0; i < scratchDensity; i++) {
    const xPos = Math.random() * 100
    const width = Math.random() * 2 + 0.5
    const opacity = Math.random() * 0.1 * clampedIntensity
    scratches.push(
      `linear-gradient(${Math.random() * 360}deg, transparent ${xPos}%, rgba(0,0,0,${opacity}) ${xPos}%, rgba(0,0,0,${opacity}) ${xPos + width}%, transparent ${xPos + width}%)`,
    )
  }

  return `
position: relative;
&::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: ${scratches.join(',\n    ')};
  background-blend-mode: multiply;
  opacity: ${clampedIntensity};
  pointer-events: none;
}
&::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at ${Math.random() * 100}% ${Math.random() * 100}%,
    rgba(0,0,0,${0.15 * clampedIntensity}) 0%,
    transparent ${Math.random() * 20 + 10}%
  );
  pointer-events: none;
  mix-blend-mode: multiply;
}
`.trim()
}

/**
 * Generate wood texture complete CSS
 *
 * Combines all wood effects into a complete CSS declaration.
 *
 * @param species - Wood species for base colors
 * @param effects - Wood effects configuration
 * @returns Complete CSS string for wood texture
 *
 * @example
 * const completeCSS = generateCompleteWoodCSS('walnut', {
 *   finish: 'varnished',
 *   grainIntensity: 0.7,
 *   withGrowthRings: true
 * })
 */
export function generateCompleteWoodCSS(
  species: WoodSpecies,
  effects: WoodEffects,
): string {
  const css: string[] = []

  // Base wood texture
  css.push(`position: relative;`)

  // Grain overlay
  if (effects.grainIntensity !== undefined && effects.grainIntensity > 0) {
    css.push(`&::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: ${generateGrainOverlay(90, 50, effects.grainIntensity)};
  pointer-events: none;
  mix-blend-mode: overlay;
}`)
  }

  // Growth rings
  if (effects.withGrowthRings) {
    css.push(`&::before {
  content: '';
  position: absolute;
  inset: -50%;
  background: ${generateGrowthRings('30%', '70%', 20, 5, 0.6)};
  pointer-events: none;
  opacity: 0.6;
}`)
  }

  // Varnish finish - cast to valid type since 'varnished' is treated as 'gloss'
  if (effects.finish === 'varnished' || effects.finish === 'gloss') {
    css.push(generateVarnishFinish(effects.finish as 'gloss', effects.grainIntensity))
  }

  // Aged effect
  if (effects.withAged) {
    css.push(generateAgedEffect(effects.grainIntensity ?? 0.5, effects.wearPattern as 'edges' | 'center' | 'random' | 'stripes'))
  }

  // Animated grain
  if (effects.withGrain) {
    css.push(generateAnimatedGrain(effects.animationSpeed ?? 1, effects.grainIntensity ?? 0.3))
  }

  return css.join('\n\n')
}

/**
 * Generate CSS custom properties for wood effects
 *
 * Creates CSS variables for runtime customization of wood effects.
 *
 * @param effects - Wood effects configuration
 * @param prefix - CSS variable prefix (default: '--wood')
 * @returns CSS custom properties string
 *
 * @example
 * const cssVars = generateCSSEffectsVariables({
 *   grainIntensity: 0.7,
 *   finish: 'satin'
 * }, '--wood')
 */
export function generateCSSEffectsVariables(
  effects: WoodEffects,
  prefix: string = '--wood',
): string {
  const vars: string[] = []

  if (effects.grainIntensity !== undefined) {
    vars.push(`${prefix}-grain-intensity: ${effects.grainIntensity};`)
  }

  if (effects.finish) {
    vars.push(`${prefix}-finish: ${effects.finish};`)
  }

  if (effects.withGrowthRings) {
    vars.push(`${prefix}-growth-rings: true;`)
  }

  if (effects.withAged) {
    vars.push(`${prefix}-aged: true;`)
  }

  if (effects.withGrain) {
    vars.push(`${prefix}-grain-animated: true;`)
    if (effects.animationSpeed !== undefined) {
      vars.push(`${prefix}-animation-speed: ${effects.animationSpeed};`)
    }
  }

  if (effects.lighting) {
    if (effects.lighting.intensity !== undefined) {
      vars.push(`${prefix}-lighting-intensity: ${effects.lighting.intensity};`)
    }
    if (effects.lighting.direction) {
      vars.push(`${prefix}-lighting-x: ${effects.lighting.direction.x};`)
      vars.push(`${prefix}-lighting-y: ${effects.lighting.direction.y};`)
    }
  }

  return vars.join('\n  ')
}
