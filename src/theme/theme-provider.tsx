/**
 * Vanguard Wooden UI Kit - React Theme Provider
 * 
 * Provides theme context and management for React applications.
 * Supports wood species switching, light/dark mode, persistence,
 * and system preference detection.
 * 
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';

import type {
  WoodSpecies,
  ThemeMode,
  ThemeContextType,
  ThemeState,
  ThemeActions,
  ThemePreferences,
  WoodSpeciesConfig,
} from './tokens';

import {
  STORAGE_KEYS,
  woodSpecies,
  woodSpeciesMap,
  getWoodSpeciesOrDefault,
  isValidSpecies,
  safeParsePreferences,
} from './index';

// ==========================================================================
// CONTEXT
// ==========================================================================

/**
 * Theme context with default values
 */
export const themeContext = createContext<ThemeContextType | null>(null);

// ==========================================================================
// HOOKS
// ==========================================================================

/**
 * Get theme preferences from localStorage
 */
function getStoredPreferences(): ThemePreferences | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME_PREFERENCES);
    if (!stored) {
      return null;
    }

    // Use secure parsing and validation
    return safeParsePreferences(stored);
  } catch (error) {
    console.warn('[Security] Failed to retrieve theme preferences:', 
      error instanceof Error ? error.message : 'Unknown error');
    return null;
  }
}

/**
 * Save theme preferences to localStorage
 */
function savePreferences(preferences: ThemePreferences): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    // Validate before saving
    if (!isValidThemePreferences(preferences)) {
      console.warn('[Security] Attempted to save invalid preferences');
      return;
    }

    // Create sanitized object with only allowed fields
    const sanitizedPreferences: ThemePreferences = {
      woodSpecies: preferences.woodSpecies,
      mode: preferences.mode,
      isUserOverride: preferences.isUserOverride,
      lastUpdated: Date.now(), // Always update timestamp
    };

    localStorage.setItem(
      STORAGE_KEYS.THEME_PREFERENCES,
      JSON.stringify(sanitizedPreferences)
    );
  } catch (error) {
    console.warn('[Security] Failed to save theme preferences:', 
      error instanceof Error ? error.message : 'Unknown error');
  }
}

/**
 * Detect system color scheme
 */
function getSystemColorScheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }

  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  return 'light';
}

// ==========================================================================
// PROVIDER COMPONENT
// ==========================================================================

/**
 * Theme provider props
 */
export interface ThemeProviderProps {
  /** Child components */
  children: ReactNode;
  /** Initial wood species (defaults to 'oak') */
  defaultSpecies?: WoodSpecies;
  /** Initial theme mode (defaults to system preference) */
  defaultMode?: ThemeMode;
  /** Enable persistence to localStorage (default: true) */
  persist?: boolean;
  /** Enable system preference detection (default: true) */
  respectSystemPreference?: boolean;
  /** Callback when theme changes */
  onThemeChange?: (state: ThemeState) => void;
  /** Custom CSS class to apply to root element */
  className?: string;
}

/**
 * Theme Provider component
 * 
 * Provides theme context to all child components and manages
 * wood species and theme mode state.
 */
export function ThemeProvider({
  children,
  defaultSpecies = 'oak',
  defaultMode,
  persist = true,
  respectSystemPreference = true,
  onThemeChange,
  _className,
}: ThemeProviderProps): JSX.Element {
  // Initialize state from storage or defaults
  const [state, setState] = useState<ThemeState>(() => {
    const stored = persist ? getStoredPreferences() : null;

    return {
      woodSpecies: stored?.woodSpecies || defaultSpecies,
      mode: stored?.mode || defaultMode || (respectSystemPreference ? getSystemColorScheme() : 'light'),
      isLoading: false,
      isUserOverride: stored?.isUserOverride || false,
    };
  });

  // Update DOM attributes when theme changes
  useEffect(() => {
    const root = document.documentElement;

    // Set wood species
    root.setAttribute('data-wood-species', state.woodSpecies);

    // Set theme mode
    root.setAttribute('data-theme', state.mode);

    // Add/remove dark mode class for compatibility
    if (state.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Add wood species class
    const speciesClass = `wood-${state.woodSpecies}`;
    root.classList.add(speciesClass);

    // Cleanup previous species classes
    const otherSpecies = woodSpecies
      .map((s) => `wood-${s.id}`)
      .filter((c) => c !== speciesClass);
    otherSpecies.forEach((c) => root.classList.remove(c));

    // Persist preferences
    if (persist) {
      savePreferences({
        woodSpecies: state.woodSpecies,
        mode: state.mode,
        isUserOverride: state.isUserOverride,
        lastUpdated: Date.now(),
      });
    }

    // Notify callback
    onThemeChange?.(state);
  }, [state, persist, onThemeChange]);

  // Listen for system preference changes
  useEffect(() => {
    if (!respectSystemPreference || state.isUserOverride) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (!state.isUserOverride) {
        setState((prev) => ({
          ...prev,
          mode: event.matches ? 'dark' : 'light',
        }));
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [respectSystemPreference, state.isUserOverride]);

  // Actions
  const actions = useMemo<ThemeActions>(() => ({
    setWoodSpecies: (species: WoodSpecies) => {
      setState((prev) => ({
        ...prev,
        woodSpecies: species,
        isUserOverride: true,
      }));
    },

    setMode: (mode: ThemeMode) => {
      setState((prev) => ({
        ...prev,
        mode,
        isUserOverride: true,
      }));
    },

    toggleMode: () => {
      setState((prev) => ({
        ...prev,
        mode: prev.mode === 'light' ? 'dark' : 'light',
        isUserOverride: true,
      }));
    },

    resetToSystem: () => {
      setState((prev) => ({
        ...prev,
        mode: getSystemColorScheme(),
        isUserOverride: false,
      }));
    },
  }), []);

  // Helper functions
  const getCurrentSpecies = useCallback((): WoodSpeciesConfig => {
    return getWoodSpeciesOrDefault(state.woodSpecies);
  }, [state.woodSpecies]);

  const getCssVar = useCallback((tokenName: keyof import('./tokens').ThemeTokens): string => {
    return `--${String(tokenName)
      .replace(/([A-Z])/g, '-$1')
      .replace(/^-/, '')
      .toLowerCase()}`;
  }, []);

  const getTokenValue = useCallback((tokenName: keyof import('./tokens').ThemeTokens): string => {
    const cssVar = `--${String(tokenName)
      .replace(/([A-Z])/g, '-$1')
      .replace(/^-/, '')
      .toLowerCase()}`;
    
    if (typeof window !== 'undefined') {
      return getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    }
    
    return '';
  }, []);

  // Context value
  const contextValue = useMemo<ThemeContextType>(
    () => ({
      ...state,
      ...actions,
      availableSpecies: woodSpecies,
      getCurrentSpecies,
      getCssVar,
      getTokenValue,
    }),
    [state, actions, getCurrentSpecies, getCssVar, getTokenValue]
  );

  return (
    <themeContext.Provider value={contextValue}>
      {children}
    </themeContext.Provider>
  );
}

// ==========================================================================
// CONSUMER HOOKS
// ==========================================================================

/**
 * Use theme context
 * 
 * @returns Theme context with state and actions
 * @throws Error if used outside ThemeProvider
 */
export function useTheme(): ThemeContextType {
  const context = useContext(themeContext);

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return context;
}

/**
 * Use wood species from theme context
 * 
 * @returns Current wood species and setter
 */
export function useWoodSpecies(): {
  species: WoodSpecies;
  setSpecies: (species: WoodSpecies) => void;
  config: WoodSpeciesConfig;
} {
  const { woodSpecies: species, setWoodSpecies, getCurrentSpecies } = useTheme();

  return {
    species,
    setSpecies: setWoodSpecies,
    config: getCurrentSpecies(),
  };
}

/**
 * Use theme mode from theme context
 * 
 * @returns Current mode and actions
 */
export function useThemeMode(): {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  isDark: boolean;
  isLight: boolean;
} {
  const { mode, setMode, toggleMode } = useTheme();

  return {
    mode,
    setMode,
    toggleMode,
    isDark: mode === 'dark',
    isLight: mode === 'light',
  };
}

// ==========================================================================
// HOC
// ==========================================================================

/**
 * Props injected by withTheme HOC
 */
export interface WithThemeProps {
  theme: ThemeContextType;
}

/**
 * Higher-order component to inject theme props
 *
 * @param Component - Component to wrap
 * @returns Component with theme props
 */
export function withTheme<P extends WithThemeProps>(
  Component: React.ComponentType<P>
): React.FC<Omit<P, keyof WithThemeProps>> {
  return function ThemedComponent(props) {
    const theme = useTheme();

    return (
      <Component
        {...(props as Omit<P, keyof WithThemeProps>)}
        theme={theme as any}
      />
    );
  };
}

// ==========================================================================
// CONTEXT CONSUMER
// ==========================================================================

/**
 * Theme consumer component for class components
 */
export const ThemeConsumer = themeContext.Consumer;

// ==========================================================================
// UTILITY COMPONENTS
// ==========================================================================

/**
 * Theme toggle button component
 */
export interface ThemeToggleButtonProps {
  /** Custom children */
  children?: ReactNode;
  /** Custom class name */
  className?: string;
  /** Show icon only */
  iconOnly?: boolean;
}

/**
 * Theme toggle button
 */
export function ThemeToggleButton({
  children,
  className = '',
  iconOnly = false,
}: ThemeToggleButtonProps): JSX.Element {
  const { mode, toggleMode } = useThemeMode();

  return (
    <button
      type="button"
      onClick={toggleMode}
      className={`theme-toggle ${className}`}
      aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-default)',
        color: 'var(--text-primary)',
        padding: iconOnly ? 'var(--space-2)' : 'var(--space-2) var(--space-4)',
        borderRadius: 'var(--radius-wood-md)',
        cursor: 'pointer',
        transition: 'all var(--duration-normal) var(--ease-out)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'var(--transform-scale-hover)';
        e.currentTarget.style.background = 'var(--state-hover-overlay)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.background = 'var(--bg-surface)';
      }}
    >
      {children || (
        <span>
          {iconOnly ? (mode === 'light' ? '🌙' : '☀️') : (
            <>
              {mode === 'light' ? '🌙 Dark' : '☀️ Light'} Mode
            </>
          )}
        </span>
      )}
    </button>
  );
}

/**
 * Wood species selector component
 */
export interface WoodSpeciesSelectorProps {
  /** Custom class name */
  className?: string;
  /** Show preview swatches */
  showPreview?: boolean;
  /** Layout mode */
  layout?: 'horizontal' | 'vertical' | 'grid';
}

/**
 * Wood species selector
 */
export function WoodSpeciesSelector({
  className = '',
  showPreview = true,
  layout = 'horizontal',
}: WoodSpeciesSelectorProps): JSX.Element {
  const { woodSpecies: currentSpecies, setWoodSpecies: _setWoodSpecies, availableSpecies } = useTheme();

  const layoutStyles = {
    horizontal: {
      display: 'flex',
      gap: 'var(--gap-sm)',
      flexDirection: 'row' as const,
    },
    vertical: {
      display: 'flex',
      gap: 'var(--gap-sm)',
      flexDirection: 'column' as const,
    },
    grid: {
      display: 'grid',
      gap: 'var(--gap-md)',
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  };

  return (
    <div
      className={`wood-species-selector ${className}`}
      style={layoutStyles[layout]}
      role="group"
      aria-label="Wood species selection"
    >
      {availableSpecies.map((speciesConfig) => (
        <button
          key={speciesConfig.id}
          type="button"
          onClick={() => setSpecies(speciesConfig.id)}
          aria-pressed={currentSpecies === speciesConfig.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--gap-sm)',
            padding: 'var(--space-3)',
            background: currentSpecies === speciesConfig.id
              ? 'var(--state-selected-bg)'
              : 'var(--bg-surface)',
            border: `2px solid ${currentSpecies === speciesConfig.id
              ? 'var(--state-selected-border)'
              : 'var(--border-default)'}`,
            borderRadius: 'var(--radius-wood-md)',
            cursor: 'pointer',
            transition: 'all var(--duration-normal) var(--ease-out)',
          }}
          onMouseEnter={(e) => {
            if (currentSpecies !== speciesConfig.id) {
              e.currentTarget.style.borderColor = 'var(--state-hover-border)';
              e.currentTarget.style.background = 'var(--state-hover-overlay)';
            }
          }}
          onMouseLeave={(e) => {
            if (currentSpecies !== speciesConfig.id) {
              e.currentTarget.style.borderColor = 'var(--border-default)';
              e.currentTarget.style.background = 'var(--bg-surface)';
            }
          }}
        >
          {showPreview && (
            <span
              aria-hidden="true"
              style={{
                width: '24px',
                height: '24px',
                borderRadius: 'var(--radius-full)',
                background: `linear-gradient(135deg, ${speciesConfig.colors.dark}, ${speciesConfig.colors.medium})`,
                border: `1px solid ${speciesConfig.colors.gold}`,
              }}
            />
          )}
          <span style={{ color: 'var(--text-primary)', fontWeight: 'var(--font-weight-medium)' }}>
            {speciesConfig.name}
          </span>
        </button>
      ))}
    </div>
  );
}
