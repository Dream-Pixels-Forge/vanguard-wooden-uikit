/**
 * WoodPanel Component Stories
 *
 * Storybook stories showcasing the WoodPanel component variants,
 * configurations, and use cases.
 *
 * @version 1.0.0
 * @author Vanguard UI Kit Team
 */

import type { Meta, StoryObj } from '@storybook/react'
import { WoodPanel } from './WoodPanel'
import type { WoodPanelProps } from './WoodPanel.types'

/**
 * WoodPanel is a foundational container component that applies authentic wood textures
 * to any content area using procedural SVG filters and CSS custom properties.
 *
 * **Features:**
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity (low, medium, high, or numeric 0-1)
 * - Optional grain animation
 * - Multiple padding and border options
 * - Full accessibility support
 * - Performance optimized with memoization
 *
 * **Anatomy:**
 * - Base panel with wood texture background
 * - Content wrapper
 * - SVG filter definition (hidden)
 * - CSS custom properties for theming
 */
const meta = {
  title: 'Components/WoodPanel',
  component: WoodPanel,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
WoodPanel is the foundational container component in the Vanguard Wooden UI Kit.
It applies authentic wood textures using procedural SVG filters and CSS custom properties.

The component supports all wood species (Oak, Walnut, Cherry, Mahogany) with various
finish options and grain intensities. It's fully accessible and performance-optimized.
        `.trim(),
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    // Wood properties
    species: {
      control: 'select',
      options: ['oak', 'walnut', 'cherry', 'mahogany'],
      description: 'Wood species for the texture',
      table: {
        defaultValue: { summary: 'oak' },
      },
    },
    finish: {
      control: 'select',
      options: ['natural', 'matte', 'satin', 'gloss'],
      description: 'Surface finish type',
      table: {
        defaultValue: { summary: 'natural' },
      },
    },
    grainIntensity: {
      control: { type: 'select' },
      options: ['low', 'medium', 'high'],
      description: 'Grain pattern intensity',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },

    // Layout
    padding: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Internal padding size',
      table: {
        defaultValue: { summary: 'md' },
      },
    },
    textAlign: {
      control: 'select',
      options: ['left', 'center', 'right'],
      description: 'Text alignment',
    },
    borderRadius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl', 'full'],
      description: 'Border radius preset',
      table: {
        defaultValue: { summary: 'md' },
      },
    },
    border: {
      control: 'select',
      options: ['none', 'subtle', 'default', 'strong', 'gold'],
      description: 'Border style variant',
      table: {
        defaultValue: { summary: 'none' },
      },
    },

    // Animation
    animated: {
      control: 'boolean',
      description: 'Enable wood grain animation',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    hoverable: {
      control: 'boolean',
      description: 'Enable hover elevation effect',
      table: {
        defaultValue: { summary: 'false' },
      },
    },

    // Content
    children: {
      control: 'text',
      description: 'Panel content',
    },
  },
} satisfies Meta<typeof WoodPanel>

export default meta
type Story = StoryObj<typeof meta>

// ==========================================================================
// BASIC STORIES
// ==========================================================================

/**
 * ### Default
 *
 * The default WoodPanel with oak wood and natural finish.
 * This is the most common configuration for general-purpose panels.
 */
export const Default: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    padding: 'md',
    children: (
      <div style={{ minHeight: '100px' }}>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Wood Panel</h3>
        <p style={{ margin: 0 }}>Default oak panel with natural finish.</p>
      </div>
    ),
  },
}

/**
 * ### All Wood Species
 *
 * Comparison of all available wood species with identical settings.
 * Each species has unique color characteristics and grain patterns.
 *
 * - **Oak**: Warm, prominent grain, golden tones
 * - **Walnut**: Dark, fine grain, chocolate tones
 * - **Cherry**: Reddish-brown, subtle grain, warm
 * - **Mahogany**: Deep red-brown, straight grain, luxurious
 */
export const AllWoodSpecies: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
      {(['oak', 'walnut', 'cherry', 'mahogany'] as const).map((species) => (
        <WoodPanel
          key={species}
          species={species}
          finish="natural"
          padding="md"
          style={{ minWidth: '200px' }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>{species}</h3>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>
            {species === 'oak' && 'Warm, prominent grain, golden tones'}
            {species === 'walnut' && 'Dark, fine grain, chocolate tones'}
            {species === 'cherry' && 'Reddish-brown, subtle grain, warm'}
            {species === 'mahogany' && 'Deep red-brown, luxurious'}
          </p>
        </WoodPanel>
      ))}
    </div>
  ),
}

/**
 * ### All Finish Variants
 *
 * Comparison of all finish types on oak wood.
 * Finishes affect surface reflectivity and visual appearance.
 *
 * - **Natural**: Unfinished, raw wood appearance
 * - **Matte**: Non-reflective, flat finish
 * - **Satin**: Semi-gloss with subtle sheen
 * - **Gloss**: High-shine, reflective finish
 */
export const AllFinishVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
      {(['natural', 'matte', 'satin', 'gloss'] as const).map((finish) => (
        <WoodPanel
          key={finish}
          species="oak"
          finish={finish}
          padding="md"
          style={{ minWidth: '200px' }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>{finish}</h3>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>
            {finish === 'natural' && 'Raw wood appearance'}
            {finish === 'matte' && 'Non-reflective, flat'}
            {finish === 'satin' && 'Semi-gloss with subtle sheen'}
            {finish === 'gloss' && 'High-shine, reflective'}
          </p>
        </WoodPanel>
      ))}
    </div>
  ),
}

// ==========================================================================
// GRAIN INTENSITY STORIES
// ==========================================================================

/**
 * ### Grain Intensity Comparison
 *
 * Demonstrates different grain intensity levels on walnut wood.
 * Higher intensity shows more prominent grain patterns.
 */
export const GrainIntensityComparison: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      {(['low', 'medium', 'high'] as const).map((intensity) => (
        <WoodPanel
          key={intensity}
          species="walnut"
          grainIntensity={intensity}
          padding="md"
          style={{ minWidth: '150px' }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>{intensity}</h3>
          <p style={{ margin: 0, fontSize: '0.75rem' }}>Intensity: {intensity}</p>
        </WoodPanel>
      ))}
    </div>
  ),
}

/**
 * ### Numeric Grain Intensity
 *
 * Using numeric values (0-1) for precise grain intensity control.
 */
export const NumericGrainIntensity: Story = {
  args: {
    species: 'cherry',
    grainIntensity: 0.85,
    padding: 'lg',
    children: (
      <div>
        <h3>Numeric Intensity: 0.85</h3>
        <p>Precise control using numeric values between 0 and 1.</p>
      </div>
    ),
  },
}

// ==========================================================================
// PADDING STORIES
// ==========================================================================

/**
 * ### Padding Variants
 *
 * All available padding sizes for different content densities.
 */
export const PaddingVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
      {(['sm', 'md', 'lg', 'xl'] as const).map((padding) => (
        <WoodPanel
          key={padding}
          species="oak"
          padding={padding}
          border="subtle"
          style={{ minWidth: '200px' }}
        >
          <code style={{ fontSize: '0.75rem' }}>padding="{padding}"</code>
        </WoodPanel>
      ))}
    </div>
  ),
}

// ==========================================================================
// BORDER STORIES
// ==========================================================================

/**
 * ### Border Variants
 *
 * All border style options from none to gold accent.
 */
export const BorderVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      {(['none', 'subtle', 'default', 'strong', 'gold'] as const).map((border) => (
        <WoodPanel
          key={border}
          species="walnut"
          border={border}
          padding="md"
          style={{ minWidth: '150px' }}
        >
          <span style={{ fontSize: '0.75rem', textTransform: 'capitalize' }}>{border}</span>
        </WoodPanel>
      ))}
    </div>
  ),
}

/**
 * ### Gold Border Accent
 *
 * Special gold border variant with glow effect for emphasis.
 */
export const GoldBorderAccent: Story = {
  args: {
    species: 'mahogany',
    border: 'gold',
    padding: 'lg',
    children: (
      <div>
        <h3 style={{ color: 'var(--wood-accent, #c9a959)', margin: '0 0 0.5rem 0' }}>
          Premium Feature
        </h3>
        <p style={{ margin: 0 }}>Highlighted with gold border accent.</p>
      </div>
    ),
  },
}

// ==========================================================================
// ANIMATION STORIES
// ==========================================================================

/**
 * ### Animated Grain
 *
 * Wood panel with subtle grain animation for dynamic visual interest.
 * Respects reduced motion preferences.
 */
export const AnimatedGrain: Story = {
  args: {
    species: 'cherry',
    finish: 'satin',
    animated: true,
    padding: 'lg',
    children: (
      <div style={{ minHeight: '120px' }}>
        <h3>Animated Grain</h3>
        <p>Subtle wood grain animation for dynamic visual interest.</p>
        <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>
          Note: Animation respects reduced motion preferences.
        </p>
      </div>
    ),
  },
}

/**
 * ### Hoverable Panel
 *
 * Interactive panel with hover elevation effect.
 */
export const HoverablePanel: Story = {
  args: {
    species: 'walnut',
    finish: 'gloss',
    hoverable: true,
    padding: 'lg',
    children: (
      <div style={{ minHeight: '120px' }}>
        <h3>Hoverable Panel</h3>
        <p>Hover over this panel to see the elevation effect.</p>
      </div>
    ),
  },
}

// ==========================================================================
// USE CASE STORIES
// ==========================================================================

/**
 * ### Card Container
 *
 * WoodPanel used as a card container with header and content.
 */
export const CardContainer: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    padding: 'lg',
    border: 'subtle',
    children: (
      <article>
        <header style={{ marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-subtle)' }}>
          <h3 style={{ margin: 0 }}>Card Title</h3>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Card subtitle or description
          </p>
        </header>
        <div>
          <p style={{ margin: 0 }}>
            Card content goes here. The wood panel provides an authentic
            wooden background for your content.
          </p>
        </div>
        <footer style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
          <button
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: 'var(--wood-accent, #c9a959)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
            }}
          >
            Action
          </button>
        </footer>
      </article>
    ),
  },
}

/**
 * ### Hero Section
 *
 * Large wood panel used as a hero section background.
 */
export const HeroSection: Story = {
  args: {
    species: 'mahogany',
    finish: 'gloss',
    padding: 'xl',
    textAlign: 'center',
    children: (
      <div style={{ minHeight: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ margin: '0 0 1rem 0', fontSize: '2.5rem' }}>Hero Section</h1>
        <p style={{ margin: 0, fontSize: '1.125rem', maxWidth: '600px' }}>
          A beautiful mahogany wood background for your hero sections.
          The gloss finish adds depth and sophistication.
        </p>
      </div>
    ),
  },
}

/**
 * ### Navigation Panel
 *
 * Side navigation with wood panel styling.
 */
export const NavigationPanel: Story = {
  render: () => (
    <WoodPanel species="walnut" finish="matte" padding="sm" style={{ width: '250px' }}>
      <nav>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {['Dashboard', 'Projects', 'Tasks', 'Reports', 'Settings'].map((item, index) => (
            <li key={item}>
              <a
                href="#"
                style={{
                  display: 'block',
                  padding: '0.75rem 1rem',
                  color: index === 0 ? 'var(--wood-accent, #c9a959)' : 'var(--text-primary)',
                  textDecoration: 'none',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: index === 0 ? 'var(--state-selected-bg, transparent)' : 'transparent',
                  borderLeft: index === 0 ? '3px solid var(--wood-accent, #c9a959)' : '3px solid transparent',
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </WoodPanel>
  ),
}

/**
 * ### Quote Block
 *
 * Styled quote block with cherry wood background.
 */
export const QuoteBlock: Story = {
  args: {
    species: 'cherry',
    finish: 'natural',
    padding: 'lg',
    border: 'subtle',
    children: (
      <blockquote style={{ margin: 0, fontStyle: 'italic' }}>
        <p style={{ margin: '0 0 1rem 0', fontSize: '1.125rem' }}>
          "The beauty of wood is that it ages gracefully, telling stories
          through its grain and patina."
        </p>
        <footer style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          — Woodworking Master
        </footer>
      </blockquote>
    ),
  },
}

/**
 * ### Feature Grid
 *
 * Grid of wood panels showcasing features.
 */
export const FeatureGrid: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      {[
        { title: 'Natural Beauty', icon: '🌲', desc: 'Authentic wood textures' },
        { title: 'Customizable', icon: '🎨', desc: 'Multiple species & finishes' },
        { title: 'Accessible', icon: '♿', desc: 'WCAG compliant' },
        { title: 'Performant', icon: '⚡', desc: 'Optimized rendering' },
        { title: 'Responsive', icon: '📱', desc: 'Works on all devices' },
        { title: 'Themed', icon: '🌓', desc: 'Light & dark modes' },
      ].map((feature) => (
        <WoodPanel
          key={feature.title}
          species="oak"
          finish="natural"
          padding="md"
          hoverable
          style={{ textAlign: 'center' }}
        >
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{feature.icon}</div>
          <h4 style={{ margin: '0 0 0.25rem 0' }}>{feature.title}</h4>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {feature.desc}
          </p>
        </WoodPanel>
      ))}
    </div>
  ),
}

// ==========================================================================
// ACCESSIBILITY STORIES
// ==========================================================================

/**
 * ### Accessible Panel
 *
 * Demonstrates proper accessibility attributes.
 */
export const AccessiblePanel: Story = {
  args: {
    species: 'oak',
    padding: 'lg',
    role: 'region',
    'aria-label': 'Information panel',
    'aria-describedby': 'panel-description',
    children: (
      <>
        <h2 id="panel-title" style={{ margin: '0 0 0.5rem 0' }}>
          Accessible Panel
        </h2>
        <p id="panel-description" style={{ margin: 0 }}>
          This panel includes proper ARIA attributes for screen readers.
          It has a role of "region" and is labelled for accessibility.
        </p>
      </>
    ),
  },
}

export default meta
