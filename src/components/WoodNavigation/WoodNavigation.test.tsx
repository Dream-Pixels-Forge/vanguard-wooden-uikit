/**
 * WoodNavigation Component Tests
 *
 * Comprehensive test suite for the WoodNavigation component covering:
 * - Rendering with default and custom props
 * - Wood properties (species, finish, grain intensity)
 * - Navigation items and structure
 * - Active states and badges
 * - Submenu functionality
 * - Mobile menu toggle
 * - Sticky behavior
 * - Keyboard navigation
 * - Accessibility (ARIA, roles, focus management)
 * - Event handlers
 * - Responsive behavior
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WoodNavigation } from './WoodNavigation'
import type { NavItem } from './WoodNavigation.types'
import '@testing-library/jest-dom'

// Mock data
const mockNavItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

const mockNavItemsWithIcons: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', icon: <span data-testid="home-icon">🏠</span> },
  { id: 'about', label: 'About', href: '/about', icon: <span data-testid="about-icon">ℹ️</span> },
]

const mockNavItemsWithBadges: NavItem[] = [
  { id: 'inbox', label: 'Inbox', href: '/inbox', badge: 5 },
  { id: 'notifications', label: 'Notifications', href: '/notifications', badge: 'New' },
]

const mockNavItemsWithSubmenu: NavItem[] = [
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    children: [
      { id: 'product-1', label: 'Product A', href: '/products/a' },
      { id: 'product-2', label: 'Product B', href: '/products/b' },
    ],
  },
  { id: 'about', label: 'About', href: '/about' },
]

const mockLogo = <img src="/logo.png" alt="Company Logo" data-testid="logo" />

describe('WoodNavigation', () => {
  beforeEach(() => {
    // Mock window.innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  // ==========================================================================
  // BASIC RENDERING TESTS
  // ==========================================================================

  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<WoodNavigation />)

      const nav = screen.getByRole('navigation')
      expect(nav).toBeInTheDocument()
      expect(nav).toHaveAttribute('aria-label', 'Main navigation')
    })

    it('should render with custom aria-label', () => {
      render(<WoodNavigation aria-label="Custom navigation" />)

      expect(screen.getByRole('navigation')).toHaveAttribute(
        'aria-label',
        'Custom navigation'
      )
    })

    it('should render with brand name', () => {
      render(<WoodNavigation brand="Vanguard" />)

      expect(screen.getByText('Vanguard')).toBeInTheDocument()
      expect(screen.getByRole('navigation')).toHaveAttribute('aria-label', 'Vanguard')
    })

    it('should render with logo', () => {
      render(<WoodNavigation logo={mockLogo} />)

      expect(screen.getByTestId('logo')).toBeInTheDocument()
    })

    it('should render with both logo and brand', () => {
      render(<WoodNavigation logo={mockLogo} brand="Vanguard" />)

      expect(screen.getByTestId('logo')).toBeInTheDocument()
      expect(screen.getByText('Vanguard')).toBeInTheDocument()
    })

    it('should forward ref correctly', () => {
      const ref = vi.fn()
      render(<WoodNavigation ref={ref} />)

      expect(ref).toHaveBeenCalledWith(expect.any(HTMLElement))
    })

    it('should apply custom className', () => {
      render(<WoodNavigation className="custom-nav" />)

      expect(screen.getByRole('navigation')).toHaveClass('custom-nav')
    })

    it('should apply custom style', () => {
      render(<WoodNavigation style={{ backgroundColor: 'red' }} />)

      expect(screen.getByRole('navigation')).toHaveStyle('background-color: red')
    })
  })

  // ==========================================================================
  // WOOD PROPERTIES TESTS
  // ==========================================================================

  describe('Wood Properties', () => {
    it('should render with default wood species (oak)', () => {
      render(<WoodNavigation />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-panel--oak')
    })

    it('should render with custom wood species', () => {
      render(<WoodNavigation species="walnut" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-panel--walnut')
    })

    it('should render with custom finish', () => {
      render(<WoodNavigation finish="satin" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-panel--satin')
    })

    it('should render with custom grain intensity', () => {
      render(<WoodNavigation grainIntensity="high" />)

      expect(screen.getByRole('navigation')).toHaveAttribute(
        'data-wood-grain-intensity',
        'high'
      )
    })

    it('should render with numeric grain intensity', () => {
      render(<WoodNavigation grainIntensity={0.75} />)

      expect(screen.getByRole('navigation')).toHaveAttribute(
        'data-wood-grain-intensity',
        '0.75'
      )
    })
  })

  // ==========================================================================
  // NAVIGATION ITEMS TESTS
  // ==========================================================================

  describe('Navigation Items', () => {
    it('should render navigation items', () => {
      render(<WoodNavigation items={mockNavItems} />)

      expect(screen.getByText('Home')).toBeInTheDocument()
      expect(screen.getByText('About')).toBeInTheDocument()
      expect(screen.getByText('Products')).toBeInTheDocument()
      expect(screen.getByText('Contact')).toBeInTheDocument()
    })

    it('should render navigation items with correct hrefs', () => {
      render(<WoodNavigation items={mockNavItems} />)

      expect(screen.getByText('Home')).toHaveAttribute('href', '/')
      expect(screen.getByText('About')).toHaveAttribute('href', '/about')
    })

    it('should render navigation items with icons', () => {
      render(<WoodNavigation items={mockNavItemsWithIcons} />)

      expect(screen.getByTestId('home-icon')).toBeInTheDocument()
      expect(screen.getByTestId('about-icon')).toBeInTheDocument()
    })

    it('should render navigation items with badges', () => {
      render(<WoodNavigation items={mockNavItemsWithBadges} />)

      expect(screen.getByText('5')).toBeInTheDocument()
      expect(screen.getByText('New')).toBeInTheDocument()
    })

    it('should render badge with aria-label', () => {
      render(<WoodNavigation items={mockNavItemsWithBadges} />)

      const badge = screen.getByText('5')
      expect(badge).toHaveAttribute('aria-label', '5 notifications')
    })
  })

  // ==========================================================================
  // ACTIVE STATE TESTS
  // ==========================================================================

  describe('Active States', () => {
    it('should mark item as active via item prop', () => {
      const itemsWithActive = [
        { id: 'home', label: 'Home', href: '/', active: true },
        { id: 'about', label: 'About', href: '/about' },
      ]

      render(<WoodNavigation items={itemsWithActive} />)

      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveClass('wood-nav__item--active')
      expect(homeLink).toHaveAttribute('aria-current', 'page')
    })

    it('should mark item as active via activeItemId prop', () => {
      render(<WoodNavigation items={mockNavItems} activeItemId="about" />)

      const aboutLink = screen.getByText('About')
      expect(aboutLink).toHaveClass('wood-nav__item--active')
      expect(aboutLink).toHaveAttribute('aria-current', 'page')
    })

    it('should update active state when activeItemId changes', () => {
      const { rerender } = render(<WoodNavigation items={mockNavItems} activeItemId="home" />)

      expect(screen.getByText('Home')).toHaveClass('wood-nav__item--active')

      rerender(<WoodNavigation items={mockNavItems} activeItemId="contact" />)

      expect(screen.getByText('Home')).not.toHaveClass('wood-nav__item--active')
      expect(screen.getByText('Contact')).toHaveClass('wood-nav__item--active')
    })
  })

  // ==========================================================================
  // SUBMENU TESTS
  // ==========================================================================

  describe('Submenu', () => {
    it('should render submenu items', () => {
      render(<WoodNavigation items={mockNavItemsWithSubmenu} />)

      expect(screen.getByText('Products')).toBeInTheDocument()
      expect(screen.getByText('Product A')).toBeInTheDocument()
      expect(screen.getByText('Product B')).toBeInTheDocument()
    })

    it('should render chevron for items with children', () => {
      render(<WoodNavigation items={mockNavItemsWithSubmenu} />)

      const productsLink = screen.getByText('Products')
      const parentItem = productsLink.closest('.wood-nav__menu-item')
      expect(parentItem).toHaveClass('wood-nav__menu-item--has-children')
    })

    it('should set aria-haspopup for items with children', () => {
      render(<WoodNavigation items={mockNavItemsWithSubmenu} />)

      const productsLink = screen.getByText('Products')
      expect(productsLink).toHaveAttribute('aria-haspopup', 'true')
    })

    it('should show submenu on hover (desktop)', async () => {
      render(<WoodNavigation items={mockNavItemsWithSubmenu} />)

      const productsLink = screen.getByText('Products')
      await userEvent.hover(productsLink)

      // Submenu should be visible
      expect(screen.getByText('Product A')).toBeVisible()
    })
  })

  // ==========================================================================
  // MOBILE MENU TESTS
  // ==========================================================================

  describe('Mobile Menu', () => {
    beforeEach(() => {
      // Set to mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })
    })

    it('should render mobile menu toggle button', () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      expect(toggleButton).toBeInTheDocument()
    })

    it('should have correct aria-expanded on toggle button', () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    })

    it('should open mobile menu when toggle is clicked', async () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      // Mobile menu should be visible
      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'false')
    })

    it('should close mobile menu when toggle is clicked again', async () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)
      await userEvent.click(toggleButton)

      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'true')
    })

    it('should close mobile menu when Escape is pressed', async () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      await userEvent.keyboard('{Escape}')

      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'true')
    })

    it('should close mobile menu when navigation item is clicked', async () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      const homeLink = screen.getByText('Home')
      await userEvent.click(homeLink)

      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'true')
    })

    it('should call onMobileMenuToggle when menu is toggled', async () => {
      const onToggle = vi.fn()
      render(<WoodNavigation items={mockNavItems} withMobileMenu onMobileMenuToggle={onToggle} />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      expect(onToggle).toHaveBeenCalledWith(true)
    })

    it('should render hamburger icon with three lines', () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const hamburger = screen.getByLabelText('Toggle menu')
      const lines = hamburger.querySelectorAll('.wood-nav__hamburger-line')
      expect(lines).toHaveLength(3)
    })

    it('should animate hamburger to X when menu is open', async () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      expect(screen.getByRole('navigation')).toHaveAttribute('data-mobile-open', 'true')
    })
  })

  // ==========================================================================
  // STICKY BEHAVIOR TESTS
  // ==========================================================================

  describe('Sticky Behavior', () => {
    it('should not have sticky class by default', () => {
      render(<WoodNavigation />)

      expect(screen.getByRole('navigation')).not.toHaveClass('wood-nav--sticky')
    })

    it('should have sticky class when sticky prop is true', () => {
      render(<WoodNavigation sticky />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--sticky')
    })

    it('should add scrolled class when page is scrolled', async () => {
      render(<WoodNavigation sticky />)

      // Simulate scroll event
      window.scrollY = 100
      fireEvent.scroll(window)

      await waitFor(() => {
        expect(screen.getByRole('navigation')).toHaveClass('wood-nav--scrolled')
      })
    })

    it('should not add scrolled class when scrollY is less than 10', async () => {
      render(<WoodNavigation sticky />)

      window.scrollY = 5
      fireEvent.scroll(window)

      await waitFor(() => {
        expect(screen.getByRole('navigation')).not.toHaveClass('wood-nav--scrolled')
      })
    })
  })

  // ==========================================================================
  // ORIENTATION TESTS
  // ==========================================================================

  describe('Orientation', () => {
    it('should have horizontal orientation by default', () => {
      render(<WoodNavigation />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--horizontal')
    })

    it('should have vertical orientation when specified', () => {
      render(<WoodNavigation orientation="vertical" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--vertical')
    })
  })

  // ==========================================================================
  // VARIANT TESTS
  // ==========================================================================

  describe('Variant', () => {
    it('should have default variant by default', () => {
      render(<WoodNavigation />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--default')
    })

    it('should have primary variant when specified', () => {
      render(<WoodNavigation variant="primary" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--primary')
    })

    it('should have secondary variant when specified', () => {
      render(<WoodNavigation variant="secondary" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--secondary')
    })

    it('should have sidebar variant when specified', () => {
      render(<WoodNavigation variant="sidebar" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--sidebar')
    })

    it('should have tabs variant when specified', () => {
      render(<WoodNavigation variant="tabs" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--tabs')
    })
  })

  // ==========================================================================
  // SIZE TESTS
  // ==========================================================================

  describe('Size', () => {
    it('should have md size by default', () => {
      render(<WoodNavigation />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--md')
    })

    it('should have sm size when specified', () => {
      render(<WoodNavigation size="sm" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--sm')
    })

    it('should have lg size when specified', () => {
      render(<WoodNavigation size="lg" />)

      expect(screen.getByRole('navigation')).toHaveClass('wood-nav--lg')
    })
  })

  // ==========================================================================
  // EVENT HANDLER TESTS
  // ==========================================================================

  describe('Event Handlers', () => {
    it('should call onNavigate when item is clicked', async () => {
      const onNavigate = vi.fn()
      render(<WoodNavigation items={mockNavItems} onNavigate={onNavigate} />)

      const homeLink = screen.getByText('Home')
      await userEvent.click(homeLink)

      expect(onNavigate).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'home',
          label: 'Home',
        })
      )
    })

    it('should call onItemClick when item is clicked', async () => {
      const onItemClick = vi.fn()
      render(<WoodNavigation items={mockNavItems} onItemClick={onItemClick} />)

      const aboutLink = screen.getByText('About')
      await userEvent.click(aboutLink)

      expect(onItemClick).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'about',
          label: 'About',
        })
      )
    })

    it('should not call handlers when disabled item is clicked', async () => {
      const onNavigate = vi.fn()
      const items: NavItem[] = [{ id: 'disabled', label: 'Disabled', href: '/disabled', disabled: true }]

      render(<WoodNavigation items={items} onNavigate={onNavigate} />)

      const disabledLink = screen.getByText('Disabled')
      await userEvent.click(disabledLink)

      expect(onNavigate).not.toHaveBeenCalled()
    })
  })

  // ==========================================================================
  // KEYBOARD NAVIGATION TESTS
  // ==========================================================================

  describe('Keyboard Navigation', () => {
    it('should activate item on Enter key', async () => {
      const onNavigate = vi.fn()
      render(<WoodNavigation items={mockNavItems} onNavigate={onNavigate} />)

      const homeLink = screen.getByText('Home')
      homeLink.focus()
      await userEvent.keyboard('{Enter}')

      expect(onNavigate).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'home',
        })
      )
    })

    it('should activate item on Space key', async () => {
      const onNavigate = vi.fn()
      render(<WoodNavigation items={mockNavItems} onNavigate={onNavigate} />)

      const homeLink = screen.getByText('Home')
      homeLink.focus()
      await userEvent.keyboard(' ')

      expect(onNavigate).toHaveBeenCalledWith(
        expect.objectContaining({
          id: 'home',
        })
      )
    })

    it('should be focusable', () => {
      render(<WoodNavigation items={mockNavItems} />)

      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveAttribute('tabIndex', '0')
    })

    it('should not be focusable when disabled', () => {
      const items: NavItem[] = [{ id: 'disabled', label: 'Disabled', href: '/disabled', disabled: true }]
      render(<WoodNavigation items={items} />)

      const disabledLink = screen.getByText('Disabled')
      expect(disabledLink).toHaveAttribute('tabIndex', '-1')
    })
  })

  // ==========================================================================
  // ACCESSIBILITY TESTS
  // ==========================================================================

  describe('Accessibility', () => {
    it('should have role="navigation"', () => {
      render(<WoodNavigation />)

      expect(screen.getByRole('navigation')).toBeInTheDocument()
    })

    it('should have aria-label', () => {
      render(<WoodNavigation brand="Test" />)

      expect(screen.getByRole('navigation')).toHaveAttribute('aria-label', 'Test')
    })

    it('should have menubar role for desktop menu', () => {
      render(<WoodNavigation items={mockNavItems} />)

      const desktopMenu = screen.getByRole('menubar')
      expect(desktopMenu).toBeInTheDocument()
    })

    it('should have menuitem role for navigation items', () => {
      render(<WoodNavigation items={mockNavItems} />)

      const homeLink = screen.getByText('Home')
      expect(homeLink).toHaveAttribute('role', 'menuitem')
    })

    it('should have aria-current="page" for active item', () => {
      const items: NavItem[] = [
        { id: 'home', label: 'Home', href: '/', active: true },
        { id: 'about', label: 'About', href: '/about' },
      ]

      render(<WoodNavigation items={items} />)

      expect(screen.getByText('Home')).toHaveAttribute('aria-current', 'page')
    })

    it('should have aria-disabled for disabled items', () => {
      const items: NavItem[] = [
        { id: 'disabled', label: 'Disabled', href: '/disabled', disabled: true },
      ]

      render(<WoodNavigation items={items} />)

      expect(screen.getByText('Disabled')).toHaveAttribute('aria-disabled', 'true')
    })

    it('should have aria-expanded on mobile toggle', () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false')
    })

    it('should have aria-controls on mobile toggle', () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      expect(toggleButton).toHaveAttribute('aria-controls', 'mobile-menu')
    })

    it('should have aria-hidden on mobile menu when closed', () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'true')
    })

    it('should have aria-hidden="false" on mobile menu when open', async () => {
      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'false')
    })

    it('should have aria-label on badge', () => {
      const items: NavItem[] = [{ id: 'inbox', label: 'Inbox', href: '/inbox', badge: 3 }]

      render(<WoodNavigation items={items} />)

      const badge = screen.getByText('3')
      expect(badge).toHaveAttribute('aria-label', '3 notifications')
    })

    it('should have aria-haspopup for items with submenu', () => {
      render(<WoodNavigation items={mockNavItemsWithSubmenu} />)

      const productsLink = screen.getByText('Products')
      expect(productsLink).toHaveAttribute('aria-haspopup', 'true')
    })

    it('should have aria-label on submenu', () => {
      render(<WoodNavigation items={mockNavItemsWithSubmenu} />)

      const submenu = screen.getByRole('menu', { name: 'Products submenu' })
      expect(submenu).toBeInTheDocument()
    })

    it('should have role="none" on menu items container', () => {
      render(<WoodNavigation items={mockNavItems} />)

      const menuItem = screen.getByText('Home').closest('.wood-nav__menu-item')
      expect(menuItem).toHaveAttribute('role', 'none')
    })
  })

  // ==========================================================================
  // DISABLED STATE TESTS
  // ==========================================================================

  describe('Disabled State', () => {
    it('should apply disabled class to disabled items', () => {
      const items: NavItem[] = [
        { id: 'disabled', label: 'Disabled', href: '/disabled', disabled: true },
      ]

      render(<WoodNavigation items={items} />)

      expect(screen.getByText('Disabled')).toHaveClass('wood-nav__item--disabled')
    })

    it('should not be clickable when disabled', async () => {
      const onNavigate = vi.fn()
      const items: NavItem[] = [
        { id: 'disabled', label: 'Disabled', href: '/disabled', disabled: true },
      ]

      render(<WoodNavigation items={items} onNavigate={onNavigate} />)

      await userEvent.click(screen.getByText('Disabled'))

      expect(onNavigate).not.toHaveBeenCalled()
    })

    it('should not be keyboard accessible when disabled', async () => {
      const onNavigate = vi.fn()
      const items: NavItem[] = [
        { id: 'disabled', label: 'Disabled', href: '/disabled', disabled: true },
      ]

      render(<WoodNavigation items={items} onNavigate={onNavigate} />)

      const disabledLink = screen.getByText('Disabled')
      disabledLink.focus()
      await userEvent.keyboard('{Enter}')

      expect(onNavigate).not.toHaveBeenCalled()
    })
  })

  // ==========================================================================
  // ACTIONS TESTS
  // ==========================================================================

  describe('Actions', () => {
    it('should render actions in desktop area', () => {
      const actions = <button data-testid="action-button">Get Started</button>
      render(<WoodNavigation actions={actions} />)

      expect(screen.getByTestId('action-button')).toBeInTheDocument()
    })

    it('should render actions in mobile menu', async () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })

      const actions = <button data-testid="action-button">Get Started</button>
      render(<WoodNavigation items={mockNavItems} actions={actions} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      expect(screen.getByTestId('action-button')).toBeInTheDocument()
    })
  })

  // ==========================================================================
  // RESPONSIVE BEHAVIOR TESTS
  // ==========================================================================

  describe('Responsive Behavior', () => {
    it('should hide mobile menu on desktop', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      })

      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
      expect(mobileMenu).toHaveAttribute('aria-hidden', 'true')
    })

    it('should close mobile menu when resizing to desktop', async () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 375,
      })

      render(<WoodNavigation items={mockNavItems} withMobileMenu />)

      const toggleButton = screen.getByLabelText('Toggle menu')
      await userEvent.click(toggleButton)

      // Resize to desktop
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      })
      fireEvent.resize(window)

      await waitFor(() => {
        const mobileMenu = screen.getByRole('menu', { name: 'Mobile navigation menu' })
        expect(mobileMenu).toHaveAttribute('aria-hidden', 'true')
      })
    })
  })

  // ==========================================================================
  // CHILDREN TESTS
  // ==========================================================================

  describe('Children', () => {
    it('should render children', () => {
      render(
        <WoodNavigation>
          <div data-testid="child-content">Child Content</div>
        </WoodNavigation>
      )

      expect(screen.getByTestId('child-content')).toBeInTheDocument()
    })
  })
})
