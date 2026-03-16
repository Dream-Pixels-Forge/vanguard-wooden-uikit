/**
 * WoodNavigation Component Type Definitions
 *
 * Type definitions for the WoodNavigation component including
 * navigation items, props, and configuration options.
 *
 * @module components/WoodNavigation/types
 */

import { ReactNode, HTMLAttributes } from 'react'
import type {
  WoodSpecies,
  WoodFinish,
  GrainIntensity,
  Orientation,
  SizeVariant,
} from '@/types'

/**
 * Navigation item structure
 *
 * Defines a single navigation item with label, icon, and optional children.
 *
 * @example
 * const navItem: NavItem = {
 *   id: 'home',
 *   label: 'Home',
 *   icon: <HomeIcon />,
 *   href: '/',
 *   active: true,
 *   badge: 3
 * }
 */
export interface NavItem {
  /** Unique identifier */
  id: string
  /** Display label */
  label: string
  /** Optional icon element */
  icon?: ReactNode
  /** Navigation href (for link mode) */
  href?: string
  /** Active state */
  active?: boolean
  /** Disabled state */
  disabled?: boolean
  /** onClick handler */
  onClick?: () => void
  /** Badge count or text */
  badge?: number | string
  /** Tooltip text */
  tooltip?: string
  /** Child navigation items (for nested menus) */
  children?: NavItem[]
}

/**
 * Wood Navigation Props
 *
 * Props for the WoodNavigation component - responsive navigation menu
 * with authentic wood texture styling.
 *
 * @example
 * ```tsx
 * <WoodNavigation
 *   species="walnut"
 *   finish="satin"
 *   items={navItems}
 *   logo={<Logo />}
 *   brand="Vanguard"
 *   orientation="horizontal"
 *   variant="primary"
 *   sticky
 * />
 * ```
 */
export interface WoodNavigationProps
  extends HTMLAttributes<HTMLElement> {
  // Wood properties
  /** Wood species type */
  species?: WoodSpecies
  /** Wood finish type */
  finish?: WoodFinish
  /** Grain pattern intensity */
  grainIntensity?: GrainIntensity

  // Navigation properties
  /** Navigation items */
  items?: NavItem[]
  /** Logo element */
  logo?: ReactNode
  /** Brand name text */
  brand?: string
  /** Layout orientation */
  orientation?: Orientation
  /** Navigation variant */
  variant?: 'default' | 'primary' | 'secondary' | 'sidebar' | 'tabs'
  /** Size variant */
  size?: SizeVariant
  /** Active item ID (controlled mode) */
  activeItemId?: string

  // Positioning
  /** Sticky positioning */
  sticky?: boolean
  /** Transparent background */
  transparent?: boolean

  // Mobile
  /** Mobile menu breakpoint in pixels */
  mobileBreakpoint?: number
  /** Enable mobile menu */
  withMobileMenu?: boolean
  /** Custom mobile menu button */
  mobileMenuButton?: ReactNode
  /** On mobile menu toggle handler */
  onMobileMenuToggle?: (isOpen: boolean) => void

  // Event handlers
  /** On navigate handler */
  onNavigate?: (item: NavItem) => void
  /** On item click handler */
  onItemClick?: (item: NavItem) => void

  // Right-side actions
  /** Actions area (buttons, etc.) */
  actions?: ReactNode

  // Styling
  /** Custom CSS class name */
  className?: string
  /** Inline styles */
  style?: React.CSSProperties

  // Children
  /** Children content */
  children?: ReactNode
}

/**
 * Navigation context value
 *
 * Context for sharing navigation state with child components.
 */
export interface WoodNavigationContextValue {
  /** Active item ID */
  activeItemId?: string
  /** On item select handler */
  onItemSelect?: (item: NavItem) => void
  /** Orientation */
  orientation?: Orientation
  /** Is mobile menu open */
  isMobileMenuOpen?: boolean
  /** Navigation size */
  size?: SizeVariant
}
