/**
 * Component Props Type Definitions for Vanguard Wooden UI Kit
 * 
 * This module defines TypeScript interfaces for all component props,
 * including HTML attribute extensions and polymorphic component support.
 * 
 * @module types/components
 */

import { HTMLAttributes, ButtonHTMLAttributes, ReactNode, ElementType, CSSProperties } from 'react'
import { WoodSpecies, WoodFinish, GrainIntensity, ElevationLevel, SizeVariant, ButtonVariant, TextAlignment, Orientation } from './core'
import { WoodSpeciesDefinition } from './theme'

/**
 * Base props for all wood components
 * 
 * Common props shared across all wooden UI components.
 */
export interface WoodComponentBaseProps {
  /** Wood species type */
  species?: WoodSpecies
  /** Wood finish type */
  finish?: WoodFinish
  /** Grain pattern intensity */
  grainIntensity?: GrainIntensity
  /** Elevation/shadow level */
  elevation?: ElevationLevel
  /** Custom CSS class name */
  className?: string
  /** Inline styles */
  style?: CSSProperties
  /** Test ID for testing */
  'data-testid'?: string
}

/**
 * Polymorphic component props
 * 
 * Allows components to render as different HTML elements or custom components.
 */
export interface PolymorphicProps<T extends ElementType = 'div'> {
  /** Element type to render as */
  as?: T
  /** Props passed to the rendered element */
  asProps?: HTMLAttributes<T>
}

/**
 * Wood Panel Props
 * 
 * Props for the WoodPanel component - a container with wood texture background.
 * 
 * @example
 * <WoodPanel species="oak" elevation="medium">
 *   <Content />
 * </WoodPanel>
 */
export interface WoodPanelProps extends WoodComponentBaseProps, PolymorphicProps<'div'>, HTMLAttributes<HTMLDivElement> {
  /** Panel padding size */
  padding?: SizeVariant
  /** Text alignment */
  textAlign?: TextAlignment
  /** Enable wood grain animation */
  animated?: boolean
  /** Border radius preset */
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | string
  /** Show wood texture border */
  showBorder?: boolean
  /** Border width in pixels */
  borderWidth?: number
  /** Children content */
  children?: ReactNode
}

/**
 * Navigation item
 * 
 * Defines a single navigation item with label, icon, and action.
 * 
 * @example
 * const navItem: NavItem = {
 *   id: 'home',
 *   label: 'Home',
 *   icon: <HomeIcon />,
 *   href: '/',
 *   active: true
 * }
 */
export interface NavItem {
  /** Unique identifier */
  id: string
  /** Display label */
  label: string
  /** Optional icon */
  icon?: ReactNode
  /** Navigation href (for link mode) */
  href?: string
  /** Active state */
  active?: boolean
  /** Disabled state */
  disabled?: boolean
  /** onClick handler */
  onClick?: () => void
  /** Badge count */
  badge?: number | string
  /** Tooltip text */
  tooltip?: string
  /** Child navigation items (for nested menus) */
  children?: NavItem[]
}

/**
 * Wood Navigation Props
 * 
 * Props for the WoodNavigation component - navigation menu with wood styling.
 * 
 * @example
 * <WoodNavigation
 *   items={navItems}
 *   orientation="horizontal"
 *   variant="primary"
 * />
 */
export interface WoodNavigationProps extends WoodComponentBaseProps, PolymorphicProps<'nav'>, HTMLAttributes<HTMLElement> {
  /** Navigation items */
  items: NavItem[]
  /** Layout orientation */
  orientation?: Orientation
  /** Navigation variant */
  variant?: 'primary' | 'secondary' | 'sidebar' | 'tabs'
  /** Size variant */
  size?: SizeVariant
  /** Active item ID */
  activeItemId?: string
  /** On item click handler */
  onItemClick?: (item: NavItem) => void
  /** Show item icons */
  showIcons?: boolean
  /** Show tooltips */
  showTooltips?: boolean
  /** Collapsed state (for sidebar) */
  collapsed?: boolean
  /** On collapse toggle handler */
  onCollapseToggle?: () => void
  /** Logo element */
  logo?: ReactNode
  /** Footer content */
  footer?: ReactNode
}

/**
 * Wood Button Props
 * 
 * Props for the WoodButton component - interactive button with wood styling.
 * 
 * @example
 * <WoodButton
 *   variant="primary"
 *   size="lg"
 *   species="walnut"
 *   onClick={handleClick}
 * >
 *   Click Me
 * </WoodButton>
 */
export interface WoodButtonProps extends WoodComponentBaseProps, PolymorphicProps<'button'>, ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant */
  variant?: ButtonVariant
  /** Button size */
  size?: SizeVariant
  /** Loading state */
  loading?: boolean
  /** Loading text */
  loadingText?: string
  /** Left icon */
  leftIcon?: ReactNode
  /** Right icon */
  rightIcon?: ReactNode
  /** Full width button */
  fullWidth?: boolean
  /** Square button (for icons) */
  square?: boolean
  /** Button type */
  type?: 'button' | 'submit' | 'reset'
  /** Form action (for submit type) */
  formAction?: string
  /** Children content */
  children?: ReactNode
}

/**
 * Card slot configuration
 *
 * Defines the content slots available in a WoodCard component.
 * Note: Using 'mainContent' instead of 'content' to avoid conflict with HTMLAttributes.
 *
 * @example
 * const cardSlots: CardSlotProps = {
 *   header: <h3>Card Title</h3>,
 *   mainContent: <p>Card content here</p>,
 *   footer: <Button>Action</Button>
 * }
 */
export interface CardSlotProps {
  /** Header content */
  header?: ReactNode
  /** Main content area - renamed from 'content' to avoid HTMLAttributes conflict */
  mainContent?: ReactNode
  /** Footer content */
  footer?: ReactNode
  /** Actions area (usually buttons) */
  actions?: ReactNode
  /** Media/content image */
  media?: ReactNode
  /** Avatar/thumbnail */
  avatar?: ReactNode
  /** Badge element */
  badge?: ReactNode
}

/**
 * Wood Card Props
 *
 * Props for the WoodCard component - card container with wood styling.
 * Note: Using 'mainContent' instead of 'content' to avoid HTMLAttributes conflict.
 *
 * @example
 * <WoodCard
 *   species="cherry"
 *   elevation="high"
 *   hoverable
 *   onClick={handleCardClick}
 * >
 *   <CardSlot header={<h3>Title</h3>} mainContent={<p>Content</p>} />
 * </WoodCard>
 */
export interface WoodCardProps extends WoodComponentBaseProps, PolymorphicProps<'article'>, Omit<HTMLAttributes<HTMLElement>, 'content'>, CardSlotProps {
  /** Card size variant */
  size?: SizeVariant
  /** Card is hoverable */
  hoverable?: boolean
  /** Card is clickable */
  clickable?: boolean
  /** Card is selected/active */
  selected?: boolean
  /** Card is disabled */
  disabled?: boolean
  /** Show divider between slots */
  showDividers?: boolean
  /** Compact mode */
  compact?: boolean
  /** Card orientation */
  orientation?: 'vertical' | 'horizontal'
  /** On click handler */
  onClick?: () => void
  /** On hover start handler */
  onMouseEnter?: () => void
  /** On hover end handler */
  onMouseLeave?: () => void
}

/**
 * Wood Species Showcase Props
 *
 * Props for the WoodSpeciesShowcase component - displays wood species samples.
 *
 * @example
 * <WoodSpeciesShowcase
 *   species={['oak', 'walnut', 'cherry', 'mahogany']}
 *   onSpeciesSelect={handleSpeciesSelect}
 *   showLabels
 * />
 */
export interface WoodSpeciesShowcaseProps extends WoodComponentBaseProps, PolymorphicProps<'div'>, Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Species to display */
  species?: WoodSpecies[]
  /** Selected species ID */
  selectedSpecies?: WoodSpecies
  /** Show species labels */
  showLabels?: boolean
  /** Show species descriptions */
  showDescriptions?: boolean
  /** Show texture details */
  showTextureDetails?: boolean
  /** Sample size */
  sampleSize?: 'sm' | 'md' | 'lg'
  /** Layout mode */
  layout?: 'grid' | 'list' | 'carousel'
  /** Number of columns (grid mode) */
  columns?: number
  /** On species select handler */
  onSpeciesSelect?: (species: WoodSpecies) => void
  /** Custom species definitions */
  customSpecies?: WoodSpeciesDefinition[]
  /** Enable comparison mode */
  comparisonMode?: boolean
  /** Show grain intensity preview */
  showGrainPreview?: boolean
  /** Title - explicitly typed as ReactNode to allow JSX */
  title?: ReactNode
  /** Children content */
  children?: ReactNode
}

/**
 * Wood Texture Display Props
 * 
 * Props for displaying wood texture samples.
 */
export interface WoodTextureDisplayProps extends WoodComponentBaseProps {
  /** Texture width */
  width?: number | string
  /** Texture height */
  height?: number | string
  /** Show grain pattern */
  showGrain?: boolean
  /** Show color variation */
  showColorVariation?: boolean
  /** Tile texture */
  tile?: boolean
  /** Aspect ratio */
  aspectRatio?: number
}

/**
 * Interactive state
 * 
 * Props related to interactive states.
 */
export interface InteractiveStateProps {
  /** Disabled state */
  disabled?: boolean
  /** Loading state */
  loading?: boolean
  /** Read-only state */
  readOnly?: boolean
  /** Focus state */
  focused?: boolean
  /** Hover state */
  hovered?: boolean
  /** Active/pressed state */
  active?: boolean
}

/**
 * Accessibility props
 * 
 * Common accessibility attributes for wood components.
 */
export interface AccessibilityProps {
  /** ARIA label */
  'aria-label'?: string
  /** ARIA labelled by */
  'aria-labelledby'?: string
  /** ARIA described by */
  'aria-describedby'?: string
  /** ARIA expanded */
  'aria-expanded'?: boolean
  /** ARIA hidden */
  'aria-hidden'?: boolean
  /** ARIA disabled */
  'aria-disabled'?: boolean
  /** ARIA busy */
  'aria-busy'?: boolean
  /** ARIA live region */
  'aria-live'?: 'off' | 'polite' | 'assertive'
  /** Tab index */
  tabIndex?: number
  /** Role */
  role?: string
}

/**
 * Combined component props
 * 
 * Utility type combining common props for components.
 */
export type ComponentProps<T extends WoodComponentBaseProps> = T & 
  InteractiveStateProps & 
  AccessibilityProps &
  PolymorphicProps
