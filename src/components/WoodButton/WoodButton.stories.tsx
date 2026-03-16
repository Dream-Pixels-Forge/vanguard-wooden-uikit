import type { Meta, StoryObj } from '@storybook/react';
import { WoodButton } from './WoodButton';

/**
 * WoodButton is an interactive button component with authentic wood texture
 * and tactile feedback.
 * 
 * Features:
 * - 4 wood species: Oak, Walnut, Cherry, Mahogany
 * - 4 variants: Primary, Secondary, Ghost, Danger
 * - 3 sizes: Small, Medium, Large
 * - Loading state with spinner
 * - Icon support (left and right)
 * - Full width option
 * - Accessible (keyboard navigation, ARIA)
 */
const meta = {
  title: 'Components/WoodButton',
  component: WoodButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    species: {
      control: 'select',
      options: ['oak', 'walnut', 'cherry', 'mahogany'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    woodVariant: {
      control: 'select',
      options: ['natural', 'varnished', 'matte', 'distressed'],
    },
    isLoading: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof WoodButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Oak button with primary variant
 */
export const Default: Story = {
  args: {
    species: 'oak',
    variant: 'primary',
    children: 'Click Me',
  },
};

/**
 * Walnut button with varnished finish
 */
export const WalnutVarnished: Story = {
  args: {
    species: 'walnut',
    woodVariant: 'varnished',
    variant: 'primary',
    children: 'Premium Button',
  },
};

/**
 * All wood species comparison
 */
export const AllSpecies: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {(['oak', 'walnut', 'cherry', 'mahogany'] as const).map((species) => (
        <WoodButton key={species} species={species}>
          {species.charAt(0).toUpperCase() + species.slice(1)}
        </WoodButton>
      ))}
    </div>
  ),
};

/**
 * All variants comparison
 */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {(['primary', 'secondary', 'ghost', 'danger'] as const).map((variant) => (
        <WoodButton key={variant} variant={variant}>
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </WoodButton>
      ))}
    </div>
  ),
};

/**
 * All sizes comparison
 */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <WoodButton size="sm">Small</WoodButton>
      <WoodButton size="md">Medium</WoodButton>
      <WoodButton size="lg">Large</WoodButton>
    </div>
  ),
};

/**
 * Loading state
 */
export const Loading: Story = {
  args: {
    isLoading: true,
    children: 'Loading...',
  },
};

/**
 * With icons
 */
export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <WoodButton leftIcon={<span>→</span>}>Left Icon</WoodButton>
      <WoodButton rightIcon={<span>←</span>}>Right Icon</WoodButton>
      <WoodButton leftIcon={<span>★</span>} rightIcon={<span>☆</span>}>
        Both Icons
      </WoodButton>
    </div>
  ),
};

/**
 * Disabled state
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled',
  },
};

/**
 * Full width button
 */
export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: 'Full Width Button',
  },
  parameters: {
    layout: 'padded',
  },
};
