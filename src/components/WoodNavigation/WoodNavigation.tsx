/**
 * WoodNavigation Component
 *
 * Responsive navigation bar with authentic wood textures and comprehensive
 * accessibility features. Supports horizontal and vertical orientations,
 * sticky positioning, mobile menu with hamburger toggle, and nested submenus.
 *
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity
 * - Horizontal and vertical orientations
 * - Sticky positioning with scroll detection
 * - Mobile-first responsive design
 * - Accessible (ARIA, keyboard navigation, focus management)
 * - Submenu support with dropdowns
 * - Badge notifications
 * - Logo and brand support
 * - Custom actions area
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 *
 * @example
 * ```tsx
 * // Basic horizontal navigation
 * <WoodNavigation
 *   species="walnut"
 *   finish="satin"
 *   items={[
 *     { id: 'home', label: 'Home', href: '/' },
 *     { id: 'about', label: 'About', href: '/about' },
 *   ]}
 *   logo={<Logo />}
 *   brand="Vanguard"
 * />
 *
 * // Sticky navigation
 * <WoodNavigation
 *   species="oak"
 *   sticky
 *   items={navItems}
 * />
 *
 * // Vertical sidebar navigation
 * <WoodNavigation
 *   species="cherry"
 *   orientation="vertical"
 *   variant="sidebar"
 *   items={sidebarItems}
 * />
 * ```
 */

import React, { forwardRef, useState, useEffect, useCallback } from 'react'
import clsx from 'clsx'
import type { WoodNavigationProps, NavItem } from './WoodNavigation.types'
import { WoodPanel } from '../WoodPanel'

/**
 * NavItem Component
 *
 * Individual navigation item with support for icons, badges, and submenus.
 */
const NavItemComponent = forwardRef<
  HTMLAnchorElement,
  NavItem & {
    onClick?: (item: NavItem) => void
    orientation?: 'horizontal' | 'vertical'
  }
>(function NavItemComponent(props, ref) {
  const {
    id,
    label,
    icon,
    href = '#',
    active = false,
    disabled = false,
    badge,
    children: nestedChildren,
    onClick,
    orientation = 'horizontal',
  } = props

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault()
      if (!disabled) {
        onClick?.(props)
      }
    },
    [disabled, onClick, props]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onClick?.(props)
      }
    },
    [disabled, onClick, props]
  )

  const hasChildren = !!nestedChildren && nestedChildren.length > 0

  return (
    <a
      ref={ref}
      href={href}
      className={clsx('wood-nav__item', `wood-nav__item--${orientation}`, {
        'wood-nav__item--active': active,
        'wood-nav__item--disabled': disabled,
        'wood-nav__item--has-children': hasChildren,
      })}
      aria-current={active ? 'page' : undefined}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="menuitem"
      {...(hasChildren && { 'aria-haspopup': 'true' })}
    >
      {icon && <span className="wood-nav__icon" aria-hidden="true">{icon}</span>}
      <span className="wood-nav__label">{label}</span>
      {badge && (
        <span className="wood-nav__badge" aria-label={`${badge} notifications`}>
          {badge}
        </span>
      )}
      {hasChildren && (
        <svg
          className={clsx('wood-nav__chevron', {
            'wood-nav__chevron--horizontal': orientation === 'horizontal',
            'wood-nav__chevron--vertical': orientation === 'vertical',
          })}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          {orientation === 'horizontal' ? (
            <path
              d="M8 9l4 4 4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M9 8l4 4-4 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      )}
    </a>
  )
})

NavItemComponent.displayName = 'NavItemComponent'

/**
 * Main WoodNavigation Component
 */
export const WoodNavigation = forwardRef<HTMLElement, WoodNavigationProps>(
  function WoodNavigation(props, ref) {
    const {
      // Wood properties
      species = 'oak',
      finish = 'natural',
      grainIntensity = 'medium',

      // Navigation properties
      items = [],
      logo,
      brand,
      orientation = 'horizontal',
      variant = 'default',
      size = 'md',
      activeItemId,

      // Positioning
      sticky = false,
      transparent = false,

      // Mobile
      mobileBreakpoint = 768,
      withMobileMenu = true,
      mobileMenuButton,
      onMobileMenuToggle,

      // Event handlers
      onNavigate,
      onItemClick,

      // Right-side actions
      actions,

      // Children content
      children,

      // Styling
      className,
      style,

      // HTML attributes
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...rest
    } = props

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [internalActiveId, setInternalActiveId] = useState<string | undefined>(
      activeItemId
    )

    // Update internal active state when prop changes
    useEffect(() => {
      if (activeItemId !== undefined) {
        setInternalActiveId(activeItemId)
      }
    }, [activeItemId])

    // Handle scroll for sticky navigation
    useEffect(() => {
      if (!sticky) return

      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10)
      }

      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => window.removeEventListener('scroll', handleScroll)
    }, [sticky])

    // Handle resize for mobile menu
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth >= mobileBreakpoint) {
          if (isMobileMenuOpen) {
            setIsMobileMenuOpen(false)
            onMobileMenuToggle?.(false)
          }
        }
      }

      window.addEventListener('resize', handleResize, { passive: true })
      return () => window.removeEventListener('resize', handleResize)
    }, [mobileBreakpoint, isMobileMenuOpen, onMobileMenuToggle])

    // Handle escape key to close mobile menu
    useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && isMobileMenuOpen) {
          setIsMobileMenuOpen(false)
          onMobileMenuToggle?.(false)
        }
      }

      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }, [isMobileMenuOpen, onMobileMenuToggle])

    // Lock body scroll when mobile menu is open
    useEffect(() => {
      if (isMobileMenuOpen) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
      return () => {
        document.body.style.overflow = ''
      }
    }, [isMobileMenuOpen])

    const handleMobileToggle = useCallback(() => {
      const newState = !isMobileMenuOpen
      setIsMobileMenuOpen(newState)
      onMobileMenuToggle?.(newState)
    }, [isMobileMenuOpen, onMobileMenuToggle])

    const handleNavClick = useCallback(
      (item: NavItem) => {
        if (item.disabled) return

        setInternalActiveId(item.id)
        onNavigate?.(item)
        onItemClick?.(item)

        // Close mobile menu on navigation
        if (window.innerWidth < mobileBreakpoint) {
          setIsMobileMenuOpen(false)
          onMobileMenuToggle?.(false)
        }
      },
      [mobileBreakpoint, onNavigate, onItemClick, onMobileMenuToggle]
    )

    const classes = clsx(
      'wood-nav',
      `wood-nav--${orientation}`,
      `wood-nav--${variant}`,
      `wood-nav--${size}`,
      {
        'wood-nav--sticky': sticky,
        'wood-nav--scrolled': isScrolled,
        'wood-nav--transparent': transparent,
        'wood-nav--mobile-open': isMobileMenuOpen,
      },
      className
    )

    const navLabel = ariaLabel || brand || 'Main navigation'

    // Render navigation items recursively
    const renderNavItems = (
      navItems: NavItem[],
      level: number = 0
    ): React.ReactNode => {
      return navItems.map((item) => (
        <li
          key={item.id}
          className={clsx('wood-nav__menu-item', {
            'wood-nav__menu-item--has-children': item.children && item.children.length > 0,
          })}
          role="none"
        >
          <NavItemComponent
            {...item}
            active={internalActiveId === item.id || item.active}
            onClick={handleNavClick}
            orientation={orientation}
          />
          {item.children && item.children.length > 0 && (
            <ul
              className={clsx('wood-nav__submenu', {
                'wood-nav__submenu--horizontal': orientation === 'horizontal',
                'wood-nav__submenu--vertical': orientation === 'vertical',
              })}
              role="menu"
              aria-label={`${item.label} submenu`}
            >
              {renderNavItems(item.children, level + 1)}
            </ul>
          )}
        </li>
      ))
    }

    return (
      <WoodPanel
        species={species}
        finish={finish}
        grainIntensity={grainIntensity}
        className={classes}
        style={style}
        as="nav"
        ref={ref}
        role="navigation"
        aria-label={navLabel}
        aria-labelledby={ariaLabelledBy}
        data-mobile-open={isMobileMenuOpen}
        data-scrolled={isScrolled}
        {...rest}
      >
        {/* Navigation container */}
        <div className="wood-nav__container">
          {/* Logo/Brand Section */}
          {(logo || brand) && (
            <div className="wood-nav__brand">
              {logo && (
                <a href="/" className="wood-nav__logo" aria-label="Go to homepage">
                  {logo}
                </a>
              )}
              {brand && (
                <a href="/" className="wood-nav__brand-name">
                  {brand}
                </a>
              )}
            </div>
          )}

          {/* Desktop Navigation */}
          <ul
            className={clsx(
              'wood-nav__menu',
              'wood-nav__menu--desktop',
              `wood-nav__menu--${orientation}`
            )}
            role="menubar"
            aria-label={navLabel}
          >
            {renderNavItems(items)}
          </ul>

          {/* Actions Section (Desktop) */}
          {actions && (
            <div className="wood-nav__actions wood-nav__actions--desktop">
              {actions}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          {withMobileMenu && (
            <button
              className="wood-nav__mobile-toggle"
              onClick={handleMobileToggle}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Toggle menu'}
              type="button"
            >
              <span className="wood-nav__hamburger" aria-hidden="true">
                <span className="wood-nav__hamburger-line" />
                <span className="wood-nav__hamburger-line" />
                <span className="wood-nav__hamburger-line" />
              </span>
            </button>
          )}
        </div>

        {/* Mobile Navigation */}
        {withMobileMenu && (
          <div
            id="mobile-menu"
            className={clsx('wood-nav__menu-container', 'wood-nav__menu-container--mobile', {
              'wood-nav__menu-container--mobile-open': isMobileMenuOpen,
            })}
            role="menu"
            aria-hidden={!isMobileMenuOpen}
            aria-label="Mobile navigation menu"
          >
            <div className="wood-nav__mobile-content">
              {/* Mobile actions at top */}
              {actions && (
                <div className="wood-nav__actions wood-nav__actions--mobile">
                  {actions}
                </div>
              )}

              {/* Mobile menu items */}
              <ul className="wood-nav__menu wood-nav__menu--mobile" role="menu">
                {renderNavItems(items)}
              </ul>
            </div>

            {/* Overlay backdrop */}
            <div
              className="wood-nav__overlay"
              onClick={() => {
                setIsMobileMenuOpen(false)
                onMobileMenuToggle?.(false)
              }}
              aria-hidden="true"
            />
          </div>
        )}

        {/* Children content */}
        {children}
      </WoodPanel>
    )
  }
)

WoodNavigation.displayName = 'WoodNavigation'
