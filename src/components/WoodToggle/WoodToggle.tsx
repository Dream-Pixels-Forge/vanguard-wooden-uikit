/**
 * WoodToggle Component
 *
 * Physics-based toggle switch with realistic wood texture and tactile feedback.
 * Features spring animation, sound effects, and multiple wood species.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import React, { forwardRef, useState, useCallback, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { WoodToggleProps } from './WoodToggle.types';
import { useWoodTextureCSS } from '../../hooks/useWoodTexture';
import { sanitizeClassName } from '../../utils/security';

/**
 * WoodToggle Component
 */
export const WoodToggle = forwardRef<HTMLButtonElement, WoodToggleProps>(
  function WoodToggle(props, ref) {
    const {
      // Wood properties
      species = 'oak',
      finish = 'natural',
      grainIntensity = 'medium',

      // Toggle properties
      checked = false,
      defaultChecked,
      onCheckedChange,
      disabled = false,
      loading = false,
      size = 'md',
      showScrews = false,
      withPhysics = true,
      withSound = false,
      label,
      labelPosition = 'right',

      // Styling
      className,
      style,

      // HTML attributes
      id,
      name,
      value,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...rest
    } = props;

    // Internal state
    const [internalChecked, setInternalChecked] = useState(checked || defaultChecked || false);
    const [isPressed, setIsPressed] = useState(false);
    const [animationPhase, setAnimationPhase] = useState<'idle' | 'moving' | 'settled'>('idle');
    
    const isChecked = checked !== undefined ? checked : internalChecked;
    const toggleRef = useRef<HTMLButtonElement>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Generate wood texture CSS
    const woodCSSVars = useWoodTextureCSS(species, finish, grainIntensity);

    // Size configuration
    const sizeConfig = {
      sm: { width: 48, height: 28, knob: 24 },
      md: { width: 64, height: 36, knob: 30 },
      lg: { width: 80, height: 44, knob: 38 },
      xl: { width: 96, height: 52, knob: 46 },
    };

    const currentSize = sizeConfig[size];

    // Physics simulation
    const [knobPosition, setKnobPosition] = useState(isChecked ? 1 : 0);
    const [velocity, setVelocity] = useState(0);
    const [compression, setCompression] = useState(0);

    // Sound effect - disabled in useEffect deps to avoid re-creation
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
      if (withSound && typeof window !== 'undefined') {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          audioRef.current = new AudioContext();
        }
      }
      return () => {
        if (audioRef.current) {
          (audioRef.current as any).close?.();
        }
      };
    }, [withSound]);

    // Play click sound
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const playClickSound = useCallback(() => {
      if (!audioRef.current) return;

      try {
        const ctx = audioRef.current as any as AudioContext;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.1);
      } catch (e) {
        // Silent fail for audio
      }
    }, []);

    // Handle toggle click with physics
    const handleClick = useCallback(() => {
      if (disabled || loading) return;

      // Play sound
      playClickSound();

      // Update state
      const newChecked = !isChecked;
      setInternalChecked(newChecked);
      onCheckedChange?.(newChecked);

      // Physics animation
      if (withPhysics) {
        setAnimationPhase('moving');
        
        // Initial velocity based on direction
        const direction = newChecked ? 1 : -1;
        setVelocity(direction * 0.8);
        
        // Compression effect on press
        setCompression(0.3);
        
        // Animate to settled state
        const startTime = Date.now();
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / 400, 1);
          
          // Easing function (ease-out-back)
          const eased = 1 - Math.pow(1 - progress, 3);
          const overshoot = newChecked ? 1.1 : -0.1;
          
          if (progress < 1) {
            setKnobPosition(newChecked ? eased * overshoot : 1 - eased * Math.abs(overshoot - 1));
            setVelocity(direction * (1 - progress) * 0.5);
            setCompression(0.3 * (1 - progress));
            requestAnimationFrame(animate);
          } else {
            setKnobPosition(newChecked ? 1 : 0);
            setVelocity(0);
            setCompression(0);
            setAnimationPhase('settled');
            setTimeout(() => setAnimationPhase('idle'), 100);
          }
        };
        
        requestAnimationFrame(animate);
      } else {
        setKnobPosition(isChecked ? 0 : 1);
      }
    }, [isChecked, disabled, loading, withPhysics, withSound, onCheckedChange, playClickSound]);

    // Handle press down
    const handleMouseDown = useCallback(() => {
      if (!disabled && !loading) {
        setIsPressed(true);
        if (withPhysics) {
          setCompression(0.2);
        }
      }
    }, [disabled, loading, withPhysics]);

    // Handle press release
    const handleMouseUp = useCallback(() => {
      setIsPressed(false);
      if (withPhysics) {
        setCompression(0);
      }
    }, [withPhysics]);

    // Generate screw positions
    const screws = showScrews ? [
      { top: 4, left: 4 },
      { top: 4, right: 4 },
      { bottom: 4, left: 4 },
      { bottom: 4, right: 4 },
    ] : [];

    // Sanitize user-provided className to prevent XSS/CSS injection
    const safeClassName = sanitizeClassName(className);

    // CSS classes
    const classes = cn(
      'wood-toggle',
      `wood-toggle--${size}`,
      `wood-toggle--${species}`,
      {
        'wood-toggle--checked': isChecked,
        'wood-toggle--unchecked': !isChecked,
        'wood-toggle--disabled': disabled,
        'wood-toggle--loading': loading,
        'wood-toggle--pressed': isPressed,
        'wood-toggle--physics': withPhysics,
        'wood-toggle--with-screws': showScrews,
        'wood-toggle--label-left': labelPosition === 'left',
        'wood-toggle--label-right': labelPosition === 'right',
      },
      safeClassName
    );

    return (
      <button
        ref={(node) => {
          toggleRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        id={id}
        name={name}
        value={value ? value : isChecked ? 'on' : 'off'}
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-label={ariaLabel || label}
        aria-labelledby={ariaLabelledBy}
        aria-disabled={disabled || loading}
        disabled={disabled || loading}
        className={classes}
        style={{
          ...woodCSSVars,
          '--toggle-width': `${currentSize.width}px`,
          '--toggle-height': `${currentSize.height}px`,
          '--knob-size': `${currentSize.knob}px`,
          '--knob-position': knobPosition,
          '--knob-velocity': velocity,
          '--compression-amount': compression,
          ...style,
        }}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        {...rest}
      >
        {/* Decorative screws */}
        {showScrews && (
          <div className="wood-toggle__screws" aria-hidden="true">
            {screws.map((pos, idx) => (
              <div
                key={idx}
                className="wood-toggle__screw"
                style={pos}
              >
                <div className="wood-toggle__screw-head" />
              </div>
            ))}
          </div>
        )}

        {/* Toggle track */}
        <div className="wood-toggle__track">
          {/* Status indicators */}
          <span className="wood-toggle__indicator wood-toggle__indicator--on">
            {withPhysics ? '●' : 'I'}
          </span>
          <span className="wood-toggle__indicator wood-toggle__indicator--off">
            {withPhysics ? '○' : 'O'}
          </span>
        </div>

        {/* Toggle knob with physics */}
        <div
          className={cn('wood-toggle__knob', {
            'wood-toggle__knob--moving': animationPhase === 'moving',
          })}
          style={{
            transform: `translateX(${(isChecked ? 1 : 0) * (currentSize.width - currentSize.knob)}px)`,
          }}
        >
          {/* Knob texture detail */}
          <div className="wood-toggle__knob-grip" />
        </div>

        {/* Loading spinner */}
        {loading && (
          <div className="wood-toggle__loading" aria-label="Loading">
            <div className="wood-toggle__spinner" />
          </div>
        )}

        {/* Label */}
        {label && (
          <span className="wood-toggle__label">{label}</span>
        )}
      </button>
    );
  }
);

WoodToggle.displayName = 'WoodToggle';

// Import styles
import './WoodToggle.styles.css';
