import React, { forwardRef, useMemo } from 'react';
import { clsx } from 'clsx';
import { WoodButtonProps } from './WoodButton.types';
import { sanitizeClassName } from '../../utils/security';

/**
 * WoodButton Component
 *
 * Interactive button with authentic wood texture and tactile feedback.
 * Features multiple variants, sizes, loading states, perforated patterns,
 * embossed text, inverted colors, and decorative screws.
 *
 * @example
 * ```tsx
 * <WoodButton 
 *   species="oak" 
 *   variant="primary" 
 *   perforated
 *   textEffect="embossed"
 *   onClick={handleClick}
 * >
 *   Click Me
 * </WoodButton>
 * ```
 */
export const WoodButton = forwardRef<HTMLButtonElement, WoodButtonProps>(
  (
    {
      species = 'oak',
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className = '',
      disabled,
      children,
      perforated = false,
      perforationPattern = 'dots',
      perforationDensity = 0.3,
      textEffect = 'flat',
      inverted = false,
      showScrews = false,
      withDepth = false,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    // Generate screw positions
    const screwPositions = useMemo(() => [
      { top: 8, left: 8, className: 'wood-button--screw-tl' },
      { top: 8, right: 8, className: 'wood-button--screw-tr' },
      { bottom: 8, left: 8, className: 'wood-button--screw-bl' },
      { bottom: 8, right: 8, className: 'wood-button--screw-br' },
    ], []);

    // Sanitize user-provided className to prevent XSS/CSS injection
    const safeClassName = sanitizeClassName(className);

    // Build CSS classes with sanitized input
    const classes = clsx(
      'wood-button',
      `wood-${species}`,
      `variant-${variant}`,
      `size-${size}`,
      {
        'full-width': fullWidth,
        'is-loading': isLoading,
        'wood-button--perforated': perforated,
        [`wood-button--perforation-${perforationPattern}`]: perforated,
        [`wood-button--text-${textEffect}`]: textEffect !== 'flat',
        'wood-button--inverted': inverted,
        'wood-button--with-depth': withDepth,
      },
      safeClassName
    );

    // Build inline styles
    const inlineStyles: React.CSSProperties & Record<string, string | number> = {
      '--perforation-density': perforationDensity.toString(),
    };

    return (
      <button
        ref={ref}
        className={classes}
        style={inlineStyles}
        disabled={isDisabled}
        aria-busy={isLoading}
        {...props}
      >
        {/* Decorative screws */}
        {showScrews && (
          <div className="wood-button__screws" aria-hidden="true">
            {screwPositions.map((pos, idx) => (
              <div
                key={idx}
                className={`wood-button__screw ${pos.className}`}
                style={pos}
              >
                <div className="wood-button__screw-head" />
              </div>
            ))}
          </div>
        )}

        {/* Perforation overlay */}
        {perforated && <div className="wood-button__perforation-overlay" aria-hidden="true" />}

        {isLoading ? (
          <>
            <span className="sr-only">Loading</span>
            <span className="wood-button-spinner" aria-hidden="true">
              ⟳
            </span>
            <span className="wood-button__content">{children}</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="wood-button-icon-left">{leftIcon}</span>}
            <span className="wood-button__content">{children}</span>
            {rightIcon && <span className="wood-button-icon-right">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

WoodButton.displayName = 'WoodButton';

// Import enhanced styles
import './WoodButton.enhanced.css';
