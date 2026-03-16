/**
 * Utility Type Definitions for Vanguard Wooden UI Kit
 * 
 * This module defines utility types for CSS custom properties, style overrides,
 * polymorphic components, and HTML attribute extensions.
 * 
 * @module types/utils
 */

import { ElementType, ComponentPropsWithRef, ComponentPropsWithoutRef, ReactNode, CSSProperties, HTMLAttributes, ButtonHTMLAttributes, InputHTMLAttributes, AnchorHTMLAttributes } from 'react'
import { WoodSpecies, WoodFinish, GrainIntensity, ElevationLevel, SizeVariant, ButtonVariant } from './core'

/**
 * CSS Custom Properties Mapping
 * 
 * Maps wood theme properties to CSS custom property names.
 * 
 * @example
 * const cssVars: CSSCustomPropertiesMap = {
 *   '--wood-color-dark': '#5C4033',
 *   '--wood-color-medium': '#8B6F47',
 *   '--wood-grain-intensity': '0.7'
 * }
 */
export interface CSSCustomPropertiesMap {
  /** Wood color - dark tone */
  '--wood-color-dark'?: string
  /** Wood color - medium tone */
  '--wood-color-medium'?: string
  /** Wood color - light tone */
  '--wood-color-light'?: string
  /** Wood color - gold accent */
  '--wood-color-gold'?: string
  /** Wood finish type */
  '--wood-finish'?: WoodFinish
  /** Wood grain intensity (0-1) */
  '--wood-grain-intensity'?: number | string
  /** Wood grain scale */
  '--wood-grain-scale'?: number | string
  /** Wood grain rotation (deg) */
  '--wood-grain-rotation'?: number | string
  /** Wood texture base frequency X */
  '--wood-texture-frequency-x'?: number | string
  /** Wood texture base frequency Y */
  '--wood-texture-frequency-y'?: number | string
  /** Wood texture octaves */
  '--wood-texture-octaves'?: number | string
  /** Wood texture seed */
  '--wood-texture-seed'?: number | string
  /** Wood texture blend mode */
  '--wood-texture-blend-mode'?: string
  /** Wood elevation level */
  '--wood-elevation'?: ElevationLevel | string
  /** Wood shadow color */
  '--wood-shadow-color'?: string
  /** Wood highlight color */
  '--wood-highlight-color'?: string
  /** Wood lighting intensity */
  '--wood-lighting-intensity'?: number | string
  /** Wood lighting direction X (deg) */
  '--wood-lighting-direction-x'?: number | string
  /** Wood lighting direction Y (deg) */
  '--wood-lighting-direction-y'?: number | string
  /** Wood lighting color temperature (K) */
  '--wood-lighting-temperature'?: number | string
  /** Wood border radius */
  '--wood-border-radius'?: string
  /** Wood border width */
  '--wood-border-width'?: number | string
  /** Wood border color */
  '--wood-border-color'?: string
  /** Wood animation duration */
  '--wood-animation-duration'?: number | string
  /** Wood animation easing */
  '--wood-animation-easing'?: string
  /** Wood opacity */
  '--wood-opacity'?: number | string
  /** Wood transition */
  '--wood-transition'?: string
  /** Component size variant */
  '--wood-size-variant'?: SizeVariant | string
  /** Button variant */
  '--wood-button-variant'?: ButtonVariant | string
  /** Wood species name */
  '--wood-species'?: WoodSpecies | string
  /** Additional custom properties */
  [key: `--${string}`]: string | number | undefined
}

/**
 * Style override configuration
 * 
 * Configuration for overriding default component styles.
 * 
 * @example
 * const styleOverride: StyleOverrideConfig = {
 *   className: 'custom-wood-panel',
 *   cssVars: { '--wood-grain-intensity': 0.8 },
 *   style: { padding: '20px' }
 * }
 */
export interface StyleOverrideConfig {
  /** Additional CSS class names */
  className?: string
  /** CSS custom properties */
  cssVars?: CSSCustomPropertiesMap
  /** Inline styles */
  style?: CSSProperties
  /** Replace all classes */
  classOverride?: string
  /** Merge styles */
  styleMerge?: CSSProperties
}

/**
 * Component style props
 * 
 * Props for styling wood components.
 */
export interface ComponentStyleProps {
  /** CSS class name */
  className?: string
  /** Inline styles */
  style?: CSSProperties & CSSCustomPropertiesMap
  /** CSS custom properties */
  cssVars?: CSSCustomPropertiesMap
  /** Sx prop for styled system */
  sx?: CSSProperties
  /** CSS prop for emotion/styled */
  css?: string
}

/**
 * Polymorphic component type
 *
 * Type for components that can render as different elements.
 *
 * @example
 * const PolymorphicComponent: PolymorphicComponentType<'div', WoodPanelProps> = ...
 */
export type PolymorphicComponentType<
  T extends ElementType = 'div',
  P = Record<string, never>
> = {
  /** Element type to render as */
  as?: T
  /** Children */
  children?: ReactNode
} & P & PolymorphicProps<T>

/**
 * Polymorphic props
 *
 * Props for polymorphic components with proper type inference.
 */
export type PolymorphicProps<T extends ElementType> = {
  /** Element type to render as */
  as?: T
} & ComponentPropsWithRef<T>

/**
 * Polymorphic reference
 *
 * Reference type for polymorphic components.
 */
export type PolymorphicRef<T extends ElementType> = ComponentPropsWithRef<T>['ref']

/**
 * Polymorphic component without ref
 *
 * Polymorphic component type without ref prop.
 */
export type PolymorphicComponentWithoutRef<
  T extends ElementType,
  P = Record<string, never>
> = {
  as?: T
  children?: ReactNode
} & P & ComponentPropsWithoutRef<T>

/**
 * HTML attribute extension
 * 
 * Extended HTML attributes with wood-specific attributes.
 * 
 * @example
 * const attrs: HTMLAttributeExtension<'button'> = {
 *   'data-wood-species': 'oak',
 *   'data-wood-finish': 'satin',
 *   type: 'button'
 * }
 */
export type HTMLAttributeExtension<T extends HTMLElement = HTMLElement> = 
  Record<string, string | number | boolean | undefined>

/**
 * Wood-specific HTML attributes
 * 
 * Custom data attributes for wood components.
 */
export interface WoodHTMLAttributes {
  /** Data attribute for wood species */
  'data-wood-species'?: WoodSpecies
  /** Data attribute for wood finish */
  'data-wood-finish'?: WoodFinish
  /** Data attribute for grain intensity */
  'data-wood-grain-intensity'?: GrainIntensity
  /** Data attribute for elevation level */
  'data-wood-elevation'?: ElevationLevel
  /** Data attribute for size variant */
  'data-wood-size'?: SizeVariant
  /** Data attribute for variant */
  'data-wood-variant'?: string
  /** Data attribute for animated state */
  'data-animated'?: boolean | 'true' | 'false'
  /** Data attribute for loading state */
  'data-loading'?: boolean | 'true' | 'false'
  /** Data attribute for disabled state */
  'data-disabled'?: boolean | 'true' | 'false'
  /** Data attribute for hover state */
  'data-hovered'?: boolean | 'true' | 'false'
  /** Data attribute for focus state */
  'data-focused'?: boolean | 'true' | 'false'
  /** Data attribute for active state */
  'data-active'?: boolean | 'true' | 'false'
  /** Data attribute for selected state */
  'data-selected'?: boolean | 'true' | 'false'
  /** Test ID */
  'data-testid'?: string
  /** Test ID for wood components */
  'data-wood-testid'?: string
}

/**
 * Combined HTML attributes
 * 
 * HTML attributes extended with wood-specific attributes.
 */
export type CombinedHTMLAttributes<T extends HTMLElement = HTMLElement> = 
  HTMLAttributes<T> & 
  WoodHTMLAttributes

/**
 * Button HTML attributes extension
 * 
 * Button element with wood-specific attributes.
 */
export type WoodButtonHTMLAttributes = 
  ButtonHTMLAttributes<HTMLButtonElement> & 
  WoodHTMLAttributes

/**
 * Div HTML attributes extension
 * 
 * Div element with wood-specific attributes.
 */
export type WoodDivHTMLAttributes = 
  HTMLAttributes<HTMLDivElement> & 
  WoodHTMLAttributes

/**
 * Input HTML attributes extension
 * 
 * Input element with wood-specific attributes.
 */
export type WoodInputHTMLAttributes = 
  InputHTMLAttributes<HTMLInputElement> & 
  WoodHTMLAttributes

/**
 * Anchor HTML attributes extension
 * 
 * Anchor element with wood-specific attributes.
 */
export type WoodAnchorHTMLAttributes = 
  AnchorHTMLAttributes<HTMLAnchorElement> & 
  WoodHTMLAttributes

/**
 * Forward ref component type
 *
 * Type for components that forward refs.
 */
export type ForwardRefComponent<T, P = Record<string, never>> = import('react').ForwardRefExoticComponent<
  import('react').PropsWithoutRef<P> & import('react').RefAttributes<T>
>

/**
 * Component with static properties
 *
 * Component type with additional static properties.
 */
export type ComponentWithStatics<P, S = Record<string, never>> = import('react').FC<P> & S

/**
 * Lazy component type
 *
 * Type for lazy-loaded components.
 */
export type LazyComponentType<P> = import('react').LazyExoticComponent<import('react').FC<P>>

/**
 * Component class type
 *
 * Type for class-based components.
 */
export type ComponentClassType<P> = import('react').ComponentClass<P>

/**
 * Render function type
 *
 * Type for render props pattern.
 */
export type RenderFunctionType<P = Record<string, never>> = (props: P) => ReactNode

/**
 * Children render function
 *
 * Render prop function for children.
 */
export type ChildrenRenderFunction<P = Record<string, never>> = (props: P) => ReactNode

/**
 * Component slot type
 *
 * Type for component slots.
 */
export type ComponentSlotType<P = Record<string, never>> = import('react').FC<P> | ReactNode | null

/**
 * Component slot map
 * 
 * Map of slot names to slot components.
 */
export type ComponentSlotMap = Record<string, ComponentSlotType>

/**
 * Variant map type
 * 
 * Map of variant names to configurations.
 */
export type VariantMapType<V extends string, C> = Record<V, C>

/**
 * Size map type
 * 
 * Map of size variants to configurations.
 */
export type SizeMapType<C> = Record<SizeVariant, C>

/**
 * Responsive value type
 * 
 * Value that can be different at different breakpoints.
 */
export type ResponsiveValueType<T> = T | {
  xs?: T
  sm?: T
  md?: T
  lg?: T
  xl?: T
  '2xl'?: T
}

/**
 * Breakpoint type
 * 
 * Available breakpoints for responsive design.
 */
export type BreakpointType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/**
 * Responsive config type
 * 
 * Configuration for responsive values.
 */
export interface ResponsiveConfigType<T> {
  /** Default value */
  default?: T
  /** Value at xs breakpoint */
  xs?: T
  /** Value at sm breakpoint */
  sm?: T
  /** Value at md breakpoint */
  md?: T
  /** Value at lg breakpoint */
  lg?: T
  /** Value at xl breakpoint */
  xl?: T
  /** Value at 2xl breakpoint */
  '2xl'?: T
}

/**
 * Omit type utility
 * 
 * Omits keys from a type.
 */
export type OmitType<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>

/**
 * Pick type utility
 * 
 * Picks keys from a type.
 */
export type PickType<T, K extends keyof T> = Pick<T, K>

/**
 * Partial type utility
 * 
 * Makes all properties optional.
 */
export type PartialType<T> = Partial<T>

/**
 * Required type utility
 * 
 * Makes all properties required.
 */
export type RequiredType<T> = Required<T>

/**
 * Readonly type utility
 * 
 * Makes all properties readonly.
 */
export type ReadonlyType<T> = Readonly<T>

/**
 * Record type utility
 * 
 * Creates an object type with specified keys and value type.
 */
export type RecordType<K extends string | number | symbol, T> = Record<K, T>

/**
 * Exclude type utility
 * 
 * Excludes types from a union.
 */
export type ExcludeType<T, U> = Exclude<T, U>

/**
 * Extract type utility
 * 
 * Extracts types from a union.
 */
export type ExtractType<T, U> = Extract<T, U>

/**
 * Non nullable type utility
 * 
 * Removes null and undefined from a type.
 */
export type NonNullableType<T> = NonNullable<T>

/**
 * Return type utility
 * 
 * Gets the return type of a function.
 */
export type ReturnTypeUtility<T extends (...args: any[]) => any> = ReturnType<T>

/**
 * Parameters type utility
 * 
 * Gets the parameters type of a function.
 */
export type ParametersTypeUtility<T extends (...args: any[]) => any> = Parameters<T>

/**
 * Constructor parameters type utility
 * 
 * Gets the constructor parameters type.
 */
export type ConstructorParametersTypeUtility<T extends abstract new (...args: any[]) => any> = ConstructorParameters<T>

/**
 * Instance type utility
 * 
 * Gets the instance type of a constructor.
 */
export type InstanceTypeUtility<T extends abstract new (...args: any[]) => any> = InstanceType<T>

/**
 * This type utility
 * 
 * Gets the type of 'this' in a function.
 */
export type ThisTypeUtility<T> = ThisType<T>

/**
 * Deep partial type
 * 
 * Makes all properties and nested properties optional.
 */
export type DeepPartialType<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartialType<T[P]> : T[P]
}

/**
 * Deep readonly type
 * 
 * Makes all properties and nested properties readonly.
 */
export type DeepReadonlyType<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonlyType<T[P]> : T[P]
}

/**
 * Merge types
 * 
 * Merges two types together.
 */
export type MergeTypes<T, U> = Omit<T, keyof U> & U

/**
 * Union to intersection
 * 
 * Converts a union type to an intersection type.
 */
export type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (k: infer I) => void ? I : never

/**
 * Keys of type
 * 
 * Gets the keys of a type.
 */
export type KeysOfType<T> = keyof T

/**
 * Value of type
 * 
 * Gets the value type of an object.
 */
export type ValueOfType<T> = T[keyof T]

/**
 * Array element type
 * 
 * Gets the element type of an array.
 */
export type ArrayElementType<T> = T extends (infer U)[] ? U : never

/**
 * Promise resolved type
 * 
 * Gets the resolved type of a promise.
 */
export type PromiseResolvedType<T> = T extends Promise<infer U> ? U : T

/**
 * Function type
 * 
 * Generic function type.
 */
export type FunctionType<T = any> = (...args: any[]) => T

/**
 * Async function type
 * 
 * Generic async function type.
 */
export type AsyncFunctionType<T = any> = (...args: any[]) => Promise<T>

/**
 * Nullable type
 * 
 * Type that can be null or undefined.
 */
export type NullableType<T> = T | null | undefined

/**
 * Optional type
 * 
 * Type that can be undefined.
 */
export type OptionalType<T> = T | undefined

/**
 * Maybe type
 * 
 * Type that can be null, undefined, or the type itself.
 */
export type MaybeType<T> = T | null | undefined

/**
 * One of type
 * 
 * Type that must be one of the specified keys.
 */
export type OneOfType<T, K extends keyof T> = Pick<T, K>

/**
 * Either type
 * 
 * Type that must have either property K1 or K2.
 */
export type EitherType<T, K1 extends keyof T, K2 extends keyof T> = 
  (Pick<T, K1> & Partial<Record<K2, never>>) | 
  (Pick<T, K2> & Partial<Record<K1, never>>)

/**
 * At least one type
 * 
 * Type that must have at least one of the specified keys.
 */
export type AtLeastOneType<T, K extends keyof T> = 
  Pick<T, Exclude<keyof T, K>> & 
  { [P in K]: Pick<T, P> }[K]

/**
 * Exactly one type
 * 
 * Type that must have exactly one of the specified keys.
 */
export type ExactlyOneType<T, K extends keyof T> = 
  Pick<T, Exclude<keyof T, K>> & 
  { [P in K]: Pick<T, P> & Partial<Record<Exclude<K, P>, never>> }[K]
