import { ButtonHTMLAttributes, ReactNode } from 'react';
import { WoodSpecies, WoodVariant } from '../../types/wood';

/**
 * Perforation pattern types
 */
export type PerforationPattern = 'dots' | 'lines' | 'grid' | 'diamond';

/**
 * Text effect types
 */
export type TextEffect = 'flat' | 'embossed' | 'engraved' | 'carved';

/**
 * Props for the WoodButton component
 */
export interface WoodButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Wood species (default: 'oak') */
  species?: WoodSpecies;

  /** Button variant (default: 'primary') */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';

  /** Button size (default: 'md') */
  size?: 'sm' | 'md' | 'lg';

  /** Loading state (default: false) */
  isLoading?: boolean;

  /** Left icon component */
  leftIcon?: ReactNode;

  /** Right icon component */
  rightIcon?: ReactNode;

  /** Full width button (default: false) */
  fullWidth?: boolean;

  /** Finish variant (default: 'natural') */
  woodVariant?: WoodVariant;

  /** Perforated pattern for decorative holes (default: false) */
  perforated?: boolean;

  /** Perforation pattern style (default: 'dots') */
  perforationPattern?: PerforationPattern;

  /** Perforation density (0-1, default: 0.3) */
  perforationDensity?: number;

  /** Text effect style (default: 'flat') */
  textEffect?: TextEffect;

  /** Inverted color scheme (default: false) */
  inverted?: boolean;

  /** Show decorative screws (default: false) */
  showScrews?: boolean;

  /** 3D depth effect (default: false) */
  withDepth?: boolean;
}
