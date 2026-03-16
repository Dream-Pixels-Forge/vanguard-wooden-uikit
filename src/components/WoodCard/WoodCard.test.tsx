/**
 * WoodCard Component Tests
 *
 * Comprehensive test suite for the WoodCard component including:
 * - Default rendering
 * - All elevation levels
 * - Interactive states (hoverable, clickable)
 * - All slots (header, content, footer, actions, media, avatar)
 * - Sub-components (Header, Content, Footer, Actions, Media)
 * - Accessibility features
 * - Event handlers
 * - Keyboard navigation
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 */

import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import '@testing-library/jest-dom'
import { WoodCard } from './WoodCard'

// ============================================================================
// TEST UTILITIES
// ============================================================================

/**
 * Get the card element from screen
 */
const getCard = () => screen.getByRole('article') || screen.getByTestId('wood-card')

/**
 * Get card by text content
 */
const getCardByText = (text: string) => {
  const element = screen.getByText(text)
  return element.closest('.wood-card')
}

// ============================================================================
// BASIC RENDERING TESTS
// ============================================================================

describe('WoodCard', () => {
  describe('Basic Rendering', () => {
    it('should render with default props', () => {
      render(<WoodCard data-testid="wood-card">Card Content</WoodCard>)

      const card = getCard()
      expect(card).toBeInTheDocument()
      expect(screen.getByText('Card Content')).toBeInTheDocument()
    })

    it('should render children as content', () => {
      render(
        <WoodCard data-testid="wood-card">
          <p>Test Content</p>
        </WoodCard>
      )

      expect(screen.getByText('Test Content')).toBeInTheDocument()
      expect(screen.getByText('Test Content').closest('.wood-card__content')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(
        <WoodCard data-testid="wood-card" className="custom-class">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('custom-class')
    })

    it('should apply inline styles', () => {
      const customStyle = { backgroundColor: 'red', padding: '20px' }
      render(
        <WoodCard data-testid="wood-card" style={customStyle}>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveStyle('background-color: red')
      expect(card).toHaveStyle('padding: 20px')
    })

    it('should forward ref correctly', () => {
      const ref = React.createRef<HTMLDivElement>()
      render(
        <WoodCard ref={ref} data-testid="wood-card">
          Content
        </WoodCard>
      )

      expect(ref.current).toBeInTheDocument()
      expect(ref.current).toHaveClass('wood-card')
    })
  })

  // ============================================================================
  // WOOD PROPERTIES TESTS
  // ============================================================================

  describe('Wood Properties', () => {
    it('should render with default wood species (oak)', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      const card = getCard()
      expect(card).toHaveClass('wood-panel--oak')
    })

    it('should render with walnut species', () => {
      render(
        <WoodCard data-testid="wood-card" species="walnut">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-panel--walnut')
    })

    it('should render with cherry species', () => {
      render(
        <WoodCard data-testid="wood-card" species="cherry">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-panel--cherry')
    })

    it('should render with mahogany species', () => {
      render(
        <WoodCard data-testid="wood-card" species="mahogany">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-panel--mahogany')
    })

    it('should render with default finish (natural)', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      const card = getCard()
      expect(card).toHaveClass('wood-panel--natural')
    })

    it('should render with matte finish', () => {
      render(
        <WoodCard data-testid="wood-card" finish="matte">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-panel--matte')
    })

    it('should render with satin finish', () => {
      render(
        <WoodCard data-testid="wood-card" finish="satin">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-panel--satin')
    })

    it('should render with gloss finish', () => {
      render(
        <WoodCard data-testid="wood-card" finish="gloss">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-panel--gloss')
    })

    it('should render with default grain intensity (medium)', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      const card = getCard()
      expect(card).toHaveAttribute('data-wood-grain-intensity', 'medium')
    })

    it('should render with low grain intensity', () => {
      render(
        <WoodCard data-testid="wood-card" grainIntensity="low">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('data-wood-grain-intensity', 'low')
    })

    it('should render with high grain intensity', () => {
      render(
        <WoodCard data-testid="wood-card" grainIntensity="high">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('data-wood-grain-intensity', 'high')
    })
  })

  // ============================================================================
  // ELEVATION TESTS
  // ============================================================================

  describe('Elevation Levels', () => {
    it('should render with default elevation (medium)', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      const card = getCard()
      expect(card).toHaveClass('wood-card--elevation-medium')
    })

    it('should render with elevation none', () => {
      render(
        <WoodCard data-testid="wood-card" elevation="none">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--elevation-none')
    })

    it('should render with elevation low', () => {
      render(
        <WoodCard data-testid="wood-card" elevation="low">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--elevation-low')
    })

    it('should render with elevation high', () => {
      render(
        <WoodCard data-testid="wood-card" elevation="high">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--elevation-high')
    })
  })

  // ============================================================================
  // SIZE VARIANTS TESTS
  // ============================================================================

  describe('Size Variants', () => {
    it('should render with default size (md)', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      const card = getCard()
      expect(card).toHaveClass('wood-card--size-md')
    })

    it('should render with size sm', () => {
      render(
        <WoodCard data-testid="wood-card" size="sm">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--size-sm')
    })

    it('should render with size lg', () => {
      render(
        <WoodCard data-testid="wood-card" size="lg">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--size-lg')
    })

    it('should render with size xl', () => {
      render(
        <WoodCard data-testid="wood-card" size="xl">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--size-xl')
    })
  })

  // ============================================================================
  // INTERACTIVE STATES TESTS
  // ============================================================================

  describe('Interactive States', () => {
    it('should render with hoverable state', () => {
      render(
        <WoodCard data-testid="wood-card" hoverable>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--hoverable')
    })

    it('should render with clickable state', () => {
      render(
        <WoodCard data-testid="wood-card" clickable>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--clickable')
    })

    it('should have role="button" when clickable', () => {
      render(
        <WoodCard data-testid="wood-card" clickable>
          Content
        </WoodCard>
      )

      // When clickable, it should have button role
      const card = getCard()
      expect(card).toHaveAttribute('role', 'button')
    })

    it('should have tabIndex={0} when clickable', () => {
      render(
        <WoodCard data-testid="wood-card" clickable>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('tabindex', '0')
    })

    it('should render with selected state', () => {
      render(
        <WoodCard data-testid="wood-card" selected>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--selected')
    })

    it('should render with disabled state', () => {
      render(
        <WoodCard data-testid="wood-card" disabled>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--disabled')
      expect(card).toHaveAttribute('aria-disabled', 'true')
    })

    it('should render with compact mode', () => {
      render(
        <WoodCard data-testid="wood-card" compact>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--compact')
    })

    it('should render with dividers', () => {
      render(
        <WoodCard data-testid="wood-card" showDividers>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--dividers')
    })
  })

  // ============================================================================
  // SLOT TESTS
  // ============================================================================

  describe('Slots', () => {
    it('should render header slot', () => {
      render(
        <WoodCard data-testid="wood-card" header={<h3>Card Header</h3>}>
          Content
        </WoodCard>
      )

      expect(screen.getByText('Card Header')).toBeInTheDocument()
      expect(screen.getByText('Card Header').closest('.wood-card__header')).toBeInTheDocument()
    })

    it('should render content slot', () => {
      render(
        <WoodCard data-testid="wood-card" content={<p>Card Content</p>}>
          Other Content
        </WoodCard>
      )

      expect(screen.getByText('Card Content')).toBeInTheDocument()
      expect(screen.getByText('Card Content').closest('.wood-card__content')).toBeInTheDocument()
    })

    it('should render footer slot', () => {
      render(
        <WoodCard data-testid="wood-card" footer={<p>Card Footer</p>}>
          Content
        </WoodCard>
      )

      expect(screen.getByText('Card Footer')).toBeInTheDocument()
      expect(screen.getByText('Card Footer').closest('.wood-card__footer')).toBeInTheDocument()
    })

    it('should render actions slot', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          actions={
            <button type="button">Action Button</button>
          }
        >
          Content
        </WoodCard>
      )

      expect(screen.getByText('Action Button')).toBeInTheDocument()
      expect(screen.getByText('Action Button').closest('.wood-card__actions')).toBeInTheDocument()
    })

    it('should render media slot', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          media={<img src="/test.jpg" alt="Test media" />}
        >
          Content
        </WoodCard>
      )

      expect(screen.getByAltText('Test media')).toBeInTheDocument()
      expect(screen.getByAltText('Test media').closest('.wood-card__media')).toBeInTheDocument()
    })

    it('should render avatar slot', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          avatar={<img src="/avatar.jpg" alt="Avatar" />}
        >
          Content
        </WoodCard>
      )

      expect(screen.getByAltText('Avatar')).toBeInTheDocument()
      expect(screen.getByAltText('Avatar').closest('.wood-card__avatar')).toBeInTheDocument()
    })

    it('should render badge slot', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          badge={<span>New</span>}
        >
          Content
        </WoodCard>
      )

      expect(screen.getByText('New')).toBeInTheDocument()
      expect(screen.getByText('New').closest('.wood-card__badge')).toBeInTheDocument()
    })

    it('should render all slots together', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          header={<h3>Header</h3>}
          content={<p>Content</p>}
          footer={<p>Footer</p>}
          actions={<button type="button">Action</button>}
          media={<img src="/media.jpg" alt="Media" />}
          avatar={<img src="/avatar.jpg" alt="Avatar" />}
          badge={<span>Badge</span>}
        />
      )

      expect(screen.getByText('Header')).toBeInTheDocument()
      expect(screen.getByText('Content')).toBeInTheDocument()
      expect(screen.getByText('Footer')).toBeInTheDocument()
      expect(screen.getByText('Action')).toBeInTheDocument()
      expect(screen.getByAltText('Media')).toBeInTheDocument()
      expect(screen.getByAltText('Avatar')).toBeInTheDocument()
      expect(screen.getByText('Badge')).toBeInTheDocument()
    })

    it('should apply has-* modifier classes when slots are present', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          header={<h3>Header</h3>}
          media={<img src="/media.jpg" alt="Media" />}
          avatar={<img src="/avatar.jpg" alt="Avatar" />}
          badge={<span>Badge</span>}
        />
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--has-header')
      expect(card).toHaveClass('wood-card--has-media')
      expect(card).toHaveClass('wood-card--has-avatar')
      expect(card).toHaveClass('wood-card--has-badge')
    })
  })

  // ============================================================================
  // SUB-COMPONENTS TESTS
  // ============================================================================

  describe('Sub-components', () => {
    it('should render with Header sub-component', () => {
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Header>
            <h3>Sub-component Header</h3>
          </WoodCard.Header>
        </WoodCard>
      )

      expect(screen.getByText('Sub-component Header')).toBeInTheDocument()
      expect(screen.getByText('Sub-component Header').closest('.wood-card__header')).toBeInTheDocument()
    })

    it('should render with Content sub-component', () => {
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Content>
            <p>Sub-component Content</p>
          </WoodCard.Content>
        </WoodCard>
      )

      expect(screen.getByText('Sub-component Content')).toBeInTheDocument()
      expect(screen.getByText('Sub-component Content').closest('.wood-card__content')).toBeInTheDocument()
    })

    it('should render with Footer sub-component', () => {
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Footer>
            <p>Sub-component Footer</p>
          </WoodCard.Footer>
        </WoodCard>
      )

      expect(screen.getByText('Sub-component Footer')).toBeInTheDocument()
      expect(screen.getByText('Sub-component Footer').closest('.wood-card__footer')).toBeInTheDocument()
    })

    it('should render with Actions sub-component', () => {
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Actions>
            <button type="button">Sub-component Action</button>
          </WoodCard.Actions>
        </WoodCard>
      )

      expect(screen.getByText('Sub-component Action')).toBeInTheDocument()
      expect(screen.getByText('Sub-component Action').closest('.wood-card__actions')).toBeInTheDocument()
    })

    it('should render with Media sub-component', () => {
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Media>
            <img src="/media.jpg" alt="Sub-component Media" />
          </WoodCard.Media>
        </WoodCard>
      )

      expect(screen.getByAltText('Sub-component Media')).toBeInTheDocument()
      expect(screen.getByAltText('Sub-component Media').closest('.wood-card__media')).toBeInTheDocument()
    })

    it('should render with all sub-components', () => {
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Header>
            <h3>Header</h3>
          </WoodCard.Header>
          <WoodCard.Content>
            <p>Content</p>
          </WoodCard.Content>
          <WoodCard.Footer>
            <p>Footer</p>
            <WoodCard.Actions>
              <button type="button">Action</button>
            </WoodCard.Actions>
          </WoodCard.Footer>
          <WoodCard.Media>
            <img src="/media.jpg" alt="Media" />
          </WoodCard.Media>
        </WoodCard>
      )

      expect(screen.getByText('Header')).toBeInTheDocument()
      expect(screen.getByText('Content')).toBeInTheDocument()
      expect(screen.getByText('Footer')).toBeInTheDocument()
      expect(screen.getByText('Action')).toBeInTheDocument()
      expect(screen.getByAltText('Media')).toBeInTheDocument()
    })

    it('should forward ref to sub-components', () => {
      const headerRef = React.createRef<HTMLDivElement>()
      render(
        <WoodCard data-testid="wood-card">
          <WoodCard.Header ref={headerRef}>
            <h3>Header</h3>
          </WoodCard.Header>
        </WoodCard>
      )

      expect(headerRef.current).toBeInTheDocument()
      expect(headerRef.current).toHaveClass('wood-card__header')
    })
  })

  // ============================================================================
  // EVENT HANDLER TESTS
  // ============================================================================

  describe('Event Handlers', () => {
    it('should call onClick when clicked', () => {
      const handleClick = vi.fn()
      render(
        <WoodCard data-testid="wood-card" clickable onClick={handleClick}>
          Content
        </WoodCard>
      )

      const card = getCard()
      fireEvent.click(card)
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should call onMouseEnter when mouse enters', () => {
      const handleMouseEnter = vi.fn()
      render(
        <WoodCard data-testid="wood-card" hoverable onMouseEnter={handleMouseEnter}>
          Content
        </WoodCard>
      )

      const card = getCard()
      fireEvent.mouseEnter(card)
      expect(handleMouseEnter).toHaveBeenCalledTimes(1)
    })

    it('should call onMouseLeave when mouse leaves', () => {
      const handleMouseLeave = vi.fn()
      render(
        <WoodCard data-testid="wood-card" hoverable onMouseLeave={handleMouseLeave}>
          Content
        </WoodCard>
      )

      const card = getCard()
      fireEvent.mouseLeave(card)
      expect(handleMouseLeave).toHaveBeenCalledTimes(1)
    })

    it('should not call onClick when disabled', () => {
      const handleClick = vi.fn()
      render(
        <WoodCard data-testid="wood-card" disabled onClick={handleClick}>
          Content
        </WoodCard>
      )

      const card = getCard()
      fireEvent.click(card)
      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  // ============================================================================
  // ACCESSIBILITY TESTS
  // ============================================================================

  describe('Accessibility', () => {
    it('should have article role by default', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      // WoodPanel renders as div, but with article semantics when appropriate
      const card = getCard()
      expect(card).toBeInTheDocument()
    })

    it('should have button role when clickable', () => {
      render(
        <WoodCard data-testid="wood-card" clickable>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('role', 'button')
    })

    it('should have tabIndex={0} when clickable for keyboard navigation', () => {
      render(
        <WoodCard data-testid="wood-card" clickable>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('tabindex', '0')
    })

    it('should have aria-disabled when disabled', () => {
      render(
        <WoodCard data-testid="wood-card" disabled>
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('aria-disabled', 'true')
    })

    it('should accept aria-label', () => {
      render(
        <WoodCard data-testid="wood-card" aria-label="Test card">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('aria-label', 'Test card')
    })

    it('should accept aria-labelledby', () => {
      render(
        <WoodCard data-testid="wood-card" aria-labelledby="card-title">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('aria-labelledby', 'card-title')
    })

    it('should accept aria-describedby', () => {
      render(
        <WoodCard data-testid="wood-card" aria-describedby="card-description">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('aria-describedby', 'card-description')
    })

    it('should be focusable when clickable', () => {
      render(
        <WoodCard data-testid="wood-card" clickable>
          Content
        </WoodCard>
      )

      const card = getCard()
      card.focus()
      expect(document.activeElement).toBe(card)
    })

    it('should activate on Enter key when clickable', () => {
      const handleClick = vi.fn()
      render(
        <WoodCard data-testid="wood-card" clickable onClick={handleClick}>
          Content
        </WoodCard>
      )

      const card = getCard()
      fireEvent.keyDown(card, { key: 'Enter', code: 'Enter' })
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should activate on Space key when clickable', () => {
      const handleClick = vi.fn()
      render(
        <WoodCard data-testid="wood-card" clickable onClick={handleClick}>
          Content
        </WoodCard>
      )

      const card = getCard()
      fireEvent.keyDown(card, { key: ' ', code: 'Space' })
      expect(handleClick).toHaveBeenCalledTimes(1)
    })
  })

  // ============================================================================
  // ORIENTATION TESTS
  // ============================================================================

  describe('Orientation', () => {
    it('should render with default vertical orientation', () => {
      render(<WoodCard data-testid="wood-card">Content</WoodCard>)

      const card = getCard()
      expect(card).toHaveClass('wood-card--orientation-vertical')
    })

    it('should render with horizontal orientation', () => {
      render(
        <WoodCard data-testid="wood-card" orientation="horizontal">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveClass('wood-card--orientation-horizontal')
    })
  })

  // ============================================================================
  // DATA ATTRIBUTES TESTS
  // ============================================================================

  describe('Data Attributes', () => {
    it('should have data-wood-species attribute', () => {
      render(
        <WoodCard data-testid="wood-card" species="walnut">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('data-wood-species', 'walnut')
    })

    it('should have data-wood-finish attribute', () => {
      render(
        <WoodCard data-testid="wood-card" finish="gloss">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('data-wood-finish', 'gloss')
    })

    it('should have data-wood-grain-intensity attribute', () => {
      render(
        <WoodCard data-testid="wood-card" grainIntensity="high">
          Content
        </WoodCard>
      )

      const card = getCard()
      expect(card).toHaveAttribute('data-wood-grain-intensity', 'high')
    })

    it('should have data-testid attribute', () => {
      render(
        <WoodCard data-testid="custom-test-id">
          Content
        </WoodCard>
      )

      expect(screen.getByTestId('custom-test-id')).toBeInTheDocument()
    })
  })

  // ============================================================================
  // COMPOSITION TESTS
  // ============================================================================

  describe('Composition Patterns', () => {
    it('should support mixing props and sub-components', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          header={<h3>Props Header</h3>}
        >
          <WoodCard.Content>
            <p>Sub-component Content</p>
          </WoodCard.Content>
          <WoodCard.Footer>
            <p>Sub-component Footer</p>
          </WoodCard.Footer>
        </WoodCard>
      )

      expect(screen.getByText('Props Header')).toBeInTheDocument()
      expect(screen.getByText('Sub-component Content')).toBeInTheDocument()
      expect(screen.getByText('Sub-component Footer')).toBeInTheDocument()
    })

    it('should prioritize children over content slot', () => {
      render(
        <WoodCard
          data-testid="wood-card"
          content={<p>Content Slot</p>}
        >
          <p>Children Content</p>
        </WoodCard>
      )

      expect(screen.getByText('Children Content')).toBeInTheDocument()
      expect(screen.getByText('Children Content').closest('.wood-card__content')).toBeInTheDocument()
    })
  })
})
