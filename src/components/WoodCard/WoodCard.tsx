/**
 * WoodCard Component
 *
 * Versatile card component with authentic wood textures and slot-based composition.
 * Supports header, content, footer, actions, media, and avatar slots.
 *
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity
 * - 4 elevation levels: none, low, medium, high
 * - Hoverable and clickable states
 * - Slot-based composition pattern
 * - Sub-components for flexible layouts
 * - Full accessibility support (keyboard navigation, ARIA)
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 */

import React, { forwardRef } from 'react'
import clsx from 'clsx'
import { WoodPanel } from '../WoodPanel'
import type { WoodCardProps, WoodCardSlotComponentProps } from './WoodCard.types'
import type { WoodCardComponent } from './WoodCard.types'

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

/**
 * CardHeader Sub-component
 *
 * Header slot for card titles, subtitles, and metadata.
 *
 * @example
 * ```tsx
 * <WoodCard.Header>
 *   <h3>Card Title</h3>
 *   <p>Subtitle or metadata</p>
 * </WoodCard.Header>
 * ```
 */
const CardHeader = forwardRef<HTMLDivElement, WoodCardSlotComponentProps>(
  function CardHeader({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('wood-card__header', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CardHeader.displayName = 'WoodCard.Header'

/**
 * CardContent Sub-component
 *
 * Main content area for card body text and primary content.
 *
 * @example
 * ```tsx
 * <WoodCard.Content>
 *   <p>Main content goes here</p>
 * </WoodCard.Content>
 * ```
 */
const CardContent = forwardRef<HTMLDivElement, WoodCardSlotComponentProps>(
  function CardContent({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('wood-card__content', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CardContent.displayName = 'WoodCard.Content'

/**
 * CardFooter Sub-component
 *
 * Footer slot for supplementary information and actions.
 *
 * @example
 * ```tsx
 * <WoodCard.Footer>
 *   <p>Footer text</p>
 *   <WoodCard.Actions>
 *     <Button>Action</Button>
 *   </WoodCard.Actions>
 * </WoodCard.Footer>
 * ```
 */
const CardFooter = forwardRef<HTMLDivElement, WoodCardSlotComponentProps>(
  function CardFooter({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('wood-card__footer', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CardFooter.displayName = 'WoodCard.Footer'

/**
 * CardActions Sub-component
 *
 * Actions slot for buttons and interactive elements.
 * Typically used within the footer slot.
 *
 * @example
 * ```tsx
 * <WoodCard.Actions>
 *   <Button variant="primary">Primary</Button>
 *   <Button variant="ghost">Secondary</Button>
 * </WoodCard.Actions>
 * ```
 */
const CardActions = forwardRef<HTMLDivElement, WoodCardSlotComponentProps>(
  function CardActions({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('wood-card__actions', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CardActions.displayName = 'WoodCard.Actions'

/**
 * CardMedia Sub-component
 *
 * Media slot for images, videos, or other visual content.
 * Supports top, bottom, and side media placements.
 *
 * @example
 * ```tsx
 * <WoodCard.Media>
 *   <img src="/image.jpg" alt="Card media" />
 * </WoodCard.Media>
 * ```
 */
const CardMedia = forwardRef<HTMLDivElement, WoodCardSlotComponentProps>(
  function CardMedia({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={clsx('wood-card__media', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CardMedia.displayName = 'WoodCard.Media'

// ============================================================================
// MAIN COMPONENT
// ============================================================================

/**
 * WoodCard Component
 *
 * Main card component with wood texture and slot support.
 * Composes WoodPanel for base texture and styling.
 */
export const WoodCard = forwardRef<HTMLDivElement, WoodCardProps>(
  function WoodCard(props, ref) {
    const {
      // Wood properties
      species = 'oak',
      finish = 'natural',
      grainIntensity = 'medium',

      // Card properties
      elevation = 'medium',
      size = 'md',
      hoverable = false,
      clickable = false,
      selected = false,
      disabled = false,
      showDividers = false,
      compact = false,
      orientation = 'vertical',

      // Slots (props-based)
      header,
      content,
      footer,
      actions,
      media,
      avatar,
      badge,

      // Children (alternative to content slot)
      children,

      // Styling
      className,
      style,

      // Event handlers
      onClick,
      onMouseEnter,
      onMouseLeave,

      // HTML attributes
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'data-testid': dataTestId,
      ...rest
    } = props

    // Determine if card is interactive
    const isClickable = clickable || !!onClick
    const isInteractive = isClickable || hoverable

    // Build class names
    const classes = clsx(
      // Base class
      'wood-card',

      // Elevation modifier
      `wood-card--elevation-${elevation}`,

      // Size modifier
      `wood-card--size-${size}`,

      // Orientation modifier
      `wood-card--orientation-${orientation}`,

      // State classes
      {
        'wood-card--hoverable': hoverable,
        'wood-card--clickable': isClickable,
        'wood-card--selected': selected,
        'wood-card--disabled': disabled,
        'wood-card--compact': compact,
        'wood-card--dividers': showDividers,
        'wood-card--has-media': !!media,
        'wood-card--has-avatar': !!avatar,
        'wood-card--has-badge': !!badge,
        'wood-card--has-header': !!header,
        'wood-card--has-footer': !!(footer || actions),
      },

      // Custom className
      className
    )

    return (
      <WoodPanel
        species={species}
        finish={finish}
        grainIntensity={grainIntensity}
        className={classes}
        style={style}
        ref={ref}
        onClick={isClickable ? onClick : undefined}
        onMouseEnter={isInteractive ? onMouseEnter : undefined}
        onMouseLeave={isInteractive ? onMouseLeave : undefined}
        role={isClickable ? 'button' : undefined}
        tabIndex={isClickable ? 0 : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        aria-disabled={disabled ? true : undefined}
        data-testid={dataTestId}
        {...rest}
      >
        {/* Avatar slot */}
        {avatar && (
          <div className="wood-card__avatar-wrapper">
            <div className="wood-card__avatar">{avatar}</div>
          </div>
        )}

        {/* Badge slot */}
        {badge && <div className="wood-card__badge">{badge}</div>}

        {/* Media slot (top) */}
        {media && (
          <CardMedia className="wood-card__media--top">
            {media}
          </CardMedia>
        )}

        {/* Header slot */}
        {header && <CardHeader>{header}</CardHeader>}

        {/* Content slot or children */}
        {children && <CardContent>{children}</CardContent>}
        {content && <CardContent>{content}</CardContent>}

        {/* Footer and Actions slots */}
        {(footer || actions) && (
          <CardFooter>
            {footer}
            {actions && <CardActions>{actions}</CardActions>}
          </CardFooter>
        )}
      </WoodPanel>
    )
  }
) as unknown as WoodCardComponent

// ============================================================================
// ATTACH SUB-COMPONENTS
// ============================================================================

WoodCard.Header = CardHeader
WoodCard.Content = CardContent
WoodCard.Footer = CardFooter
WoodCard.Actions = CardActions
WoodCard.Media = CardMedia

WoodCard.displayName = 'WoodCard'

// ============================================================================
// STYLE IMPORT
// ============================================================================

import './WoodCard.styles.css'
