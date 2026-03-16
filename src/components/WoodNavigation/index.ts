/**
 * WoodNavigation Component Exports
 *
 * Main entry point for the WoodNavigation component.
 *
 * @module components/WoodNavigation
 *
 * @example
 * ```tsx
 * // Import component and types
 * import { WoodNavigation } from '@/components/WoodNavigation'
 * import type { WoodNavigationProps, NavItem } from '@/components/WoodNavigation'
 *
 * // Usage
 * const navItems: NavItem[] = [
 *   { id: 'home', label: 'Home', href: '/' },
 *   { id: 'about', label: 'About', href: '/about' },
 * ]
 *
 * <WoodNavigation
 *   species="walnut"
 *   items={navItems}
 *   logo={<Logo />}
 *   brand="Vanguard"
 * />
 * ```
 */

import './WoodNavigation.styles.css'

export { WoodNavigation } from './WoodNavigation'
export type { WoodNavigationProps, NavItem } from './WoodNavigation.types'
