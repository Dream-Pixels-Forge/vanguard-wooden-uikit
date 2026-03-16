/**
 * WoodSpeciesShowcase Component
 *
 * Interactive wood species preview and selector component.
 * Displays all available wood species with visual samples, color swatches,
 * and detailed information. Supports grid, list, and comparison layouts.
 *
 * Features:
 * - Display all wood species (Oak, Walnut, Cherry, Mahogany)
 * - Grid and list layout modes
 * - Comparison mode for side-by-side viewing
 * - Interactive selection with controlled/uncontrolled modes
 * - Color swatches showing wood color palette
 * - Grain pattern descriptions
 * - Technical details view
 * - Responsive design
 * - Full accessibility support
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import React, { forwardRef, useState } from 'react'
import clsx from 'clsx'
import { WoodPanel } from '../WoodPanel'
import { WoodCard } from '../WoodCard'
import { woodSpecies } from '@/theme'
import type { WoodSpeciesShowcaseProps } from './WoodSpeciesShowcase.types'

// ============================================================================
// SPECIES CARD SUB-COMPONENT
// ============================================================================

/**
 * SpeciesCard Sub-component
 *
 * Individual wood species card with visual sample and information.
 * Used internally by WoodSpeciesShowcase.
 */
interface SpeciesCardProps {
  /** Species ID */
  species: string
  /** Selected state */
  selected: boolean
  /** Click handler */
  onClick: (species: string) => void
  /** Show description */
  showDescription: boolean
  /** Show color swatches */
  showColors: boolean
  /** Show technical details */
  showTechnical: boolean
  /** Interactive mode */
  interactive: boolean
}

const SpeciesCard = forwardRef<HTMLDivElement, SpeciesCardProps>(function SpeciesCard(
  {
    species,
    selected,
    onClick,
    showDescription,
    showColors,
    showTechnical,
    interactive,
  },
  _ref
) {
  const config = woodSpecies.find((s) => s.id === species)

  if (!config) {
    return null
  }

  const handleClick = () => {
    if (interactive) {
      onClick(species)
    }
  }

  return (
    <div
      className={clsx('wood-species-showcase__card', {
        'wood-species-showcase__card--selected': selected,
        'wood-species-showcase__card--interactive': interactive,
      })}
      onClick={handleClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={selected}
    >
      <WoodCard
        species={species as any}
        elevation={selected ? 'high' : 'medium'}
        hoverable={interactive}
        clickable={interactive}
        selected={selected}
        className={clsx('wood-species-showcase__card-inner', {
          'wood-species-showcase__card--selected': selected,
          'wood-species-showcase__card--interactive': interactive,
        })}
      >
      <WoodCard.Content>
        {/* Species name */}
        <h3 className="wood-species-showcase__name">{config.name}</h3>

        {/* Description */}
        {showDescription && (
          <p className="wood-species-showcase__description">{config.description}</p>
        )}

        {/* Grain pattern */}
        {showTechnical && (
          <div className="wood-species-showcase__technical">
            <h4 className="wood-species-showcase__technical-title">Grain Pattern</h4>
            <p className="wood-species-showcase__grain-pattern">{config.grainPattern}</p>

            {/* Technical specs */}
            <div className="wood-species-showcase__specs">
              <div className="wood-species-showcase__spec">
                <span className="wood-species-showcase__spec-label">Darkness:</span>
                <span className="wood-species-showcase__spec-value">
                  {config.filters.baseFrequency > 0.015 ? 'Dark' : 'Light'}
                </span>
              </div>
              <div className="wood-species-showcase__spec">
                <span className="wood-species-showcase__spec-label">Grain:</span>
                <span className="wood-species-showcase__spec-value">
                  {config.filters.numOctaves > 4 ? 'Prominent' : 'Subtle'}
                </span>
              </div>
              <div className="wood-species-showcase__spec">
                <span className="wood-species-showcase__spec-label">Warmth:</span>
                <span className="wood-species-showcase__spec-value">
                  {config.colors.medium.includes('8b') || config.colors.medium.includes('a0')
                    ? 'Warm'
                    : 'Neutral'}
                </span>
              </div>
            </div>

            {/* Recommended uses */}
            <div className="wood-species-showcase__uses">
              <h5 className="wood-species-showcase__uses-title">Recommended Uses</h5>
              <ul className="wood-species-showcase__uses-list">
                {config.recommendedUses.slice(0, 3).map((use, index) => (
                  <li key={index} className="wood-species-showcase__use-item">
                    {use}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Color swatches */}
        {showColors && (
          <div className="wood-species-showcase__colors">
            <span className="wood-species-showcase__colors-label">Color Palette</span>
            <div className="wood-species-showcase__color-swatch-container">
              {Object.entries(config.colors)
                .filter(([key]) => key !== 'goldMuted')
                .map(([key, color]) => (
                  <div
                    key={key}
                    className="wood-species-showcase__color-swatch"
                    style={{ backgroundColor: color }}
                    title={`${config.name} - ${key}`}
                    role="img"
                    aria-label={`${config.name} ${key} color swatch`}
                  />
                ))}
            </div>
          </div>
        )}
      </WoodCard.Content>
    </WoodCard>
    </div>
  )
})

SpeciesCard.displayName = 'WoodSpeciesShowcase.SpeciesCard'

// ============================================================================
// MAIN COMPONENT
// ============================================================================

/**
 * WoodSpeciesShowcase Component
 *
 * Interactive showcase displaying all wood species with visual samples
 * and detailed information. Can be used as a selector or display component.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <WoodSpeciesShowcase />
 *
 * // Grid layout with selection
 * <WoodSpeciesShowcase
 *   layout="grid"
 *   selectedSpecies="walnut"
 *   onSpeciesSelect={handleSpeciesSelect}
 * />
 *
 * // Comparison mode
 * <WoodSpeciesShowcase
 *   comparisonMode
 *   showTechnical
 *   showDescriptions
 * />
 *
 * // List layout
 * <WoodSpeciesShowcase
 *   layout="list"
 *   showColors={false}
 * />
 * ```
 */
export const WoodSpeciesShowcase = forwardRef<HTMLDivElement, WoodSpeciesShowcaseProps>(
  function WoodSpeciesShowcase(props, ref) {
    const {
      // Wood properties
      species = 'oak',
      finish = 'natural',

      // Display properties
      layout = 'grid',
      showDescriptions = true,
      showColorSwatches = true,
      showTechnical = false,
      interactive = true,
      comparisonMode = false,
      _withVariants = false,
      title,
      description,

      // Selection (controlled mode)
      selectedSpecies,

      // Selection (uncontrolled mode)
      defaultSpecies = 'oak',

      // Callbacks
      onSpeciesChange,

      // Filtering
      filter,

      // Styling
      className,
      style,

      // Children
      children,

      // HTML attributes
      ...rest
    } = props

    // Internal state for uncontrolled mode
    const [internalSelected, setInternalSelected] = useState<string>(defaultSpecies)

    // Determine selected species (controlled vs uncontrolled)
    const selected = selectedSpecies !== undefined ? selectedSpecies : internalSelected

    // Handle species selection
    const handleSelect = (speciesId: string) => {
      if (interactive) {
        // Update internal state if not controlled
        if (selectedSpecies === undefined) {
          setInternalSelected(speciesId)
        }
        // Always call callback
        onSpeciesChange?.(speciesId as any)
      }
    }

    // Filter species if filter provided
    const speciesList = filter
      ? woodSpecies.filter((s) => filter.includes(s.id as any))
      : woodSpecies

    // Build class names
    const classes = clsx(
      // Base class
      'wood-species-showcase',

      // Layout modifier
      `wood-species-showcase--${layout}`,

      // State modifiers
      {
        'wood-species-showcase--comparison': comparisonMode,
        'wood-species-showcase--interactive': interactive,
        'wood-species-showcase--with-title': !!title,
        'wood-species-showcase--with-description': !!description,
      },

      // Custom className
      className
    )

    return (
      <WoodPanel
        species={species as any}
        finish={finish}
        className={classes}
        style={style}
        ref={ref}
        {...rest}
      >
        {/* Optional title */}
        {title && (
          <div className="wood-species-showcase__header">
            <h2 className="wood-species-showcase__title">{title}</h2>
            {description && (
              <p className="wood-species-showcase__subtitle">{description}</p>
            )}
          </div>
        )}

        {/* Content */}
        {children || (
          <div
            className={clsx('wood-species-showcase__grid', {
              'wood-species-showcase__grid--comparison': comparisonMode,
              'wood-species-showcase__grid--list': layout === 'list',
            })}
          >
            {speciesList.map((speciesConfig) => (
              <div
                key={speciesConfig.id}
                className={clsx('wood-species-showcase__item', {
                  'wood-species-showcase__item--comparison': comparisonMode,
                })}
              >
                <SpeciesCard
                  species={speciesConfig.id}
                  selected={selected === speciesConfig.id}
                  onClick={handleSelect}
                  showDescription={showDescriptions}
                  showColors={showColorSwatches}
                  showTechnical={showTechnical}
                  interactive={interactive}
                />
              </div>
            ))}
          </div>
        )}
      </WoodPanel>
    )
  }
)

WoodSpeciesShowcase.displayName = 'WoodSpeciesShowcase'

// Attach sub-components
;(WoodSpeciesShowcase as any).SpeciesCard = SpeciesCard

// ============================================================================
// STYLE IMPORT
// ============================================================================

import './WoodSpeciesShowcase.styles.css'
