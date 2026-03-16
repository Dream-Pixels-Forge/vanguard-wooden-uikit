/**
 * WoodToggle Component Type Definitions
 *
 * Type definitions for the physics-based WoodToggle component.
 *
 * @module components/WoodToggle/types
 */

import { ButtonHTMLAttributes, ReactNode } from 'react';
import type { WoodSpecies, WoodFinish, GrainIntensity } from '@/types';

/**
 * Toggle size variants
 */
export type ToggleSize = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Label position
 */
export type LabelPosition = 'left' | 'right';

/**
 * Wood Toggle Props
 *
 * Props for the WoodToggle component - physics-based toggle switch
 * with realistic wood texture and tactile feedback.
 *
 * @example
 * <WoodToggle
 *   species="walnut"
 *   checked={enabled}
 *   onCheckedChange={setEnabled}
 *   withPhysics={true}
 *   showScrews={true}
 * />
 */
export interface WoodToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Wood species (default: 'oak') */
  species?: WoodSpecies;

  /** Wood finish type (default: 'natural') */
  finish?: WoodFinish;

  /** Grain intensity (default: 'medium') */
  grainIntensity?: GrainIntensity;

  /** Checked state (controlled) */
  checked?: boolean;

  /** Default checked state (uncontrolled) */
  defaultChecked?: boolean;

  /** Callback when checked state changes */
  onCheckedChange?: (checked: boolean) => void;

  /** Disabled state (default: false) */
  disabled?: boolean;

  /** Loading state (default: false) */
  loading?: boolean;

  /** Toggle size (default: 'md') */
  size?: ToggleSize;

  /** Show decorative screws (default: false) */
  showScrews?: boolean;

  /** Enable physics-based animation (default: true) */
  withPhysics?: boolean;

  /** Enable click sound effect (default: false) */
  withSound?: boolean;

  /** Toggle label */
  label?: ReactNode;

  /** Label position (default: 'right') */
  labelPosition?: LabelPosition;

  /** Inverted color scheme (default: false) */
  inverted?: boolean;

  /** Embossed text effect (default: false) */
  embossed?: boolean;
}

/**
 * Wood Toggle State
 *
 * Internal state for physics simulation.
 */
export interface WoodToggleState {
  /** Current knob position (0-1) */
  knobPosition: number;
  /** Current velocity */
  velocity: number;
  /** Compression amount for press effect */
  compression: number;
  /** Animation phase */
  animationPhase: 'idle' | 'moving' | 'settled';
  /** Is being pressed */
  isPressed: boolean;
}

/**
 * Physics configuration
 */
export interface PhysicsConfig {
  /** Spring stiffness */
  stiffness: number;
  /** Damping factor */
  damping: number;
  /** Mass of the knob */
  mass: number;
  /** Overshoot amount */
  overshoot: number;
  /** Animation duration in ms */
  duration: number;
}

/**
 * Default physics configuration
 */
export const DEFAULT_PHYSICS_CONFIG: PhysicsConfig = {
  stiffness: 0.8,
  damping: 0.6,
  mass: 1.0,
  overshoot: 0.1,
  duration: 400,
};
