import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WoodButton } from './WoodButton';
import '@testing-library/jest-dom';

describe('WoodButton', () => {
  it('should render with default props', () => {
    render(<WoodButton>Click Me</WoodButton>);
    expect(screen.getByRole('button', { name: 'Click Me' })).toBeInTheDocument();
  });

  it('should render with custom species', () => {
    render(<WoodButton species="walnut">Click Me</WoodButton>);
    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button).toHaveClass('wood-walnut');
  });

  it('should render with custom variant', () => {
    render(<WoodButton variant="secondary">Click Me</WoodButton>);
    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button).toHaveClass('variant-secondary');
  });

  it('should render with custom size', () => {
    render(<WoodButton size="lg">Click Me</WoodButton>);
    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button).toHaveClass('size-lg');
  });

  it('should be disabled when isLoading is true', () => {
    render(<WoodButton isLoading>Loading</WoodButton>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('should render with left icon', () => {
    render(<WoodButton leftIcon={<span>→</span>}>Click Me</WoodButton>);
    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button.querySelector('.wood-button-icon-left')).toBeInTheDocument();
  });

  it('should render with right icon', () => {
    render(<WoodButton rightIcon={<span>←</span>}>Click Me</WoodButton>);
    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button.querySelector('.wood-button-icon-right')).toBeInTheDocument();
  });

  it('should render full width', () => {
    render(<WoodButton fullWidth>Click Me</WoodButton>);
    const button = screen.getByRole('button', { name: 'Click Me' });
    expect(button).toHaveClass('full-width');
  });

  it('should be clickable', async () => {
    const handleClick = jest.fn();
    render(<WoodButton onClick={handleClick}>Click Me</WoodButton>);
    
    const button = screen.getByRole('button', { name: 'Click Me' });
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should forward ref correctly', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<WoodButton ref={ref}>Click Me</WoodButton>);
    expect(ref.current).toBeInTheDocument();
  });

  // TODO: Add accessibility tests
  // TODO: Add keyboard navigation tests
  // TODO: Add focus ring tests
});
