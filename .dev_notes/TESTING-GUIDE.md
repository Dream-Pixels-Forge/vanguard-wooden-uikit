# Vanguard Wooden UI Kit - Testing Quick Reference

## Test Commands

### Basic Commands

```bash
# Run all tests (watch mode)
npm test

# Run all tests with coverage
npm run test:coverage

# Run tests once (CI mode)
npm test -- --run
```

### Component-Specific Tests

```bash
# Test specific component
npm test -- WoodButton
npm test -- WoodCard
npm test -- WoodPanel
npm test -- WoodNavigation
npm test -- WoodSpeciesShowcase

# Test by file path
npm test -- src/components/WoodCard/WoodCard.test.tsx
```

### Advanced Options

```bash
# Watch mode (development)
npm test -- --watch

# Verbose output
npm test -- --reporter=verbose

# Run tests matching pattern
npm test -- -t "Accessibility"
npm test -- -t "Wood Properties"
npm test -- -t "Keyboard"

# Update snapshots (if using snapshots)
npm test -- -u

# Run with UI (browser interface)
npm test -- --ui

# Coverage for specific component
npm run test:coverage -- --include="src/components/WoodPanel/**"
```

## Test Files

| Component | Test File | Tests |
|-----------|-----------|-------|
| WoodButton | `src/components/WoodButton/WoodButton.test.tsx` | 11+ |
| WoodCard | `src/components/WoodCard/WoodCard.test.tsx` | 95+ |
| WoodPanel | `src/components/WoodPanel/WoodPanel.test.tsx` | 65+ |
| WoodNavigation | `src/components/WoodNavigation/WoodNavigation.test.tsx` | 85+ |
| WoodSpeciesShowcase | `src/components/WoodSpeciesShowcase/WoodSpeciesShowcase.test.tsx` | 50+ |

## Coverage Reports

After running `npm run test:coverage`:

- **HTML:** Open `coverage/index.html` in browser
- **JSON:** `coverage/coverage-final.json`
- **Text:** Printed to console

## Coverage Thresholds

| Metric | Target |
|--------|--------|
| Lines | 80% |
| Functions | 80% |
| Branches | 80% |
| Statements | 80% |

## Test Setup

**Setup File:** `tests/setup.ts`

Configures:
- `@testing-library/jest-dom` matchers
- Automatic cleanup after each test
- `matchMedia` mock for CSS custom properties
- `requestAnimationFrame` mock

## Writing Tests

### Test Structure

```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom'
import { YourComponent } from './YourComponent'

describe('YourComponent', () => {
  describe('Feature Category', () => {
    it('should do something specific', () => {
      render(<YourComponent>Content</YourComponent>)
      expect(screen.getByText('Content')).toBeInTheDocument()
    })
  })
})
```

### Common Patterns

```typescript
// Render and query
const { container } = render(<Component />)
expect(screen.getByText('Text')).toBeInTheDocument()
expect(container.firstChild).toHaveClass('class-name')

// User interactions
import userEvent from '@testing-library/user-event'
await userEvent.click(screen.getByRole('button'))

// Mock functions
const handleClick = vi.fn()
render(<Component onClick={handleClick} />)
expect(handleClick).toHaveBeenCalledTimes(1)

// Ref forwarding
const ref = React.createRef<HTMLDivElement>()
render(<Component ref={ref} />)
expect(ref.current).toBeInTheDocument()
```

## Debugging Tests

```bash
# Run single test file with verbose output
npm test -- --reporter=verbose src/components/WoodCard/WoodCard.test.tsx

# Run tests with console output
npm test -- --reporter=verbose --no-coverage

# Debug specific test
npm test -- -t "should render with default props"
```

## Common Issues

### Issue: Tests fail with "matchMedia is not defined"
**Solution:** Already handled in `tests/setup.ts`

### Issue: Tests fail with "requestAnimationFrame is not defined"
**Solution:** Already handled in `tests/setup.ts`

### Issue: Import path errors
**Solution:** Use `@/` alias configured in `vitest.config.ts`

### Issue: Coverage threshold failures
**Solution:** Increase test coverage or adjust thresholds in `vitest.config.ts`

## Best Practices

1. **Use describe blocks** to organize tests by feature
2. **Test accessibility** (ARIA, roles, keyboard navigation)
3. **Test edge cases** (null, undefined, empty values)
4. **Use userEvent** for realistic interactions
5. **Clean up** after tests (handled automatically)
6. **Keep tests isolated** (no cross-test dependencies)
7. **Use meaningful test names** (describe what, not how)

## Resources

- [Vitest Docs](https://vitest.dev/)
- [Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Library Queries](https://testing-library.com/docs/queries/about/)
- [Vitest Coverage](https://vitest.dev/guide/coverage.html)

---

**Last Updated:** 2026-03-16  
**Version:** 1.0.0-alpha.0
