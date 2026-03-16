/**
 * WoodNavigation Stories
 *
 * Storybook stories for the WoodNavigation component demonstrating:
 * - Different wood species and finishes
 * - Orientation variants
 * - Sticky behavior
 * - Mobile menu
 * - Active states
 * - Submenus
 * - Badges and icons
 * - Custom actions
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 */

import type { Meta, StoryObj } from '@storybook/react'
import { WoodNavigation } from './WoodNavigation'
import type { NavItem } from './WoodNavigation.types'

/**
 * WoodNavigation is a responsive navigation bar component with authentic wood textures.
 *
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity
 * - Horizontal and vertical orientations
 * - Sticky positioning with scroll detection
 * - Mobile-first responsive design
 * - Accessible (ARIA, keyboard navigation)
 * - Submenu support
 * - Badge notifications
 */
const meta = {
  title: 'Components/WoodNavigation',
  component: WoodNavigation,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    // Wood properties
    species: {
      control: 'select',
      options: ['oak', 'walnut', 'cherry', 'mahogany'],
      description: 'Wood species type',
    },
    finish: {
      control: 'select',
      options: ['natural', 'matte', 'satin', 'gloss'],
      description: 'Wood finish type',
    },
    grainIntensity: {
      control: 'select',
      options: ['low', 'medium', 'high'],
      description: 'Grain pattern intensity',
    },

    // Navigation properties
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Layout orientation',
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'sidebar', 'tabs'],
      description: 'Navigation variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant',
    },

    // Positioning
    sticky: {
      control: 'boolean',
      description: 'Enable sticky positioning',
    },
    transparent: {
      control: 'boolean',
      description: 'Transparent background',
    },

    // Mobile
    withMobileMenu: {
      control: 'boolean',
      description: 'Enable mobile menu',
    },
    mobileBreakpoint: {
      control: 'number',
      description: 'Mobile menu breakpoint in pixels',
    },
  },
} satisfies Meta<typeof WoodNavigation>

export default meta
type Story = StoryObj<typeof meta>

// Sample navigation items
const defaultItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'contact', label: 'Contact', href: '/contact' },
]

const itemsWithIcons: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
    ),
  },
]

const itemsWithBadges: NavItem[] = [
  { id: 'inbox', label: 'Inbox', href: '/inbox', badge: 5 },
  { id: 'notifications', label: 'Notifications', href: '/notifications', badge: 'New' },
  { id: 'messages', label: 'Messages', href: '/messages', badge: 12 },
]

const itemsWithSubmenu: NavItem[] = [
  {
    id: 'products',
    label: 'Products',
    href: '/products',
    children: [
      { id: 'product-a', label: 'Product A', href: '/products/a' },
      { id: 'product-b', label: 'Product B', href: '/products/b' },
      { id: 'product-c', label: 'Product C', href: '/products/c' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    href: '/services',
    children: [
      { id: 'service-a', label: 'Consulting', href: '/services/consulting' },
      { id: 'service-b', label: 'Support', href: '/services/support' },
    ],
  },
  { id: 'about', label: 'About', href: '/about' },
]

const itemsWithActive: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', active: true },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'about', label: 'About', href: '/about' },
]

/**
 * Default story with Oak wood and basic navigation
 */
export const Default: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    brand: 'Vanguard',
    logo: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
        <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M16 8v16M8 16h16" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    items: defaultItems,
    actions: (
      <button
        style={{
          padding: '0.5rem 1rem',
          borderRadius: '0.375rem',
          border: 'none',
          backgroundColor: '#3b82f6',
          color: 'white',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Get Started
      </button>
    ),
  },
}

/**
 * Walnut wood with satin finish
 */
export const Walnut: Story = {
  args: {
    species: 'walnut',
    finish: 'satin',
    brand: 'Premium',
    items: defaultItems,
  },
}

/**
 * Cherry wood with gloss finish
 */
export const Cherry: Story = {
  args: {
    species: 'cherry',
    finish: 'gloss',
    brand: 'Elegant',
    items: defaultItems,
  },
}

/**
 * Mahogany wood with matte finish
 */
export const Mahogany: Story = {
  args: {
    species: 'mahogany',
    finish: 'matte',
    brand: 'Classic',
    items: defaultItems,
  },
}

/**
 * Sticky navigation that stays at top when scrolling
 */
export const Sticky: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    brand: 'Sticky Nav',
    items: defaultItems,
    sticky: true,
  },
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: '200vh' }}>
        <Story />
        <div style={{ padding: '2rem' }}>
          <h2>Scroll to see sticky navigation</h2>
          <p>
            The navigation bar will stay at the top of the viewport when you scroll down,
            making it easy to access navigation from anywhere on the page.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            nostrud exercitation ullamco laboris.
          </p>
        </div>
      </div>
    ),
  ],
}

/**
 * Navigation with icons
 */
export const WithIcons: Story = {
  args: {
    species: 'walnut',
    finish: 'satin',
    brand: 'IconNav',
    items: itemsWithIcons,
  },
}

/**
 * Navigation with badges
 */
export const WithBadges: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    brand: 'Notifications',
    items: itemsWithBadges,
  },
}

/**
 * Navigation with submenu dropdowns
 */
export const WithSubmenu: Story = {
  args: {
    species: 'cherry',
    finish: 'satin',
    brand: 'Dropdown',
    items: itemsWithSubmenu,
  },
}

/**
 * Navigation with active item
 */
export const WithActiveItem: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    brand: 'Active',
    items: itemsWithActive,
  },
}

/**
 * Vertical sidebar navigation
 */
export const Vertical: Story = {
  args: {
    species: 'walnut',
    finish: 'matte',
    brand: 'Sidebar',
    items: defaultItems,
    orientation: 'vertical',
    variant: 'sidebar',
  },
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', height: '100vh' }}>
        <div style={{ width: '250px' }}>
          <Story />
        </div>
        <div style={{ flex: 1, padding: '2rem' }}>
          <h2>Main Content</h2>
          <p>The navigation is displayed as a vertical sidebar.</p>
        </div>
      </div>
    ),
  ],
}

/**
 * Primary variant with blue active state
 */
export const Primary: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    brand: 'Primary',
    items: itemsWithActive,
    variant: 'primary',
  },
}

/**
 * Small size navigation
 */
export const SmallSize: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    brand: 'Compact',
    items: defaultItems,
    size: 'sm',
  },
}

/**
 * Large size navigation
 */
export const LargeSize: Story = {
  args: {
    species: 'walnut',
    finish: 'satin',
    brand: 'Expanded',
    items: defaultItems,
    size: 'lg',
  },
}

/**
 * Navigation without brand (logo only)
 */
export const LogoOnly: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    logo: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
        <rect width="40" height="40" rx="8" fill="currentColor" opacity="0.2" />
        <path d="M20 10l10 20H10L20 10z" fill="currentColor" />
      </svg>
    ),
    items: defaultItems,
  },
}

/**
 * Navigation without logo (brand text only)
 */
export const BrandOnly: Story = {
  args: {
    species: 'cherry',
    finish: 'natural',
    brand: 'TextBrand',
    items: defaultItems,
  },
}

/**
 * Navigation with high grain intensity
 */
export const HighGrain: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    grainIntensity: 'high',
    brand: 'Textured',
    items: defaultItems,
  },
}

/**
 * Navigation with custom mobile breakpoint
 */
export const CustomBreakpoint: Story = {
  args: {
    species: 'walnut',
    finish: 'natural',
    brand: 'Responsive',
    items: defaultItems,
    mobileBreakpoint: 1024,
  },
}
