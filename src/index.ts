// Vanguard Wooden UI Kit
// Procedurally-generated wood texture components

// Components
export { WoodPanel } from './components/WoodPanel'
export { WoodButton } from './components/WoodButton'
export { WoodCard } from './components/WoodCard'
export { WoodNavigation } from './components/WoodNavigation'
export { WoodSpeciesShowcase } from './components/WoodSpeciesShowcase'
export { WoodToggle } from './components/WoodToggle'

// Hooks
export { useWoodTexture, useWoodTextureCSS } from './hooks/useWoodTexture'
export type { UseWoodTextureOptions, UseWoodTextureReturn } from './hooks/useWoodTexture'

// Theme
export { ThemeProvider, useTheme } from './theme/theme-provider'
export { woodSpecies } from './theme/woodSpecies'

// Types
export type {
  WoodSpecies,
  WoodFinish,
  GrainIntensity,
  ElevationLevel,
  SizeVariant,
  ButtonVariant,
  ToggleSize,
  PerforationPattern,
  TextEffect,
} from './types'

// Utilities
export { cn } from './lib/utils'

// Styles
import './theme/tokens.css'
