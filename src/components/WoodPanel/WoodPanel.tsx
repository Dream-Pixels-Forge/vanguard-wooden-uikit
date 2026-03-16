/**
 * WoodPanel Component
 *
 * Foundational container component that applies authentic wood textures
 * to any content area using procedural SVG filters and CSS custom properties.
 *
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity
 * - Optional grain animation
 * - Multiple padding and border options
 * - Full accessibility support
 * - Performance optimized with memoization
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import React, { forwardRef, CSSProperties, useMemo } from 'react'
import clsx from 'clsx'
import type { WoodPanelProps } from './WoodPanel.types'
import { useWoodTexture, useWoodTextureCSS } from '@/hooks'
import { woodSpeciesMap } from '@/theme'

/**
 * WoodPanel Component
 *
 * @example
 * ```tsx
 * // Basic usage
 * <WoodPanel species="walnut" finish="gloss">
 *   <Content />
 * </WoodPanel>
 *
 * // With animation
 * <WoodPanel species="oak" animated padding="lg">
 *   <Content />
 * </WoodPanel>
 *
 * // Custom styling
 * <WoodPanel
 *   species="cherry"
 *   grainIntensity="high"
 *   border="gold"
 *   cssVars={{ '--custom-var': 'value' }}
 * >
 *   <Content />
 * </WoodPanel>
 * ```
 */
export const WoodPanel = forwardRef<HTMLDivElement, WoodPanelProps>(
  function WoodPanel(props, ref) {
    const {
      // Wood properties
      species = 'oak',
      finish = 'natural',
      grainIntensity = 'medium',

      // Layout
      padding = 'md',
      textAlign,
      animated = false,
      border = 'none',
      borderRadius = 'md',

      // Interaction
      hoverable = false,

      // Styling
      className,
      style,
      cssVars,

      // Children
      children,

      // HTML attributes
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      role,
      'data-testid': dataTestId,
      ...rest
    } = props

    // Generate wood texture
    const { textureUrl, loading, filterId } = useWoodTexture({
      species,
      finish,
      grainIntensity,
      withGrowthRings: animated,
      withKnots: true,
    })

    // Generate CSS custom properties for wood styling
    const woodCSSVars = useWoodTextureCSS(species, finish, grainIntensity)

    // Build CSS custom properties object
    const componentStyles: CSSProperties & Record<string, string | number | undefined> = useMemo(() => {
      const baseStyles: CSSProperties & Record<string, string | number | undefined> = {
        // Wood texture properties
        '--wood-species': species,
        '--wood-finish': finish,
        '--wood-grain-intensity': typeof grainIntensity === 'number'
          ? grainIntensity.toString()
          : grainIntensity,
        '--wood-border-radius': borderRadius,
        // Merge wood CSS vars
        ...woodCSSVars,
        // Text alignment
        ...(textAlign && { textAlign }),
        // Custom CSS vars from props
        ...cssVars,
        // Inline style override
        ...style,
      }

      return baseStyles
    }, [
      species,
      finish,
      grainIntensity,
      borderRadius,
      textAlign,
      woodCSSVars,
      cssVars,
      style,
    ])

    // Build class names
    const classes = useMemo(() => {
      return clsx(
        // Base class
        'wood-panel',
        // Species modifier
        `wood-panel--${species}`,
        // Finish modifier
        `wood-panel--${finish}`,
        // Padding modifier
        `wood-panel--padding-${padding}`,
        // Border modifier
        `wood-panel--border-${border}`,
        // Border radius modifier
        `wood-panel--radius-${borderRadius}`,
        // State classes
        {
          'wood-panel--animated': animated,
          'wood-panel--hoverable': hoverable,
          'wood-panel--loading': loading,
        },
        // Custom className
        className
      )
    }, [
      species,
      finish,
      padding,
      border,
      borderRadius,
      animated,
      hoverable,
      loading,
      className,
    ])

    // Get species config for data attributes (currently unused but kept for future use)
    const _speciesConfig = woodSpeciesMap[species]

    return (
      <div
        ref={ref}
        className={classes}
        style={componentStyles}
        data-wood-species={species}
        data-wood-finish={finish}
        data-wood-grain-intensity={typeof grainIntensity === 'number' ? grainIntensity : grainIntensity}
        data-animated={animated}
        data-loading={loading}
        data-testid={dataTestId}
        role={role}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        {...rest}
      >
        {/* SVG Filter definition for wood texture */}
        <svg
          className="wood-panel__svg-filter"
          aria-hidden="true"
          focusable="false"
          width="0"
          height="0"
        >
          <defs>
            {/* Filter will be injected by hook */}
            <filter id={filterId}>
              <feImage
                href={textureUrl || undefined}
                result="wood-texture"
              />
              <feBlend
                in="SourceGraphic"
                in2="wood-texture"
                mode="multiply"
              />
            </filter>
          </defs>
        </svg>

        {/* Panel content */}
        <div className="wood-panel__content">
          {children}
        </div>
      </div>
    )
  }
)

WoodPanel.displayName = 'WoodPanel'
