/**
 * Utility Functions for Vanguard Wooden UI Kit
 * 
 * Provides cn() utility similar to shadcn/ui for className merging.
 * 
 * @module lib/utils
 */

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge class names with tailwind-merge for proper conflict resolution
 * 
 * @param inputs - ClassValue arguments to merge
 * @returns Merged className string
 * 
 * @example
 * cn('btn', 'btn-primary', { 'btn-disabled': false }) // 'btn btn-primary'
 * cn('px-2 py-1', 'px-4') // 'px-4 py-1' (tailwind conflict resolved)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Format HSL color for CSS variables
 * 
 * @param h - Hue (0-360)
 * @param s - Saturation (0-100)
 * @param l - Lightness (0-100)
 * @returns HSL CSS string
 */
export function formatHSL(h: number, s: number, l: number): string {
  return `${h} ${s}% ${l}%`
}

/**
 * Create CSS variable reference
 * 
 * @param name - Variable name without --
 * @returns CSS var reference string
 */
export function cssVar(name: string): string {
  return `var(--${name})`
}