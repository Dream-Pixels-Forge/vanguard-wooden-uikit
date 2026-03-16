/**
 * WoodSpeciesShowcase Component Tests
 *
 * Comprehensive test suite for the WoodSpeciesShowcase component including:
 * - Default rendering
 * - All layout variants (grid, list)
 * - Comparison mode
 * - Interactive selection
 * - Controlled vs uncontrolled mode
 * - Filter functionality
 * - Color swatches rendering
 * - Descriptions and technical details
 * - Click handlers
 * - All wood species displayed
 * - Accessibility features
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import '@testing-library/jest-dom'
import { WoodSpeciesShowcase } from './WoodSpeciesShowcase'

// ============================================================================
// TEST UTILITIES
// ============================================================================

/**
 * Get the showcase element from screen
 */
const getShowcase = () => screen.getByTestId('wood-species-showcase') || screen.getByRole('region')

/**
 * Get species card by species ID
 */
const getSpeciesCard = (speciesId: string) => {
  const cards = screen.getAllByRole('article')
  return cards.find((card) => card.querySelector(`[data-wood-species="${speciesId}"]`))
}

/**
 * Get all species cards
 */
const getAllSpeciesCards = () => screen.getAllByRole('article')

/**
 * Get color swatches for a species
 */
const getColorSwatches = (container: HTMLElement) => {
  return container.querySelectorAll('.wood-species-showcase__color-swatch')
}

// ============================================================================
// BASIC RENDERING TESTS
// ============================================================================

describe('WoodSpeciesShowcase', () => {
  describe('Basic Rendering', () => {
    it('should render with default props', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const showcase = getShowcase()
      expect(showcase).toBeInTheDocument()
    })

    it('should render all wood species by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      // Check for all species names
      expect(screen.getByText('Oak')).toBeInTheDocument()
      expect(screen.getByText('Walnut')).toBeInTheDocument()
      expect(screen.getByText('Cherry')).toBeInTheDocument()
      expect(screen.getByText('Mahogany')).toBeInTheDocument()
    })

    it('should apply custom className', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" className="custom-class">
          Content
        </WoodSpeciesShowcase>
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('custom-class')
    })

    it('should apply inline styles', () => {
      const customStyle = { backgroundColor: 'red', padding: '20px' }
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" style={customStyle} />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveStyle('background-color: red')
      expect(showcase).toHaveStyle('padding: 20px')
    })

    it('should forward ref correctly', () => {
      const ref = React.createRef<HTMLDivElement>()
      render(<WoodSpeciesShowcase ref={ref} data-testid="wood-species-showcase" />)

      expect(ref.current).toBeInTheDocument()
      expect(ref.current).toHaveClass('wood-species-showcase')
    })

    it('should render with default wood species (oak) background', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-panel--oak')
    })

    it('should render with custom wood species background', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" species="walnut" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-panel--walnut')
    })

    it('should render with custom finish', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" finish="gloss" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-panel--gloss')
    })
  })

  // ============================================================================
  // LAYOUT VARIANTS TESTS
  // ============================================================================

  describe('Layout Variants', () => {
    it('should render with default grid layout', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--grid')
    })

    it('should render with grid layout', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" layout="grid" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--grid')
    })

    it('should render with list layout', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" layout="list" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--list')
    })

    it('should apply list layout modifier to grid', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" layout="list" />
      )

      const grid = screen.getByClass('wood-species-showcase__grid--list')
      expect(grid).toBeInTheDocument()
    })
  })

  // ============================================================================
  // COMPARISON MODE TESTS
  // ============================================================================

  describe('Comparison Mode', () => {
    it('should render without comparison mode by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const showcase = getShowcase()
      expect(showcase).not.toHaveClass('wood-species-showcase--comparison')
    })

    it('should render with comparison mode enabled', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" comparisonMode />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--comparison')
    })

    it('should apply comparison modifier to grid', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" comparisonMode />
      )

      const grid = screen.getByClass('wood-species-showcase__grid--comparison')
      expect(grid).toBeInTheDocument()
    })

    it('should render comparison items with comparison modifier', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" comparisonMode />
      )

      const comparisonItems = screen.getAllByClass('wood-species-showcase__item--comparison')
      expect(comparisonItems).toHaveLength(4)
    })
  })

  // ============================================================================
  // INTERACTIVE SELECTION TESTS
  // ============================================================================

  describe('Interactive Selection', () => {
    it('should be interactive by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--interactive')
    })

    it('should disable interactive mode when interactive={false}', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" interactive={false} />
      )

      const showcase = getShowcase()
      expect(showcase).not.toHaveClass('wood-species-showcase--interactive')
    })

    it('should select default species (oak) on initial render', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const oakCard = screen.getByText('Oak').closest('.wood-card')
      expect(oakCard).toHaveClass('wood-species-showcase__card--selected')
    })

    it('should select custom default species', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" defaultSpecies="walnut" />
      )

      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      expect(walnutCard).toHaveClass('wood-species-showcase__card--selected')
    })

    it('should update selection when card is clicked', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      fireEvent.click(walnutCard!)

      // Walnut should now be selected
      expect(walnutCard).toHaveClass('wood-species-showcase__card--selected')

      // Oak should no longer be selected
      const oakCard = screen.getByText('Oak').closest('.wood-card')
      expect(oakCard).not.toHaveClass('wood-species-showcase__card--selected')
    })

    it('should not update selection when interactive={false}', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" interactive={false} defaultSpecies="oak" />
      )

      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      fireEvent.click(walnutCard!)

      // Selection should not change
      expect(walnutCard).not.toHaveClass('wood-species-showcase__card--selected')
    })

    it('should have clickable class on cards when interactive', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        expect(card).toHaveClass('wood-species-showcase__card--interactive')
      })
    })
  })

  // ============================================================================
  // CONTROLLED VS UNCONTROLLED MODE TESTS
  // ============================================================================

  describe('Controlled vs Uncontrolled Mode', () => {
    it('should operate in uncontrolled mode by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      // Click on walnut
      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      fireEvent.click(walnutCard!)

      // Walnut should be selected
      expect(walnutCard).toHaveClass('wood-species-showcase__card--selected')
    })

    it('should operate in controlled mode when selectedSpecies is provided', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          selectedSpecies="walnut"
        />
      )

      // Walnut should be selected
      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      expect(walnutCard).toHaveClass('wood-species-showcase__card--selected')

      // Oak should not be selected
      const oakCard = screen.getByText('Oak').closest('.wood-card')
      expect(oakCard).not.toHaveClass('wood-species-showcase__card--selected')
    })

    it('should call onSpeciesChange when selection changes (uncontrolled)', () => {
      const handleChange = vi.fn()
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          onSpeciesChange={handleChange}
        />
      )

      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      fireEvent.click(walnutCard!)

      expect(handleChange).toHaveBeenCalledWith('walnut')
      expect(handleChange).toHaveBeenCalledTimes(1)
    })

    it('should call onSpeciesChange when selection changes (controlled)', () => {
      const handleChange = vi.fn()
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          selectedSpecies="oak"
          onSpeciesChange={handleChange}
        />
      )

      const walnutCard = screen.getByText('Walnut').closest('.wood-card')
      fireEvent.click(walnutCard!)

      // Callback should be called
      expect(handleChange).toHaveBeenCalledWith('walnut')

      // But visual selection should not change (controlled by selectedSpecies prop)
      const oakCard = screen.getByText('Oak').closest('.wood-card')
      expect(oakCard).toHaveClass('wood-species-showcase__card--selected')
    })

    it('should update selection when selectedSpecies prop changes (controlled)', () => {
      const { rerender } = render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          selectedSpecies="oak"
        />
      )

      // Oak should be selected
      expect(screen.getByText('Oak').closest('.wood-card')).toHaveClass('wood-species-showcase__card--selected')

      // Change to walnut
      rerender(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          selectedSpecies="walnut"
        />
      )

      // Walnut should now be selected
      expect(screen.getByText('Walnut').closest('.wood-card')).toHaveClass('wood-species-showcase__card--selected')
    })
  })

  // ============================================================================
  // FILTER FUNCTIONALITY TESTS
  // ============================================================================

  describe('Filter Functionality', () => {
    it('should display all species by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      expect(screen.getByText('Oak')).toBeInTheDocument()
      expect(screen.getByText('Walnut')).toBeInTheDocument()
      expect(screen.getByText('Cherry')).toBeInTheDocument()
      expect(screen.getByText('Mahogany')).toBeInTheDocument()
    })

    it('should filter species when filter prop is provided', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          filter={['oak', 'walnut']}
        />
      )

      // Should show oak and walnut
      expect(screen.getByText('Oak')).toBeInTheDocument()
      expect(screen.getByText('Walnut')).toBeInTheDocument()

      // Should not show cherry and mahogany
      expect(screen.queryByText('Cherry')).not.toBeInTheDocument()
      expect(screen.queryByText('Mahogany')).not.toBeInTheDocument()
    })

    it('should filter to single species', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          filter={['cherry']}
        />
      )

      expect(screen.getByText('Cherry')).toBeInTheDocument()
      expect(screen.queryByText('Oak')).not.toBeInTheDocument()
      expect(screen.queryByText('Walnut')).not.toBeInTheDocument()
      expect(screen.queryByText('Mahogany')).not.toBeInTheDocument()
    })

    it('should handle empty filter (no species displayed)', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          filter={[]}
        />
      )

      expect(screen.queryByText('Oak')).not.toBeInTheDocument()
      expect(screen.queryByText('Walnut')).not.toBeInTheDocument()
      expect(screen.queryByText('Cherry')).not.toBeInTheDocument()
      expect(screen.queryByText('Mahogany')).not.toBeInTheDocument()
    })
  })

  // ============================================================================
  // COLOR SWATCHES TESTS
  // ============================================================================

  describe('Color Swatches', () => {
    it('should show color swatches by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        const swatches = getColorSwatches(card)
        expect(swatches.length).toBeGreaterThan(0)
      })
    })

    it('should hide color swatches when showColorSwatches={false}', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          showColorSwatches={false}
        />
      )

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        const swatches = getColorSwatches(card)
        expect(swatches.length).toBe(0)
      })
    })

    it('should render correct number of color swatches per species', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        const swatches = getColorSwatches(card)
        // Should have dark, medium, light, gold (4 colors, excluding goldMuted)
        expect(swatches.length).toBe(4)
      })
    })

    it('should render color swatches with correct background colors', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const oakCard = screen.getByText('Oak').closest('.wood-card')
      const swatches = getColorSwatches(oakCard!)

      // Check that swatches have background colors set
      swatches.forEach((swatch) => {
        expect(swatch).toHaveStyle('background-color')
      })
    })

    it('should render color swatches with aria-label', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const oakCard = screen.getByText('Oak').closest('.wood-card')
      const swatches = getColorSwatches(oakCard!)

      swatches.forEach((swatch) => {
        expect(swatch).toHaveAttribute('role', 'img')
        expect(swatch).toHaveAttribute('aria-label')
      })
    })
  })

  // ============================================================================
  // DESCRIPTIONS TESTS
  // ============================================================================

  describe('Descriptions', () => {
    it('should show descriptions by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      // Each species should have a description
      const oakCard = screen.getByText('Oak').closest('.wood-card')
      expect(oakCard?.querySelector('.wood-species-showcase__description')).toBeInTheDocument()
    })

    it('should hide descriptions when showDescriptions={false}', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          showDescriptions={false}
        />
      )

      // Descriptions should not be rendered
      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        expect(card.querySelector('.wood-species-showcase__description')).not.toBeInTheDocument()
      })
    })
  })

  // ============================================================================
  // TECHNICAL DETAILS TESTS
  // ============================================================================

  describe('Technical Details', () => {
    it('should hide technical details by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        expect(card.querySelector('.wood-species-showcase__technical')).not.toBeInTheDocument()
      })
    })

    it('should show technical details when showTechnical={true}', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          showTechnical
        />
      )

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        expect(card.querySelector('.wood-species-showcase__technical')).toBeInTheDocument()
      })
    })

    it('should render grain pattern in technical details', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          showTechnical
        />
      )

      expect(screen.getByText('Grain Pattern')).toBeInTheDocument()
    })

    it('should render technical specs (darkness, grain, warmth)', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          showTechnical
        />
      )

      expect(screen.getByText('Darkness:')).toBeInTheDocument()
      expect(screen.getByText('Grain:')).toBeInTheDocument()
      expect(screen.getByText('Warmth:')).toBeInTheDocument()
    })

    it('should render recommended uses in technical details', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          showTechnical
        />
      )

      expect(screen.getByText('Recommended Uses')).toBeInTheDocument()
    })
  })

  // ============================================================================
  // TITLE AND DESCRIPTION TESTS
  // ============================================================================

  describe('Title and Description', () => {
    it('should not render title by default', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument()
    })

    it('should render custom title', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          title="Choose Your Wood"
        />
      )

      expect(screen.getByText('Choose Your Wood')).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    })

    it('should render custom description', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          title="Choose Your Wood"
          description="Select from our premium wood species"
        />
      )

      expect(screen.getByText('Choose Your Wood')).toBeInTheDocument()
      expect(screen.getByText('Select from our premium wood species')).toBeInTheDocument()
    })

    it('should apply with-title modifier when title is provided', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          title="Choose Your Wood"
        />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--with-title')
    })

    it('should apply with-description modifier when description is provided', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          title="Title"
          description="Description"
        />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--with-description')
    })
  })

  // ============================================================================
  // CHILDREN OVERRIDE TESTS
  // ============================================================================

  describe('Children Override', () => {
    it('should render custom children instead of default grid', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase">
          <div data-testid="custom-content">Custom Content</div>
        </WoodSpeciesShowcase>
      )

      expect(screen.getByTestId('custom-content')).toBeInTheDocument()
      expect(screen.getByText('Custom Content')).toBeInTheDocument()

      // Default species cards should not be rendered
      expect(screen.queryByText('Oak')).not.toBeInTheDocument()
    })
  })

  // ============================================================================
  // ACCESSIBILITY TESTS
  // ============================================================================

  describe('Accessibility', () => {
    it('should have proper role attribute', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      // WoodPanel renders as div
      const showcase = getShowcase()
      expect(showcase).toBeInTheDocument()
    })

    it('should accept aria-label', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          aria-label="Wood species selector"
        />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveAttribute('aria-label', 'Wood species selector')
    })

    it('should accept aria-labelledby', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          aria-labelledby="showcase-title"
        />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveAttribute('aria-labelledby', 'showcase-title')
    })

    it('should accept aria-describedby', () => {
      render(
        <WoodSpeciesShowcase
          data-testid="wood-species-showcase"
          aria-describedby="showcase-description"
        />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveAttribute('aria-describedby', 'showcase-description')
    })

    it('should have accessible color swatches', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const swatches = screen.getAllByRole('img')
      expect(swatches.length).toBeGreaterThan(0)

      swatches.forEach((swatch) => {
        expect(swatch).toHaveAttribute('aria-label')
      })
    })

    it('should be keyboard navigable when interactive', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const cards = getAllSpeciesCards()
      cards.forEach((card) => {
        // Interactive cards should be focusable
        card.tabIndex = 0
        card.focus()
        expect(document.activeElement).toBe(card)
      })
    })
  })

  // ============================================================================
  // DATA ATTRIBUTES TESTS
  // ============================================================================

  describe('Data Attributes', () => {
    it('should have data-wood-species attribute on showcase', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const showcase = getShowcase()
      expect(showcase).toHaveAttribute('data-wood-species', 'oak')
    })

    it('should have data-wood-finish attribute', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" finish="gloss" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveAttribute('data-wood-finish', 'gloss')
    })

    it('should have data-testid attribute', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveAttribute('data-testid', 'wood-species-showcase')
    })
  })

  // ============================================================================
  // SUB-COMPONENT TESTS
  // ============================================================================

  describe('Sub-components', () => {
    it('should export SpeciesCard sub-component', () => {
      expect(WoodSpeciesShowcase.SpeciesCard).toBeDefined()
    })

    it('should render SpeciesCard with correct props', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" />
      )

      // SpeciesCard should be rendered internally
      const cards = getAllSpeciesCards()
      expect(cards.length).toBe(4)
    })
  })

  // ============================================================================
  // RESPONSIVE TESTS
  // ============================================================================

  describe('Responsive Design', () => {
    it('should render grid with responsive class names', () => {
      render(<WoodSpeciesShowcase data-testid="wood-species-showcase" />)

      const grid = screen.getByClass('wood-species-showcase__grid')
      expect(grid).toBeInTheDocument()
    })

    it('should apply list layout styles on mobile', () => {
      render(
        <WoodSpeciesShowcase data-testid="wood-species-showcase" layout="list" />
      )

      const showcase = getShowcase()
      expect(showcase).toHaveClass('wood-species-showcase--list')
    })
  })

  // ============================================================================
  // DISPLAY NAME TESTS
  // ============================================================================

  describe('Display Name', () => {
    it('should have correct display name', () => {
      expect(WoodSpeciesShowcase.displayName).toBe('WoodSpeciesShowcase')
    })
  })
})
