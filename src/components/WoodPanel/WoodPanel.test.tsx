/**
 * WoodPanel Component Tests
 *
 * Comprehensive test suite for the WoodPanel component covering:
 * - Rendering with default and custom props
 * - Wood species variants
 * - Finish variants
 * - Grain intensity handling
 * - Padding variants
 * - Border variants
 * - Animation states
 * - Accessibility attributes
 * - Ref forwarding
 * - Custom className and style
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import React, { createRef, forwardRef } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import '@testing-library/jest-dom'
import { WoodPanel } from './WoodPanel'
import type { WoodPanelProps } from './WoodPanel.types'

// Mock the useWoodTexture hook
vi.mock('@/hooks', () => ({
  useWoodTexture: vi.fn(() => ({
    textureUrl: 'data:image/svg+xml,mock-wood-texture',
    loading: false,
    error: null,
    filterId: 'wood-filter-mock',
    regenerate: vi.fn(),
  })),
  useWoodTextureCSS: vi.fn(() => ({
    '--wood-species': 'oak',
    '--wood-finish': 'natural',
    '--wood-grain-intensity': '0.6',
  })),
}))

describe('WoodPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // ==========================================================================
  // BASIC RENDERING
  // ==========================================================================

  describe('Basic Rendering', () => {
    it('should render with default props', () => {
      render(<WoodPanel>Test Content</WoodPanel>)

      const panel = screen.getByText('Test Content').closest('.wood-panel')
      expect(panel).toBeInTheDocument()
    })

    it('should render children content', () => {
      render(
        <WoodPanel>
          <h2>Panel Title</h2>
          <p>Panel description</p>
        </WoodPanel>
      )

      expect(screen.getByText('Panel Title')).toBeInTheDocument()
      expect(screen.getByText('Panel description')).toBeInTheDocument()
    })

    it('should render with default wood species (oak)', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--oak')
      expect(panel).toHaveAttribute('data-wood-species', 'oak')
    })

    it('should render with default finish (natural)', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--natural')
      expect(panel).toHaveAttribute('data-wood-finish', 'natural')
    })

    it('should render with default padding (md)', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--padding-md')
    })
  })

  // ==========================================================================
  // WOOD SPECIES
  // ==========================================================================

  describe('Wood Species', () => {
    const speciesList = ['oak', 'walnut', 'cherry', 'mahogany'] as const

    speciesList.forEach((species) => {
      it(`should apply correct class for ${species} species`, () => {
        render(<WoodPanel species={species}>Content</WoodPanel>)

        const panel = screen.getByText('Content').closest('.wood-panel')
        expect(panel).toHaveClass(`wood-panel--${species}`)
        expect(panel).toHaveAttribute('data-wood-species', species)
      })
    })

    it('should update species when changed', () => {
      const { rerender } = render(<WoodPanel species="oak">Content</WoodPanel>)

      let panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--oak')

      rerender(<WoodPanel species="walnut">Content</WoodPanel>)

      panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--walnut')
      expect(panel).toHaveAttribute('data-wood-species', 'walnut')
    })
  })

  // ==========================================================================
  // FINISH VARIANTS
  // ==========================================================================

  describe('Finish Variants', () => {
    const finishList = ['natural', 'matte', 'satin', 'gloss'] as const

    finishList.forEach((finish) => {
      it(`should apply correct class for ${finish} finish`, () => {
        render(<WoodPanel finish={finish}>Content</WoodPanel>)

        const panel = screen.getByText('Content').closest('.wood-panel')
        expect(panel).toHaveClass(`wood-panel--${finish}`)
        expect(panel).toHaveAttribute('data-wood-finish', finish)
      })
    })
  })

  // ==========================================================================
  // GRAIN INTENSITY
  // ==========================================================================

  describe('Grain Intensity', () => {
    it('should handle numeric grain intensity', () => {
      render(<WoodPanel grainIntensity={0.75}>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('data-wood-grain-intensity', '0.75')
    })

    it('should handle string grain intensity (low)', () => {
      render(<WoodPanel grainIntensity="low">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('data-wood-grain-intensity', 'low')
    })

    it('should handle string grain intensity (medium)', () => {
      render(<WoodPanel grainIntensity="medium">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('data-wood-grain-intensity', 'medium')
    })

    it('should handle string grain intensity (high)', () => {
      render(<WoodPanel grainIntensity="high">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('data-wood-grain-intensity', 'high')
    })
  })

  // ==========================================================================
  // PADDING VARIANTS
  // ==========================================================================

  describe('Padding Variants', () => {
    const paddingList = ['sm', 'md', 'lg', 'xl'] as const

    paddingList.forEach((padding) => {
      it(`should apply correct padding class for ${padding}`, () => {
        render(<WoodPanel padding={padding}>Content</WoodPanel>)

        const panel = screen.getByText('Content').closest('.wood-panel')
        expect(panel).toHaveClass(`wood-panel--padding-${padding}`)
      })
    })
  })

  // ==========================================================================
  // BORDER VARIANTS
  // ==========================================================================

  describe('Border Variants', () => {
    const borderList = ['none', 'subtle', 'default', 'strong', 'gold'] as const

    borderList.forEach((border) => {
      it(`should apply correct border class for ${border}`, () => {
        render(<WoodPanel border={border}>Content</WoodPanel>)

        const panel = screen.getByText('Content').closest('.wood-panel')
        expect(panel).toHaveClass(`wood-panel--border-${border}`)
      })
    })
  })

  // ==========================================================================
  // BORDER RADIUS
  // ==========================================================================

  describe('Border Radius', () => {
    const radiusList = ['none', 'sm', 'md', 'lg', 'xl', 'full'] as const

    radiusList.forEach((radius) => {
      it(`should apply correct border radius class for ${radius}`, () => {
        render(<WoodPanel borderRadius={radius}>Content</WoodPanel>)

        const panel = screen.getByText('Content').closest('.wood-panel')
        expect(panel).toHaveClass(`wood-panel--radius-${radius}`)
      })
    })
  })

  // ==========================================================================
  // ANIMATION STATES
  // ==========================================================================

  describe('Animation States', () => {
    it('should not have animated class by default', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).not.toHaveClass('wood-panel--animated')
      expect(panel).toHaveAttribute('data-animated', 'false')
    })

    it('should apply animated class when animated=true', () => {
      render(<WoodPanel animated>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--animated')
      expect(panel).toHaveAttribute('data-animated', 'true')
    })

    it('should not have hoverable class by default', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).not.toHaveClass('wood-panel--hoverable')
    })

    it('should apply hoverable class when hoverable=true', () => {
      render(<WoodPanel hoverable>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--hoverable')
    })
  })

  // ==========================================================================
  // LOADING STATE
  // ==========================================================================

  describe('Loading State', () => {
    it('should not have loading class when not loading', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).not.toHaveClass('wood-panel--loading')
      expect(panel).toHaveAttribute('data-loading', 'false')
    })

    it('should apply loading class when loading', async () => {
      // Mock loading state
      vi.mocked(await import('@/hooks')).useWoodTexture.mockReturnValueOnce({
        textureUrl: null,
        loading: true,
        error: null,
        filterId: 'wood-filter-mock',
        regenerate: vi.fn(),
      })

      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('wood-panel--loading')
      expect(panel).toHaveAttribute('data-loading', 'true')
    })
  })

  // ==========================================================================
  // CUSTOM CLASSNAME AND STYLE
  // ==========================================================================

  describe('Custom ClassName and Style', () => {
    it('should apply custom className', () => {
      render(<WoodPanel className="custom-class">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('custom-class')
    })

    it('should apply custom style', () => {
      const customStyle: React.CSSProperties = {
        backgroundColor: 'red',
        marginTop: '20px',
      }

      render(<WoodPanel style={customStyle}>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveStyle('background-color: red')
      expect(panel).toHaveStyle('margin-top: 20px')
    })

    it('should merge custom style with wood styles', () => {
      const customStyle: React.CSSProperties = {
        '--custom-var': 'test-value',
      } as any

      render(
        <WoodPanel style={customStyle} cssVars={{ '--another-var': 'value' } as any}>
          Content
        </WoodPanel>
      )

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toBeInTheDocument()
    })

    it('should apply multiple class names', () => {
      render(
        <WoodPanel className="class-1 class-2 class-3">
          Content
        </WoodPanel>
      )

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveClass('class-1')
      expect(panel).toHaveClass('class-2')
      expect(panel).toHaveClass('class-3')
    })
  })

  // ==========================================================================
  // REF FORWARDING
  // ==========================================================================

  describe('Ref Forwarding', () => {
    it('should forward ref to div element', () => {
      const ref = createRef<HTMLDivElement>()
      render(<WoodPanel ref={ref}>Content</WoodPanel>)

      expect(ref.current).toBeInTheDocument()
      expect(ref.current).toHaveClass('wood-panel')
    })

    it('should forward ref with callback ref', () => {
      const refCallback = vi.fn()
      render(<WoodPanel ref={refCallback}>Content</WoodPanel>)

      expect(refCallback).toHaveBeenCalledTimes(1)
      expect(refCallback.mock.calls[0][0]).toHaveClass('wood-panel')
    })

    it('should update ref when component re-renders', () => {
      const ref = createRef<HTMLDivElement>()
      const { rerender } = render(<WoodPanel ref={ref}>Content</WoodPanel>)

      const firstRef = ref.current
      expect(firstRef).toBeInTheDocument()

      rerender(<WoodPanel ref={ref}>Updated Content</WoodPanel>)

      expect(ref.current).toBeInTheDocument()
    })
  })

  // ==========================================================================
  // ACCESSIBILITY
  // ==========================================================================

  describe('Accessibility', () => {
    it('should apply aria-label', () => {
      render(<WoodPanel aria-label="Test panel">Content</WoodPanel>)

      const panel = screen.getByLabelText('Test panel')
      expect(panel).toHaveAttribute('aria-label', 'Test panel')
    })

    it('should apply aria-labelledby', () => {
      render(
        <>
          <h2 id="panel-title">Panel Title</h2>
          <WoodPanel aria-labelledby="panel-title">Content</WoodPanel>
        </>
      )

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('aria-labelledby', 'panel-title')
    })

    it('should apply aria-describedby', () => {
      render(
        <>
          <p id="panel-desc">Panel description</p>
          <WoodPanel aria-describedby="panel-desc">Content</WoodPanel>
        </>
      )

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('aria-describedby', 'panel-desc')
    })

    it('should apply role attribute', () => {
      render(<WoodPanel role="region">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('role', 'region')
    })

    it('should have proper data attributes', () => {
      render(<WoodPanel>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('data-wood-species')
      expect(panel).toHaveAttribute('data-wood-finish')
      expect(panel).toHaveAttribute('data-wood-grain-intensity')
      expect(panel).toHaveAttribute('data-animated')
      expect(panel).toHaveAttribute('data-loading')
    })

    it('should apply data-testid', () => {
      render(<WoodPanel data-testid="test-panel">Content</WoodPanel>)

      expect(screen.getByTestId('test-panel')).toBeInTheDocument()
    })
  })

  // ==========================================================================
  // HTML ATTRIBUTES PASSTHROUGH
  // ==========================================================================

  describe('HTML Attributes Passthrough', () => {
    it('should pass through id attribute', () => {
      render(<WoodPanel id="panel-id">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('id', 'panel-id')
    })

    it('should pass through title attribute', () => {
      render(<WoodPanel title="Panel title">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('title', 'Panel title')
    })

    it('should pass through lang attribute', () => {
      render(<WoodPanel lang="es">Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('lang', 'es')
    })

    it('should pass through hidden attribute', () => {
      render(<WoodPanel hidden>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('hidden')
    })

    it('should pass through tabIndex', () => {
      render(<WoodPanel tabIndex={0}>Content</WoodPanel>)

      const panel = screen.getByText('Content').closest('.wood-panel')
      expect(panel).toHaveAttribute('tabindex', '0')
    })
  })

  // ==========================================================================
  // TEXT ALIGNMENT
  // ==========================================================================

  describe('Text Alignment', () => {
    const alignments = ['left', 'center', 'right'] as const

    alignments.forEach((align) => {
      it(`should apply text-align: ${align}`, () => {
        render(<WoodPanel textAlign={align}>Content</WoodPanel>)

        const panel = screen.getByText('Content').closest('.wood-panel')
        expect(panel).toHaveStyle(`text-align: ${align}`)
      })
    })
  })

  // ==========================================================================
  // COMPONENT DISPLAY NAME
  // ==========================================================================

  describe('Component Display Name', () => {
    it('should have correct display name', () => {
      expect(WoodPanel.displayName).toBe('WoodPanel')
    })

    it('should show proper name in React DevTools', () => {
      const TestComponent = forwardRef<HTMLDivElement, WoodPanelProps>((props, ref) => (
        <WoodPanel ref={ref} {...props} />
      ))

      render(<TestComponent>Content</TestComponent>)

      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })

  // ==========================================================================
  // EDGE CASES
  // ==========================================================================

  describe('Edge Cases', () => {
    it('should render with null children', () => {
      render(<WoodPanel>{null}</WoodPanel>)

      const panel = screen.getByRole('generic')
      expect(panel).toBeInTheDocument()
    })

    it('should render with undefined children', () => {
      render(<WoodPanel>{undefined}</WoodPanel>)

      const panel = screen.getByRole('generic')
      expect(panel).toBeInTheDocument()
    })

    it('should render with empty children', () => {
      render(<WoodPanel>{''}</WoodPanel>)

      const panel = screen.getByRole('generic')
      expect(panel).toBeInTheDocument()
    })

    it('should render with multiple children', () => {
      render(
        <WoodPanel>
          <span>Child 1</span>
          <span>Child 2</span>
          <span>Child 3</span>
        </WoodPanel>
      )

      expect(screen.getByText('Child 1')).toBeInTheDocument()
      expect(screen.getByText('Child 2')).toBeInTheDocument()
      expect(screen.getByText('Child 3')).toBeInTheDocument()
    })

    it('should handle complex nested children', () => {
      render(
        <WoodPanel>
          <div>
            <h3>
              <span>Nested Title</span>
            </h3>
            <p>Paragraph with <strong>bold</strong> text</p>
          </div>
        </WoodPanel>
      )

      expect(screen.getByText('Nested Title')).toBeInTheDocument()
      expect(screen.getByText('bold')).toBeInTheDocument()
    })
  })

  // ==========================================================================
  // PERFORMANCE
  // ==========================================================================

  describe('Performance', () => {
    it('should memoize class names correctly', () => {
      const { rerender } = render(
        <WoodPanel species="oak" finish="natural" padding="md">
          Content
        </WoodPanel>
      )

      const firstPanel = screen.getByText('Content').closest('.wood-panel')

      rerender(
        <WoodPanel species="oak" finish="natural" padding="md">
          Content
        </WoodPanel>
      )

      const secondPanel = screen.getByText('Content').closest('.wood-panel')

      // Should have same classes
      expect(firstPanel?.className).toBe(secondPanel?.className)
    })
  })
})
