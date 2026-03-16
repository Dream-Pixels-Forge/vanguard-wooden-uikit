/**
 * Vanguard Wooden UI Kit - Wood Species Configurations
 * 
 * Complete configurations for all wood species including color palettes,
 * texture filter parameters, grain patterns, and usage recommendations.
 * 
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import type { WoodSpeciesConfig } from './tokens';

// ==========================================================================
// WOOD SPECIES CONFIGURATIONS
// ==========================================================================

/**
 * OAK - Warm, prominent grain, golden tones
 * 
 * Oak is known for its distinctive open grain pattern and warm golden-brown
 * coloration. It features prominent growth rings and occasional medullary
 * rays that create a characteristic "ray fleck" pattern.
 */
export const oak: WoodSpeciesConfig = {
  id: 'oak',
  name: 'Oak',
  description: 'Warm and inviting with prominent grain patterns and golden undertones. Oak brings a classic, timeless elegance to any interface.',
  colors: {
    dark: '#3d2817',
    medium: '#8b6f47',
    light: '#d4b483',
    gold: '#c9a959',
    goldMuted: 'rgba(201, 169, 89, 0.3)',
  },
  filters: {
    baseFrequency: 0.015,
    numOctaves: 4,
    seed: 42,
    grainScale: 1.2,
    grainRotation: 0,
    growthRingSpacing: 80,
    growthRingWidth: 2,
    knotFrequency: 0.008,
    knotSize: 12,
    knotBlur: 3,
  },
  grainPattern: 'Prominent open grain with distinctive ray flecks. Strong, wavy grain lines with occasional mineral streaks. Visible medullary rays create characteristic silver patterns when quarter-sawn.',
  recommendedUses: [
    'Primary navigation and headers',
    'Card backgrounds for content-heavy sections',
    'Button components for primary actions',
    'Dashboard and admin interfaces',
    'Traditional and classic themed applications',
    'E-commerce product cards',
  ],
  className: 'wood-oak',
  dataAttribute: 'oak',
};

/**
 * WALNUT - Dark, fine grain, chocolate tones
 * 
 * Walnut is prized for its rich, dark chocolate-brown color and fine,
 * straight grain. It often features subtle purple undertones and
 * occasional burl patterns that add visual interest.
 */
export const walnut: WoodSpeciesConfig = {
  id: 'walnut',
  name: 'Walnut',
  description: 'Sophisticated and refined with deep chocolate tones and subtle grain. Walnut exudes luxury and modern elegance.',
  colors: {
    dark: '#2a1f1a',
    medium: '#5c4033',
    light: '#a08060',
    gold: '#8b7355',
    goldMuted: 'rgba(139, 115, 85, 0.3)',
  },
  filters: {
    baseFrequency: 0.02,
    numOctaves: 5,
    seed: 17,
    grainScale: 0.8,
    grainRotation: 5,
    growthRingSpacing: 60,
    growthRingWidth: 1.5,
    knotFrequency: 0.005,
    knotSize: 8,
    knotBlur: 2,
  },
  grainPattern: 'Fine, straight grain with occasional gentle waves. Subtle, uniform texture with minimal contrast. May feature crotch figures and burl patterns in premium cuts. Smooth, refined appearance.',
  recommendedUses: [
    'Premium and luxury product interfaces',
    'Dark mode themes',
    'Financial and banking applications',
    'Professional portfolio websites',
    'High-end e-commerce experiences',
    'Executive dashboards',
    'Legal and consulting firm websites',
  ],
  className: 'wood-walnut',
  dataAttribute: 'walnut',
};

/**
 * CHERRY - Reddish-brown, subtle grain, warm
 * 
 * Cherry wood is characterized by its warm reddish-brown hue that
 * deepens with age and exposure to light. It has a fine, closed grain
 * with subtle figuring and a smooth, satiny texture.
 */
export const cherry: WoodSpeciesConfig = {
  id: 'cherry',
  name: 'Cherry',
  description: 'Warm and welcoming with rich reddish-brown tones. Cherry develops a beautiful patina over time, symbolizing growth and maturity.',
  colors: {
    dark: '#4a2820',
    medium: '#8b4533',
    light: '#c97859',
    gold: '#b86848',
    goldMuted: 'rgba(184, 104, 72, 0.3)',
  },
  filters: {
    baseFrequency: 0.012,
    numOctaves: 3,
    seed: 73,
    grainScale: 1,
    grainRotation: -3,
    growthRingSpacing: 100,
    growthRingWidth: 1,
    knotFrequency: 0.003,
    knotSize: 6,
    knotBlur: 4,
  },
  grainPattern: 'Fine, closed grain with subtle, straight patterns. Smooth texture with minimal figure. Occasional pin knots and small gum pockets add character. Warm, uniform coloration with gentle variations.',
  recommendedUses: [
    'Educational platforms and e-learning',
    'Healthcare and wellness applications',
    'Food and recipe websites',
    'Hospitality and travel interfaces',
    'Community and social platforms',
    'Lifestyle and personal blogs',
    'Family-oriented applications',
  ],
  className: 'wood-cherry',
  dataAttribute: 'cherry',
};

/**
 * MAHOGANY - Deep red-brown, straight grain, luxurious
 * 
 * Mahogany is renowned for its deep, rich red-brown color and
 * exceptional workability. It features a straight, fine grain
 * with a natural luster that conveys opulence and sophistication.
 */
export const mahogany: WoodSpeciesConfig = {
  id: 'mahogany',
  name: 'Mahogany',
  description: 'Opulent and distinguished with deep red-brown tones. Mahogany represents luxury, craftsmanship, and timeless sophistication.',
  colors: {
    dark: '#3a1f1a',
    medium: '#6b3027',
    light: '#a05040',
    gold: '#8b4030',
    goldMuted: 'rgba(139, 64, 48, 0.3)',
  },
  filters: {
    baseFrequency: 0.018,
    numOctaves: 4,
    seed: 91,
    grainScale: 1.1,
    grainRotation: 2,
    growthRingSpacing: 70,
    growthRingWidth: 1.8,
    knotFrequency: 0.006,
    knotSize: 10,
    knotBlur: 2.5,
  },
  grainPattern: 'Straight, fine grain with interlocking patterns. Ribbon stripe figure common in quarter-sawn stock. Natural luster creates depth and dimension. Occasional mottle and fiddleback figure in premium grades.',
  recommendedUses: [
    'Luxury brand websites',
    'High-end real estate platforms',
    'Premium subscription services',
    'Art gallery and museum websites',
    'Fine dining and culinary experiences',
    'Jewelry and watch e-commerce',
    'Executive and C-level dashboards',
    'Legal and financial premium tiers',
  ],
  className: 'wood-mahogany',
  dataAttribute: 'mahogany',
};

// ==========================================================================
// SPECIES COLLECTION
// ==========================================================================

/**
 * Array of all available wood species configurations
 */
export const woodSpecies: WoodSpeciesConfig[] = [oak, walnut, cherry, mahogany];

/**
 * Map of species ID to configuration for quick lookup
 */
export const woodSpeciesMap: Record<string, WoodSpeciesConfig> = {
  oak,
  walnut,
  cherry,
  mahogany,
};

/**
 * Get wood species configuration by ID
 * @param speciesId - The species identifier
 * @returns The wood species configuration or undefined if not found
 */
export function getWoodSpecies(speciesId: string): WoodSpeciesConfig | undefined {
  return woodSpeciesMap[speciesId];
}

/**
 * Get wood species configuration by ID with fallback to oak
 * @param speciesId - The species identifier
 * @returns The wood species configuration, defaults to oak if not found
 */
export function getWoodSpeciesOrDefault(speciesId: string): WoodSpeciesConfig {
  return woodSpeciesMap[speciesId] || oak;
}

/**
 * Check if a species ID is valid
 * @param speciesId - The species identifier to validate
 * @returns True if the species exists
 */
export function isValidSpecies(speciesId: string): speciesId is 'oak' | 'walnut' | 'cherry' | 'mahogany' {
  return speciesId in woodSpeciesMap;
}

// ==========================================================================
// SPECIES COMPARISON UTILITIES
// ==========================================================================

/**
 * Compare two wood species by their darkness (average color value)
 * @param a - First species
 * @param b - Second species
 * @returns Negative if a is darker, positive if b is darker, 0 if equal
 */
export function compareDarkness(a: WoodSpeciesConfig, b: WoodSpeciesConfig): number {
  const getBrightness = (hex: string): number => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000;
  };

  const brightnessA = getBrightness(a.colors.dark);
  const brightnessB = getBrightness(b.colors.dark);

  return brightnessA - brightnessB;
}

/**
 * Compare two wood species by their warmth (red channel dominance)
 * @param a - First species
 * @param b - Second species
 * @returns Negative if a is warmer, positive if b is warmer, 0 if equal
 */
export function compareWarmth(a: WoodSpeciesConfig, b: WoodSpeciesConfig): number {
  const getWarmth = (hex: string): number => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return r - b; // Higher red vs blue ratio = warmer
  };

  const warmthA = getWarmth(a.colors.medium);
  const warmthB = getWarmth(b.colors.medium);

  return warmthA - warmthB;
}

/**
 * Compare two wood species by their grain prominence
 * @param a - First species
 * @param b - Second species
 * @returns Negative if a has more prominent grain, positive if b does
 */
export function compareGrainProminence(a: WoodSpeciesConfig, b: WoodSpeciesConfig): number {
  // Higher baseFrequency and numOctaves = more prominent grain
  const prominenceA = a.filters.baseFrequency * a.filters.numOctaves;
  const prominenceB = b.filters.baseFrequency * b.filters.numOctaves;

  return prominenceB - prominenceA; // Higher = more prominent
}

// ==========================================================================
// EXTENSIBILITY UTILITIES
// ==========================================================================

/**
 * Create a custom wood species configuration
 * @param config - Partial configuration to merge with defaults
 * @returns Complete wood species configuration
 */
export function createCustomWoodSpecies(
  config: Partial<WoodSpeciesConfig> & { id: string; name: string }
): WoodSpeciesConfig {
  return {
    id: config.id as any,
    name: config.name,
    description: config.description || 'Custom wood species',
    colors: {
      dark: config.colors?.dark || '#4a3728',
      medium: config.colors?.medium || '#7c5a3a',
      light: config.colors?.light || '#b8956a',
      gold: config.colors?.gold || '#9c7a4a',
      goldMuted: config.colors?.goldMuted || 'rgba(156, 122, 74, 0.3)',
    },
    filters: {
      baseFrequency: config.filters?.baseFrequency || 0.015,
      numOctaves: config.filters?.numOctaves || 4,
      seed: config.filters?.seed || Math.floor(Math.random() * 100),
      grainScale: config.filters?.grainScale || 1,
      grainRotation: config.filters?.grainRotation || 0,
      growthRingSpacing: config.filters?.growthRingSpacing || 80,
      growthRingWidth: config.filters?.growthRingWidth || 1.5,
      knotFrequency: config.filters?.knotFrequency || 0.005,
      knotSize: config.filters?.knotSize || 10,
      knotBlur: config.filters?.knotBlur || 3,
    },
    grainPattern: config.grainPattern || 'Custom grain pattern',
    recommendedUses: config.recommendedUses || ['General purpose'],
    className: config.className || `wood-${config.id}`,
    dataAttribute: config.dataAttribute || config.id,
  };
}
