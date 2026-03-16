/**
 * Hook Type Definitions for Vanguard Wooden UI Kit
 * 
 * This module defines TypeScript interfaces for custom hook return types,
 * providing type safety for hook-based functionality.
 * 
 * @module types/hooks
 */

import { RefObject } from 'react'
import { WoodSpecies, WoodFinish, GrainIntensity, AnimationState } from './core'
import { WoodThemeContext, WoodSpeciesDefinition, WoodColorPalette, LightingConfig } from './theme'

/**
 * Wood texture generation options
 * 
 * Options for configuring wood texture generation.
 */
export interface WoodTextureOptions {
  /** Wood species */
  species?: WoodSpecies
  /** Grain intensity */
  grainIntensity?: GrainIntensity
  /** Finish type */
  finish?: WoodFinish
  /** Texture width */
  width?: number
  /** Texture height */
  height?: number
  /** Enable animation */
  animated?: boolean
  /** Animation speed */
  animationSpeed?: number
  /** Seed for reproducibility */
  seed?: number
}

/**
 * Canvas context for texture rendering
 * 
 * Canvas rendering context with wood texture state.
 */
export interface WoodCanvasContext {
  /** Canvas element reference */
  canvas: HTMLCanvasElement | null
  /** 2D rendering context */
  context: CanvasRenderingContext2D | null
  /** Canvas width */
  width: number
  /** Canvas height */
  height: number
  /** Is canvas ready */
  isReady: boolean
}

/**
 * Use Wood Texture Hook Return Type
 * 
 * Return type for useWoodTexture hook - provides wood texture generation
 * and management capabilities.
 * 
 * @example
 * const { texture, canvas, generate, regenerate } = useWoodTexture(options)
 */
export interface UseWoodTextureReturn {
  /** Generated texture as data URL */
  texture: string | null
  /** Canvas context for direct rendering */
  canvas: WoodCanvasContext
  /** Current texture options */
  options: WoodTextureOptions
  /** Generate texture with current options */
  generate: () => Promise<void>
  /** Regenerate texture (force refresh) */
  regenerate: () => Promise<void>
  /** Update texture options */
  setOptions: (options: Partial<WoodTextureOptions>) => void
  /** Is texture being generated */
  isGenerating: boolean
  /** Generation progress (0-1) */
  progress: number
  /** Generation error */
  error: Error | null
  /** Clear texture */
  clear: () => void
  /** Export texture as image */
  export: (format?: 'png' | 'jpeg' | 'webp') => string | null
  /** Cache key for texture */
  cacheKey: string
}

/**
 * Grain effect configuration
 * 
 * Configuration for wood grain visual effects.
 */
export interface GrainEffectConfig {
  /** Grain intensity (0-1) */
  intensity: number
  /** Grain scale */
  scale: number
  /** Grain rotation in degrees */
  rotation: number
  /** Grain offset */
  offset: { x: number; y: number }
  /** Enable grain animation */
  animated: boolean
  /** Animation duration in ms */
  animationDuration: number
  /** Grain pattern type */
  pattern: 'straight' | 'curly' | 'birdseye' | 'quartered' | 'rift'
  /** Noise amount */
  noise: number
  /** Contrast */
  contrast: number
  /** Brightness */
  brightness: number
}

/**
 * Grain effect state
 * 
 * Current state of grain effect rendering.
 */
export interface GrainEffectState {
  /** Current animation state */
  animationState: AnimationState
  /** Current intensity */
  currentIntensity: number
  /** Current scale */
  currentScale: number
  /** Current rotation */
  currentRotation: number
  /** Is animating */
  isAnimating: boolean
  /** Frame ID for animation */
  animationFrameId: number | null
}

/**
 * Use Grain Effect Hook Return Type
 * 
 * Return type for useGrainEffect hook - provides grain effect
 * animation and interaction capabilities.
 * 
 * @example
 * const { config, state, updateIntensity, animate, stopAnimation } = useGrainEffect(config)
 */
export interface UseGrainEffectReturn {
  /** Current grain effect configuration */
  config: GrainEffectConfig
  /** Current grain effect state */
  state: GrainEffectState
  /** Update grain configuration */
  setConfig: (config: Partial<GrainEffectConfig>) => void
  /** Update grain intensity */
  updateIntensity: (intensity: number) => void
  /** Update grain scale */
  updateScale: (scale: number) => void
  /** Update grain rotation */
  updateRotation: (rotation: number) => void
  /** Start grain animation */
  animate: () => void
  /** Stop grain animation */
  stopAnimation: () => void
  /** Pause grain animation */
  pauseAnimation: () => void
  /** Resume grain animation */
  resumeAnimation: () => void
  /** Reset to default configuration */
  reset: () => void
  /** Apply hover effect */
  applyHover: () => void
  /** Apply active/press effect */
  applyActive: () => void
  /** Apply focus effect */
  applyFocus: () => void
  /** Reset interactive effects */
  resetInteractive: () => void
}

/**
 * Theme provider state
 * 
 * State managed by the wood theme provider.
 */
export interface WoodThemeState {
  /** Current theme */
  theme: WoodThemeContext
  /** Previous theme */
  previousTheme: WoodThemeContext | null
  /** Is theme being updated */
  isUpdating: boolean
  /** Theme update error */
  error: Error | null
  /** Theme history for undo/redo */
  history: WoodThemeContext[]
  /** History index */
  historyIndex: number
}

/**
 * Theme actions
 * 
 * Actions available for theme management.
 */
export interface WoodThemeActions {
  /** Set complete theme */
  setTheme: (theme: WoodThemeContext) => void
  /** Update theme partially */
  updateTheme: (theme: Partial<WoodThemeContext>) => void
  /** Set wood species */
  setSpecies: (species: WoodSpecies) => void
  /** Set finish type */
  setFinish: (finish: WoodFinish) => void
  /** Set grain intensity */
  setGrainIntensity: (intensity: GrainIntensity) => void
  /** Set lighting config */
  setLighting: (lighting: LightingConfig) => void
  /** Toggle dark mode */
  toggleDarkMode: () => void
  /** Reset to default theme */
  resetTheme: () => void
  /** Undo theme change */
  undo: () => void
  /** Redo theme change */
  redo: () => void
  /** Save theme to storage */
  saveTheme: (storageKey?: string) => void
  /** Load theme from storage */
  loadTheme: (storageKey?: string) => void
  /** Clear saved theme */
  clearSavedTheme: () => void
}

/**
 * Use Wood Theme Hook Return Type
 * 
 * Return type for useWoodTheme hook - provides theme context access
 * and theme management capabilities.
 * 
 * Note: This is the hook-specific version. The theme module also exports
 * a UseWoodThemeReturn type for the theme context interface.
 * 
 * @example
 * const { theme, species, colors, setTheme, setSpecies } = useWoodTheme()
 */
export interface UseWoodThemeHookReturn {
  /** Current theme state */
  state: WoodThemeState
  /** Current theme context */
  theme: WoodThemeContext
  /** Current wood species definition */
  species: WoodSpeciesDefinition
  /** Current color palette */
  colors: WoodColorPalette
  /** Current finish type */
  finish: WoodFinish
  /** Current grain intensity */
  grainIntensity: number
  /** Current lighting config */
  lighting: LightingConfig
  /** Theme actions */
  actions: WoodThemeActions
  /** Set complete theme */
  setTheme: (theme: WoodThemeContext) => void
  /** Update theme partially */
  updateTheme: (theme: Partial<WoodThemeContext>) => void
  /** Set wood species */
  setSpecies: (species: WoodSpecies) => void
  /** Set finish type */
  setFinish: (finish: WoodFinish) => void
  /** Set grain intensity */
  setGrainIntensity: (intensity: GrainIntensity) => void
  /** Set lighting config */
  setLighting: (lighting: LightingConfig) => void
  /** Toggle dark mode */
  toggleDarkMode: () => void
  /** Reset to default theme */
  resetTheme: () => void
  /** Is dark mode active */
  isDarkMode: boolean
  /** Theme provider reference */
  providerRef: RefObject<HTMLDivElement>
}

/**
 * Animation hook options
 * 
 * Options for wood animation hooks.
 */
export interface WoodAnimationOptions {
  /** Enable animation */
  enabled: boolean
  /** Animation duration in ms */
  duration: number
  /** Easing function */
  easing: 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out'
  /** Loop animation */
  loop: boolean
  /** Autoplay */
  autoplay: boolean
  /** Delay before start in ms */
  delay: number
}

/**
 * Animation state
 * 
 * State of wood animation.
 */
export interface WoodAnimationState {
  /** Is playing */
  isPlaying: boolean
  /** Is paused */
  isPaused: boolean
  /** Current progress (0-1) */
  progress: number
  /** Current time in ms */
  currentTime: number
  /** Total duration in ms */
  duration: number
  /** Animation frame ID */
  frameId: number | null
}

/**
 * Use Wood Animation Hook Return Type
 * 
 * Return type for useWoodAnimation hook.
 * 
 * @example
 * const { state, play, pause, stop, seek } = useWoodAnimation(options)
 */
export interface UseWoodAnimationReturn {
  /** Current animation state */
  state: WoodAnimationState
  /** Animation options */
  options: WoodAnimationOptions
  /** Update animation options */
  setOptions: (options: Partial<WoodAnimationOptions>) => void
  /** Start animation */
  play: () => void
  /** Pause animation */
  pause: () => void
  /** Stop animation */
  stop: () => void
  /** Toggle play/pause */
  toggle: () => void
  /** Seek to time */
  seek: (time: number) => void
  /** Seek to progress */
  seekToProgress: (progress: number) => void
  /** Reset animation */
  reset: () => void
  /** Restart animation */
  restart: () => void
}

/**
 * Intersection observer hook return
 * 
 * Return type for useWoodIntersection hook.
 */
export interface UseWoodIntersectionReturn {
  /** Is element in viewport */
  isInView: boolean
  /** Intersection ratio (0-1) */
  intersectionRatio: number
  /** Element reference */
  ref: RefObject<HTMLElement>
  /** Observer is active */
  isActive: boolean
  /** Stop observing */
  stopObserving: () => void
  /** Start observing */
  startObserving: () => void
}

/**
 * Responsive hook return
 * 
 * Return type for useWoodResponsive hook.
 */
export interface UseWoodResponsiveReturn {
  /** Current breakpoint */
  breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  /** Is mobile */
  isMobile: boolean
  /** Is tablet */
  isTablet: boolean
  /** Is desktop */
  isDesktop: boolean
  /** Viewport width */
  viewportWidth: number
  /** Viewport height */
  viewportHeight: number
  /** Orientation */
  orientation: 'portrait' | 'landscape'
  /** Pixel ratio */
  pixelRatio: number
}
