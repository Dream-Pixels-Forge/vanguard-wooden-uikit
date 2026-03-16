/**
 * Vanguard Wooden UI Kit - Type Definitions
 * 
 * Main entry point for all TypeScript type definitions.
 * Re-exports all types from their respective modules for convenient importing.
 * 
 * @module types
 * @example
 * // Import specific types
 * import { WoodSpecies, WoodButtonProps, UseWoodThemeHookReturn } from '@/types'
 * 
 * // Import entire modules
 * import * as CoreTypes from '@/types/core'
 * import * as ComponentTypes from '@/types/components'
 */

// ============================================================================
// Core Types
// ============================================================================
export type {
  /** Wood species enumeration */
  WoodSpecies,
  /** Wood finish types */
  WoodFinish,
  /** Grain intensity levels */
  GrainIntensity,
  /** Elevation levels */
  ElevationLevel,
  /** Size variants */
  SizeVariant,
  /** Toggle size variants */
  ToggleSize,
  /** Perforation patterns */
  PerforationPattern,
  /** Text effects */
  TextEffect,
  /** Button variants */
  ButtonVariant,
  /** Text alignment options */
  TextAlignment,
  /** Border radius presets */
  BorderRadius,
  /** Animation states */
  AnimationState,
  /** Orientation */
  Orientation,
  /** Loading states */
  LoadingState,
} from './core'

// ============================================================================
// Theme Types
// ============================================================================
export type {
  /** Wood color palette */
  WoodColorPalette,
  /** Wood texture configuration */
  WoodTextureConfig,
  /** Grain pattern types */
  GrainPattern,
  /** Complete wood species definition */
  WoodSpeciesDefinition,
  /** Lighting configuration */
  LightingConfig,
  /** Theme context */
  WoodThemeContext,
  /** Theme provider props */
  WoodThemeProviderProps,
  /** Theme hook return type (from theme module) */
  UseWoodThemeReturn,
  /** Predefined wood species registry */
  WoodSpeciesRegistry,
  /** Theme variants */
  ThemeVariant,
  /** Theme variant configuration */
  ThemeVariantConfig,
} from './theme'

// ============================================================================
// Component Props Types
// ============================================================================
export type {
  /** Base props for all wood components */
  WoodComponentBaseProps,
  /** Polymorphic component props */
  PolymorphicProps,
  /** Wood Panel Props */
  WoodPanelProps,
  /** Navigation item */
  NavItem,
  /** Wood Navigation Props */
  WoodNavigationProps,
  /** Wood Button Props */
  WoodButtonProps,
  /** Card slot configuration */
  CardSlotProps,
  /** Wood Card Props */
  WoodCardProps,
  /** Wood Species Showcase Props */
  WoodSpeciesShowcaseProps,
  /** Wood Texture Display Props */
  WoodTextureDisplayProps,
  /** Interactive state */
  InteractiveStateProps,
  /** Accessibility props */
  AccessibilityProps,
  /** Combined component props */
  ComponentProps,
} from './components'

// ============================================================================
// Hook Types
// ============================================================================
export type {
  /** Wood texture generation options */
  WoodTextureOptions,
  /** Canvas context for texture rendering */
  WoodCanvasContext,
  /** Use Wood Texture Hook Return Type */
  UseWoodTextureReturn,
  /** Grain effect configuration */
  GrainEffectConfig,
  /** Grain effect state */
  GrainEffectState,
  /** Use Grain Effect Hook Return Type */
  UseGrainEffectReturn,
  /** Theme provider state */
  WoodThemeState,
  /** Theme actions */
  WoodThemeActions,
  /** Use Wood Theme Hook Return Type (from hooks module) */
  UseWoodThemeHookReturn,
  /** Animation hook options */
  WoodAnimationOptions,
  /** Animation state */
  WoodAnimationState,
  /** Use Wood Animation Hook Return Type */
  UseWoodAnimationReturn,
  /** Intersection observer hook return */
  UseWoodIntersectionReturn,
  /** Responsive hook return */
  UseWoodResponsiveReturn,
} from './hooks'

// ============================================================================
// Utility Types
// ============================================================================
export type {
  /** CSS Custom Properties Mapping */
  CSSCustomPropertiesMap,
  /** Style override configuration */
  StyleOverrideConfig,
  /** Component style props */
  ComponentStyleProps,
  /** Polymorphic component type */
  PolymorphicComponentType,
  /** Polymorphic props */
  PolymorphicProps as PolymorphicPropsUtil,
  /** Polymorphic reference */
  PolymorphicRef,
  /** Polymorphic component without ref */
  PolymorphicComponentWithoutRef,
  /** HTML attribute extension */
  HTMLAttributeExtension,
  /** Wood-specific HTML attributes */
  WoodHTMLAttributes,
  /** Combined HTML attributes */
  CombinedHTMLAttributes,
  /** Button HTML attributes extension */
  WoodButtonHTMLAttributes,
  /** Div HTML attributes extension */
  WoodDivHTMLAttributes,
  /** Input HTML attributes extension */
  WoodInputHTMLAttributes,
  /** Anchor HTML attributes extension */
  WoodAnchorHTMLAttributes,
  /** Forward ref component type */
  ForwardRefComponent,
  /** Component with static properties */
  ComponentWithStatics,
  /** Lazy component type */
  LazyComponentType,
  /** Component class type */
  ComponentClassType,
  /** Render function type */
  RenderFunctionType,
  /** Children render function */
  ChildrenRenderFunction,
  /** Component slot type */
  ComponentSlotType,
  /** Component slot map */
  ComponentSlotMap,
  /** Variant map type */
  VariantMapType,
  /** Size map type */
  SizeMapType,
  /** Responsive value type */
  ResponsiveValueType,
  /** Breakpoint type */
  BreakpointType,
  /** Responsive config type */
  ResponsiveConfigType,
  /** Omit type utility */
  OmitType,
  /** Pick type utility */
  PickType,
  /** Partial type utility */
  PartialType,
  /** Required type utility */
  RequiredType,
  /** Readonly type utility */
  ReadonlyType,
  /** Record type utility */
  RecordType,
  /** Exclude type utility */
  ExcludeType,
  /** Extract type utility */
  ExtractType,
  /** Non nullable type utility */
  NonNullableType,
  /** Return type utility */
  ReturnTypeUtility,
  /** Parameters type utility */
  ParametersTypeUtility,
  /** Constructor parameters type utility */
  ConstructorParametersTypeUtility,
  /** Instance type utility */
  InstanceTypeUtility,
  /** This type utility */
  ThisTypeUtility,
  /** Deep partial type */
  DeepPartialType,
  /** Deep readonly type */
  DeepReadonlyType,
  /** Merge types */
  MergeTypes,
  /** Union to intersection */
  UnionToIntersection,
  /** Keys of type */
  KeysOfType,
  /** Value of type */
  ValueOfType,
  /** Array element type */
  ArrayElementType,
  /** Promise resolved type */
  PromiseResolvedType,
  /** Function type */
  FunctionType,
  /** Async function type */
  AsyncFunctionType,
  /** Nullable type */
  NullableType,
  /** Optional type */
  OptionalType,
  /** Maybe type */
  MaybeType,
  /** One of type */
  OneOfType,
  /** Either type */
  EitherType,
  /** At least one type */
  AtLeastOneType,
  /** Exactly one type */
  ExactlyOneType,
} from './utils'

// ============================================================================
// Type Aliases for Common Combinations
// ============================================================================

/**
 * All wood component props types
 * 
 * Union of all component props types for generic handling.
 */
export type AnyWoodComponentProps = 
  | WoodPanelProps
  | WoodButtonProps
  | WoodCardProps
  | WoodNavigationProps
  | WoodSpeciesShowcaseProps

/**
 * All hook return types
 * 
 * Union of all hook return types for generic handling.
 */
export type AnyWoodHookReturn = 
  | UseWoodTextureReturn
  | UseGrainEffectReturn
  | UseWoodThemeHookReturn
  | UseWoodAnimationReturn
  | UseWoodIntersectionReturn
  | UseWoodResponsiveReturn

/**
 * Theme-related types
 * 
 * Union of all theme-related types.
 */
export type AnyWoodThemeType = 
  | WoodThemeContext
  | WoodThemeState
  | WoodThemeActions
  | WoodSpeciesDefinition
  | WoodColorPalette
  | WoodTextureConfig
  | LightingConfig

/**
 * Core enumeration types
 * 
 * Union of all core enumeration types.
 */
export type AnyWoodEnumType = 
  | WoodSpecies
  | WoodFinish
  | GrainIntensity
  | ElevationLevel
  | SizeVariant
  | ButtonVariant
  | TextAlignment
  | BorderRadius
  | AnimationState
  | Orientation
  | LoadingState
  | GrainPattern
  | ThemeVariant
  | BreakpointType

// ============================================================================
// Module Augmentation for React
// ============================================================================

/**
 * React module augmentation
 * 
 * Extends React types with wood-specific attributes.
 */
declare module 'react' {
  interface HTMLAttributes<T> {
    /** Wood species data attribute */
    'data-wood-species'?: WoodSpecies
    /** Wood finish data attribute */
    'data-wood-finish'?: WoodFinish
    /** Grain intensity data attribute */
    'data-wood-grain-intensity'?: GrainIntensity
    /** Elevation level data attribute */
    'data-wood-elevation'?: ElevationLevel
    /** Size variant data attribute */
    'data-wood-size'?: SizeVariant
    /** Variant data attribute */
    'data-wood-variant'?: string
    /** Animated state data attribute */
    'data-animated'?: boolean
    /** Loading state data attribute */
    'data-loading'?: boolean
    /** Disabled state data attribute */
    'data-disabled'?: boolean
    /** Wood component test ID */
    'data-wood-testid'?: string
  }

  interface CSSProperties {
    /** Wood color - dark tone */
    '--wood-color-dark'?: string
    /** Wood color - medium tone */
    '--wood-color-medium'?: string
    /** Wood color - light tone */
    '--wood-color-light'?: string
    /** Wood color - gold accent */
    '--wood-color-gold'?: string
    /** Wood grain intensity */
    '--wood-grain-intensity'?: string | number
    /** Wood grain scale */
    '--wood-grain-scale'?: string | number
    /** Wood grain rotation */
    '--wood-grain-rotation'?: string | number
    /** Wood elevation */
    '--wood-elevation'?: string
    /** Wood finish */
    '--wood-finish'?: string
    /** Wood texture frequency X */
    '--wood-texture-frequency-x'?: string | number
    /** Wood texture frequency Y */
    '--wood-texture-frequency-y'?: string | number
    /** Wood lighting intensity */
    '--wood-lighting-intensity'?: string | number
    /** Wood animation duration */
    '--wood-animation-duration'?: string | number
    /** Wood opacity */
    '--wood-opacity'?: string | number
  }
}
