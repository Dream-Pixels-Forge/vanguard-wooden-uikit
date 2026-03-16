/**
 * WoodCard Component Type Definitions
 *
 * Type definitions for the WoodCard component and its sub-components.
 * Supports slot-based composition with header, content, footer, actions, and media slots.
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 */

import { ReactNode, HTMLAttributes } from 'react'
import type {
  WoodSpecies,
  WoodFinish,
  GrainIntensity,
  ElevationLevel,
  SizeVariant,
} from '@/types/core'
import type { WoodComponentBaseProps } from '@/types/components'

/**
 * Card slot configuration
 *
 * Defines the content slots available in a WoodCard component.
 * These slots can be used as props or as sub-components.
 *
 * @example
 * ```tsx
 * // Using props
 * <WoodCard
 *   header={<h3>Title</h3>}
 *   content={<p>Content</p>}
 *   footer={<Button>Action</Button>}
 * />
 *
 * // Using sub-components
 * <WoodCard>
 *   <WoodCard.Header><h3>Title</h3></WoodCard.Header>
 *   <WoodCard.Content><p>Content</p></WoodCard.Content>
 *   <WoodCard.Footer><Button>Action</Button></WoodCard.Footer>
 * </WoodCard>
 * ```
 */
export interface CardSlotProps {
  /** Header content (title, subtitle, etc.) */
  header?: ReactNode
  /** Main content area */
  content?: ReactNode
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
 * Props for WoodCard sub-components (Header, Content, Footer, etc.)
 */
export interface WoodCardSlotComponentProps extends HTMLAttributes<HTMLDivElement> {
  /** Slot content */
  children?: ReactNode
}

/**
 * Wood Card Props
 *
 * Props for the WoodCard component - a versatile card container with wood styling
 * and slot-based composition pattern.
 *
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity
 * - 4 elevation levels: none, low, medium, high
 * - Hoverable and clickable states
 * - Slot-based composition (header, content, footer, actions, media, avatar)
 * - Sub-component pattern for flexible layouts
 * - Full accessibility support
 *
 * @example
 * ```tsx
 * // Basic usage
 * <WoodCard species="walnut" elevation="medium">
 *   <h3>Card Title</h3>
 *   <p>Card content</p>
 * </WoodCard>
 *
 * // With slots
 * <WoodCard
 *   species="cherry"
 *   elevation="high"
 *   hoverable
 *   header={<h3>Card Title</h3>}
 *   content={<p>Card content</p>}
 *   footer={<Button>Action</Button>}
 * />
 *
 * // With sub-components
 * <WoodCard species="oak" clickable onClick={handleClick}>
 *   <WoodCard.Media>
 *     <img src="/image.jpg" alt="Card media" />
 *   </WoodCard.Media>
 *   <WoodCard.Header>
 *     <h3>Card Title</h3>
 *     <p>Subtitle</p>
 *   </WoodCard.Header>
 *   <WoodCard.Content>
 *     <p>Main content goes here</p>
 *   </WoodCard.Content>
 *   <WoodCard.Actions>
 *     <Button>Primary</Button>
 *     <Button variant="ghost">Secondary</Button>
 *   </WoodCard.Actions>
 * </WoodCard>
 *
 * // With avatar
 * <WoodCard
 *   avatar={<Avatar src="/avatar.jpg" />}
 *   header={<h3>User Profile</h3>}
 *   content={<p>User bio and details</p>}
 * />
 * ```
 */
export interface WoodCardProps
  extends WoodComponentBaseProps,
    HTMLAttributes<HTMLDivElement>,
    CardSlotProps {
  /** Wood species type */
  species?: WoodSpecies

  /** Wood finish type */
  finish?: WoodFinish

  /** Grain pattern intensity */
  grainIntensity?: GrainIntensity

  /** Card size variant */
  size?: SizeVariant

  /** Elevation/shadow level */
  elevation?: ElevationLevel

  /** Card is hoverable (shows hover effect) */
  hoverable?: boolean

  /** Card is clickable (acts like a button) */
  clickable?: boolean

  /** Card is selected/active */
  selected?: boolean

  /** Card is disabled */
  disabled?: boolean

  /** Show divider between slots */
  showDividers?: boolean

  /** Compact mode (reduced padding) */
  compact?: boolean

  /** Card orientation */
  orientation?: 'vertical' | 'horizontal'

  /** On click handler */
  onClick?: () => void

  /** On hover start handler */
  onMouseEnter?: () => void

  /** On hover end handler */
  onMouseLeave?: () => void

  /** Children content (alternative to content slot) */
  children?: ReactNode
}

/**
 * WoodCard Component Type
 *
 * The WoodCard component with attached sub-components.
 */
export interface WoodCardComponent {
  /** Main Card component */
  (props: WoodCardProps): JSX.Element

  /** Header sub-component */
  Header: React.FC<WoodCardSlotComponentProps>

  /** Content sub-component */
  Content: React.FC<WoodCardSlotComponentProps>

  /** Footer sub-component */
  Footer: React.FC<WoodCardSlotComponentProps>

  /** Actions sub-component */
  Actions: React.FC<WoodCardSlotComponentProps>

  /** Media sub-component */
  Media: React.FC<WoodCardSlotComponentProps>

  /** Display name for debugging */
  displayName: string
}
