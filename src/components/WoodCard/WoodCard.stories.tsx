/**
 * WoodCard Stories
 *
 * Storybook stories for the WoodCard component showcasing:
 * - All wood species and finishes
 * - Elevation levels
 * - Interactive states
 * - Slot-based composition
 * - Sub-component pattern
 * - Various use cases
 *
 * @version 2.0.0
 * @author Vanguard UI Kit Team
 */

import type { Meta, StoryObj } from '@storybook/react'
import { WoodCard } from './WoodCard'
import { WoodButton } from '../WoodButton'

/**
 * WoodCard is a versatile card component with authentic wood textures
 * and slot-based composition pattern.
 *
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 finish types: Natural, Matte, Satin, Gloss
 * - Adjustable grain intensity
 * - 4 elevation levels: none, low, medium, high
 * - Hoverable and clickable states
 * - Slot-based composition (header, content, footer, actions, media, avatar)
 * - Sub-component pattern for flexible layouts
 * - Full accessibility support
 */
const meta = {
  title: 'Components/WoodCard',
  component: WoodCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The WoodCard component provides a flexible card container with authentic wood textures.
It supports both props-based slots and sub-component composition patterns.

### Usage

\`\`\`tsx
// Basic usage
<WoodCard species="walnut" elevation="medium">
  <h3>Card Title</h3>
  <p>Card content</p>
</WoodCard>

// With slots
<WoodCard
  header={<h3>Title</h3>}
  content={<p>Content</p>}
  footer={<Button>Action</Button>}
/>

// With sub-components
<WoodCard>
  <WoodCard.Media>
    <img src="/image.jpg" alt="Media" />
  </WoodCard.Media>
  <WoodCard.Header>
    <h3>Title</h3>
  </WoodCard.Header>
  <WoodCard.Content>
    <p>Content</p>
  </WoodCard.Content>
  <WoodCard.Actions>
    <Button>Primary</Button>
  </WoodCard.Actions>
</WoodCard>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    species: {
      control: 'select',
      options: ['oak', 'walnut', 'cherry', 'mahogany'],
      description: 'Wood species type',
    },
    finish: {
      control: 'select',
      options: ['natural', 'matte', 'satin', 'gloss'],
      description: 'Wood finish type',
    },
    grainIntensity: {
      control: 'select',
      options: ['low', 'medium', 'high'],
      description: 'Grain pattern intensity',
    },
    elevation: {
      control: 'select',
      options: ['none', 'low', 'medium', 'high'],
      description: 'Elevation/shadow level',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Card size variant',
    },
    hoverable: {
      control: 'boolean',
      description: 'Enable hover effect',
    },
    clickable: {
      control: 'boolean',
      description: 'Make card clickable (acts like button)',
    },
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal'],
      description: 'Card orientation',
    },
    compact: {
      control: 'boolean',
      description: 'Compact mode with reduced padding',
    },
    showDividers: {
      control: 'boolean',
      description: 'Show dividers between slots',
    },
  },
} satisfies Meta<typeof WoodCard>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default oak card with medium elevation
 */
export const Default: Story = {
  args: {
    species: 'oak',
    finish: 'natural',
    elevation: 'medium',
    size: 'md',
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>
          Card Title
        </h3>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          This is a default oak card with medium elevation.
        </p>
      </div>
    ),
  },
}

/**
 * All wood species comparison
 */
export const AllSpecies: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1.5rem',
        maxWidth: '800px',
      }}
    >
      {(['oak', 'walnut', 'cherry', 'mahogany'] as const).map((species) => (
        <WoodCard
          key={species}
          species={species}
          elevation="medium"
          style={{ padding: '1.5rem' }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>
            {species}
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>
            Beautiful {species} wood texture with natural finish.
          </p>
        </WoodCard>
      ))}
    </div>
  ),
}

/**
 * All finish variants
 */
export const AllFinishes: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '1.5rem',
        maxWidth: '800px',
      }}
    >
      {(['natural', 'matte', 'satin', 'gloss'] as const).map((finish) => (
        <WoodCard
          key={finish}
          species="walnut"
          finish={finish}
          elevation="medium"
          style={{ padding: '1.5rem' }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>
            {finish}
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>
            {finish.charAt(0).toUpperCase() + finish.slice(1)} finish showcase.
          </p>
        </WoodCard>
      ))}
    </div>
  ),
}

/**
 * All elevation levels
 */
export const AllElevations: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        maxWidth: '400px',
      }}
    >
      {(['none', 'low', 'medium', 'high'] as const).map((elevation) => (
        <WoodCard
          key={elevation}
          species="oak"
          elevation={elevation}
          style={{ padding: '1.5rem' }}
        >
          <strong style={{ textTransform: 'capitalize' }}>
            Elevation: {elevation}
          </strong>
        </WoodCard>
      ))}
    </div>
  ),
}

/**
 * All size variants
 */
export const AllSizes: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        maxWidth: '500px',
      }}
    >
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <WoodCard
          key={size}
          species="walnut"
          size={size}
          elevation="medium"
        >
          <strong style={{ textTransform: 'uppercase', fontSize: '0.75rem' }}>
            Size: {size}
          </strong>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: 'inherit' }}>
            {size === 'sm' && 'Compact card for small content'}
            {size === 'md' && 'Standard card for general content'}
            {size === 'lg' && 'Spacious card for detailed content'}
            {size === 'xl' && 'Large card for featured content'}
          </p>
        </WoodCard>
      ))}
    </div>
  ),
}

/**
 * Hoverable card with hover effects
 */
export const Hoverable: Story = {
  args: {
    species: 'cherry',
    elevation: 'medium',
    hoverable: true,
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Hoverable Card</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          Hover over this card to see the elevation and transform effects.
        </p>
      </div>
    ),
  },
}

/**
 * Clickable card that acts like a button
 */
export const Clickable: Story = {
  args: {
    species: 'walnut',
    elevation: 'medium',
    clickable: true,
    onClick: () => alert('Card clicked!'),
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Clickable Card</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          This card is clickable and keyboard accessible. Press Enter or Space to activate.
        </p>
      </div>
    ),
  },
}

/**
 * Card with header, content, and footer slots
 */
export const WithSlots: Story = {
  args: {
    species: 'oak',
    elevation: 'medium',
    header: (
      <div>
        <h3 style={{ margin: 0 }}>Card Header</h3>
        <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Card subtitle or metadata
        </p>
      </div>
    ),
    content: (
      <p style={{ margin: 0 }}>
        This is the main content area of the card. It can contain any content you need.
      </p>
    ),
    footer: (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <WoodButton variant="primary" size="sm">
          Primary
        </WoodButton>
        <WoodButton variant="ghost" size="sm">
          Secondary
        </WoodButton>
      </div>
    ),
  },
}

/**
 * Card with sub-components pattern
 */
export const WithSubComponents: Story = {
  render: () => (
    <WoodCard species="walnut" elevation="medium" style={{ maxWidth: '400px' }}>
      <WoodCard.Media>
        <img
          src="https://picsum.photos/400/200"
          alt="Card media"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </WoodCard.Media>
      <WoodCard.Header>
        <h3 style={{ margin: 0 }}>Card Title</h3>
        <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Card subtitle
        </p>
      </WoodCard.Header>
      <WoodCard.Content>
        <p style={{ margin: 0 }}>
          Main content goes here. The sub-component pattern provides flexible layout options.
        </p>
      </WoodCard.Content>
      <WoodCard.Footer>
        <WoodCard.Actions>
          <WoodButton variant="primary" size="sm">
            Action
          </WoodButton>
          <WoodButton variant="ghost" size="sm">
            Cancel
          </WoodButton>
        </WoodCard.Actions>
      </WoodCard.Footer>
    </WoodCard>
  ),
}

/**
 * Card with media image
 */
export const WithMedia: Story = {
  render: () => (
    <WoodCard species="oak" elevation="medium" style={{ maxWidth: '400px' }}>
      <WoodCard.Media>
        <img
          src="https://picsum.photos/400/225"
          alt="Beautiful landscape"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </WoodCard.Media>
      <div style={{ padding: 'var(--padding-md)' }}>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Media Card</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          Card with a media image at the top.
        </p>
      </div>
    </WoodCard>
  ),
}

/**
 * Card with avatar
 */
export const WithAvatar: Story = {
  render: () => (
    <WoodCard
      species="cherry"
      elevation="medium"
      avatar={
        <img
          src="https://picsum.photos/100/100"
          alt="User avatar"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      }
      header={<h3 style={{ margin: 0 }}>User Profile</h3>}
      content={
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          User bio and profile information goes here.
        </p>
      }
      style={{ maxWidth: '400px' }}
    />
  ),
}

/**
 * Card with badge
 */
export const WithBadge: Story = {
  render: () => (
    <WoodCard
      species="walnut"
      elevation="medium"
      badge={<span style={{ color: 'white' }}>NEW</span>}
      header={<h3 style={{ margin: 0 }}>Featured Item</h3>}
      content={
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          This card has a badge in the top-left corner.
        </p>
      }
      style={{ maxWidth: '400px' }}
    />
  ),
}

/**
 * Card with all slots
 */
export const WithAllSlots: Story = {
  render: () => (
    <WoodCard
      species="mahogany"
      elevation="high"
      avatar={
        <img
          src="https://picsum.photos/100/100"
          alt="Avatar"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      }
      badge={<span style={{ color: 'white' }}>HOT</span>}
      media={
        <img
          src="https://picsum.photos/400/200"
          alt="Media"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      }
      header={
        <div>
          <h3 style={{ margin: 0 }}>Complete Card</h3>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Card with all slots
          </p>
        </div>
      }
      content={
        <p style={{ margin: 0 }}>
          This card demonstrates all available slots: avatar, badge, media, header, content, footer, and actions.
        </p>
      }
      footer={
        <WoodCard.Actions>
          <WoodButton variant="primary" size="sm">
            Primary
          </WoodButton>
          <WoodButton variant="outline" size="sm">
            Secondary
          </WoodButton>
        </WoodCard.Actions>
      }
      style={{ maxWidth: '400px' }}
    />
  ),
}

/**
 * Compact card with reduced padding
 */
export const Compact: Story = {
  args: {
    species: 'oak',
    elevation: 'low',
    compact: true,
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem' }}>
          Compact Card
        </h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          Reduced padding for dense layouts.
        </p>
      </div>
    ),
  },
}

/**
 * Card with dividers between slots
 */
export const WithDividers: Story = {
  args: {
    species: 'walnut',
    elevation: 'medium',
    showDividers: true,
    header: <h3 style={{ margin: 0 }}>Card with Dividers</h3>,
    content: (
      <p style={{ margin: 0 }}>
        This card has visual dividers between header, content, and footer.
      </p>
    ),
    footer: (
      <WoodButton variant="primary" size="sm">
        Action
      </WoodButton>
    ),
  },
}

/**
 * Horizontal orientation card
 */
export const HorizontalOrientation: Story = {
  render: () => (
    <WoodCard
      species="cherry"
      elevation="medium"
      orientation="horizontal"
      style={{ maxWidth: '500px' }}
    >
      <WoodCard.Media>
        <img
          src="https://picsum.photos/200/200"
          alt="Media"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </WoodCard.Media>
      <div style={{ flex: 1, padding: 'var(--padding-md)' }}>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Horizontal Card</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          Media on the side with content next to it.
        </p>
      </div>
    </WoodCard>
  ),
}

/**
 * Selected/active card state
 */
export const Selected: Story = {
  args: {
    species: 'oak',
    elevation: 'medium',
    selected: true,
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Selected Card</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          This card appears selected/active with a focus border.
        </p>
      </div>
    ),
  },
}

/**
 * Disabled card state
 */
export const Disabled: Story = {
  args: {
    species: 'oak',
    elevation: 'medium',
    disabled: true,
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Disabled Card</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          This card is disabled and non-interactive.
        </p>
      </div>
    ),
  },
}

/**
 * Gloss finish with shine effect
 */
export const GlossFinish: Story = {
  args: {
    species: 'mahogany',
    finish: 'gloss',
    elevation: 'medium',
    children: (
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>Gloss Finish</h3>
        <p style={{ margin: 0, fontSize: '0.875rem' }}>
          High-shine finish with reflective surface effect.
        </p>
      </div>
    ),
  },
}

/**
 * Product card use case
 */
export const ProductCard: Story = {
  render: () => (
    <WoodCard
      species="walnut"
      elevation="medium"
      hoverable
      badge={
        <span
          style={{
            background: 'var(--color-primary)',
            color: 'white',
            padding: '0.25rem 0.5rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.75rem',
            fontWeight: 'var(--font-weight-semibold)',
          }}
        >
          SALE
        </span>
      }
      style={{ maxWidth: '300px' }}
    >
      <WoodCard.Media>
        <img
          src="https://picsum.photos/300/200"
          alt="Product"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </WoodCard.Media>
      <WoodCard.Content>
        <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.125rem' }}>
          Premium Widget
        </h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          High-quality widget for professionals
        </p>
        <p style={{ margin: '0.75rem 0 0 0', fontSize: '1.25rem', fontWeight: 'var(--font-weight-semibold)' }}>
          $99.99
        </p>
      </WoodCard.Content>
      <WoodCard.Actions>
        <WoodButton variant="primary" fullWidth>
          Add to Cart
        </WoodButton>
      </WoodCard.Actions>
    </WoodCard>
  ),
}

/**
 * Profile card use case
 */
export const ProfileCard: Story = {
  render: () => (
    <WoodCard
      species="cherry"
      elevation="medium"
      avatar={
        <img
          src="https://picsum.photos/100/100"
          alt="Profile"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      }
      style={{ maxWidth: '300px', textAlign: 'center' }}
    >
      <WoodCard.Content>
        <h3 style={{ margin: '0 0 0.25rem 0' }}>Jane Doe</h3>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Senior Developer
        </p>
        <p style={{ margin: '1rem 0 0 0', fontSize: '0.875rem' }}>
          Passionate about creating beautiful user experiences with clean code.
        </p>
      </WoodCard.Content>
      <WoodCard.Actions style={{ justifyContent: 'center' }}>
        <WoodButton variant="primary" size="sm">
          Follow
        </WoodButton>
        <WoodButton variant="outline" size="sm">
          Message
        </WoodButton>
      </WoodCard.Actions>
    </WoodCard>
  ),
}
