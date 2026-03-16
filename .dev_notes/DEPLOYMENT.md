# Deployment Strategy

**Vanguard Wooden UI Kit - npm Package Deployment Guide**

Version: 1.0.0  
Last Updated: 2026-03-16  
Owner: Vanguard Development Team

---

## Table of Contents

1. [Pre-Publish Checklist](#1-pre-publish-checklist)
2. [Version Management (SemVer)](#2-version-management-semver)
3. [npm Publish Procedure](#3-npm-publish-procedure)
4. [Release Notes Template](#4-release-notes-template)
5. [Rollback Procedure](#5-rollback-procedure)
6. [Post-Deployment Verification](#6-post-deployment-verification)
7. [Monitoring Setup](#7-monitoring-setup)
8. [Emergency Contacts](#8-emergency-contacts)

---

## 1. Pre-Publish Checklist

### 1.1 Code Quality Gates

- [ ] **All tests passing** (`npm run test` - 100% pass rate)
- [ ] **Test coverage >80%** (`npm run test:coverage`)
- [ ] **TypeScript compilation successful** (`npm run typecheck` - no errors)
- [ ] **ESLint clean** (`npm run lint` - no errors or warnings)
- [ ] **Prettier formatted** (`npm run format:check` - no issues)
- [ ] **Build successful** (`npm run build` - no errors)
- [ ] **Bundle size within budget** (<50KB gzipped core)
- [ ] **No console errors/warnings** in development or production builds

### 1.2 Accessibility Compliance

- [ ] **WCAG 2.1 AA automated tests pass** (axe-core)
- [ ] **Keyboard navigation tested** (Tab, Enter, Space, Escape)
- [ ] **Screen reader tested** (NVDA/VoiceOver/TalkBack)
- [ ] **Focus indicators visible** (3:1 contrast ratio)
- [ ] **Color contrast verified** (4.5:1 for text, 3:1 for UI)
- [ ] **Reduced motion respected** (`prefers-reduced-motion`)

### 1.3 Documentation

- [ ] **README.md updated** with latest features and API changes
- [ ] **CHANGELOG.md updated** with version notes
- [ ] **JSDoc comments complete** for all public APIs
- [ ] **TypeScript types exported** and documented
- [ ] **Storybook stories updated** for all components
- [ ] **Code examples tested** and working
- [ ] **Migration guide written** (for breaking changes)

### 1.4 Package Configuration

- [ ] **package.json version updated** (following SemVer)
- [ ] **package.json files array correct** (dist, README, LICENSE)
- [ ] **exports field configured** (ESM, CJS, types)
- [ ] **sideEffects declared** (for tree-shaking)
- [ ] **peerDependencies correct** (react >=18.0.0)
- [ ] **engines field set** (node >=18.0.0)
- [ ] **repository URL correct**
- [ ] **license field present** (MIT)
- [ ] **keywords up to date**

### 1.5 Git & Version Control

- [ ] **All changes committed** (no uncommitted changes)
- [ ] **On main branch** (or release branch)
- [ ] **Git tag prepared** (v{version})
- [ ] **GitHub release draft ready**
- [ ] **Branch protected** (requires review before merge)

### 1.6 Testing & QA

- [ ] **Manual testing complete** on all supported browsers
- [ ] **Cross-browser testing** (Chrome, Firefox, Safari, Edge)
- [ ] **Mobile testing** (iOS Safari, Chrome Android)
- [ ] **Performance testing** (Lighthouse score >90)
- [ ] **Bundle analysis complete** (no unexpected dependencies)
- [ ] **Tree-shaking verified** (single component imports work)
- [ ] **TypeScript consumer test** (types work in real project)

### 1.7 Security

- [ ] **npm audit clean** (`npm audit` - no vulnerabilities)
- [ ] **Dependencies up to date** (no outdated packages)
- [ ] **No sensitive data** in code or config files
- [ ] **.npmignore configured** (exclude dev files)
- [ ] **.gitignore configured** (exclude build artifacts)
- [ ] **LICENSE file present**

### 1.8 Final Verification Commands

Run these commands before publishing:

```bash
# Full test suite
npm run test:coverage

# Build verification
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint

# Format check
npm run format:check

# Security audit
npm audit

# Package dry-run (simulate publish)
npm publish --dry-run

# Check package contents
npm pack --dry-run
```

---

## 2. Version Management (SemVer)

### 2.1 Semantic Versioning Rules

Follow [Semantic Versioning 2.0.0](https://semver.org/):

```
MAJOR.MINOR.PATCH
```

- **MAJOR** (X.0.0): Breaking changes
- **MINOR** (1.X.0): New features (backward compatible)
- **PATCH** (1.0.X): Bug fixes (backward compatible)

### 2.2 Pre-Release Versions

For alpha, beta, and release candidate versions:

```
1.0.0-alpha.0    # First alpha (internal testing)
1.0.0-alpha.1    # Second alpha
1.0.0-beta.0     # First beta (external testing)
1.0.0-beta.1     # Second beta
1.0.0-rc.0       # Release candidate
1.0.0            # Final release
```

### 2.3 Version Bump Commands

```bash
# Patch version (1.0.0 -> 1.0.1)
npm version patch

# Minor version (1.0.0 -> 1.1.0)
npm version minor

# Major version (1.0.0 -> 2.0.0)
npm version major

# Pre-release (1.0.0 -> 1.0.1-alpha.0)
npm version prerelease --preid=alpha

# Pre-release with specific version
npm version 1.0.0-alpha.0
```

### 2.4 Version Decision Matrix

| Change Type | Version Bump | Example |
|-------------|--------------|---------|
| Bug fix | PATCH | 1.0.0 → 1.0.1 |
| Security patch | PATCH | 1.0.0 → 1.0.1 |
| Performance improvement | PATCH | 1.0.0 → 1.0.1 |
| New component (backward compatible) | MINOR | 1.0.0 → 1.1.0 |
| New feature (backward compatible) | MINOR | 1.0.0 → 1.1.0 |
| New prop (optional, backward compatible) | MINOR | 1.0.0 → 1.1.0 |
| Breaking API change | MAJOR | 1.0.0 → 2.0.0 |
| Removed component/prop | MAJOR | 1.0.0 → 2.0.0 |
| Changed default behavior | MAJOR | 1.0.0 → 2.0.0 |
| Dropped browser support | MAJOR | 1.0.0 → 2.0.0 |

### 2.5 Git Tag Management

```bash
# Create annotated tag
git tag -a v1.0.0 -m "Release v1.0.0"

# Push tag to remote
git push origin v1.0.0

# List tags
git tag -l

# Delete tag (local)
git tag -d v1.0.0

# Delete tag (remote)
git push origin --delete v1.0.0
```

---

## 3. npm Publish Procedure

### 3.1 Prerequisites

1. **npm account** with 2FA enabled
2. **Organization access** (@vanguard scope)
3. **Clean working directory** (no uncommitted changes)
4. **All tests passing**

### 3.2 Step-by-Step Publish Process

#### Step 1: Final Pre-Publish Checks

```bash
# Ensure on main branch
git checkout main
git pull origin main

# Run full test suite
npm run test:coverage

# Build library
npm run build

# Verify build output
ls -la dist/

# Check package contents
npm pack --dry-run

# Simulate publish
npm publish --dry-run
```

#### Step 2: Update Version

```bash
# Choose version bump type
npm version patch  # or minor, major, prerelease

# This creates a git commit and tag automatically
# Verify the version was updated
cat package.json | grep version
```

#### Step 3: Push to Git

```bash
# Push commits and tags
git push origin main
git push origin v1.0.0
```

#### Step 4: Login to npm (if not already)

```bash
npm login
# Enter username, password, and OTP (2FA)
```

#### Step 5: Publish to npm

```bash
# Publish to public registry
npm publish --access public

# For pre-release versions
npm publish --tag alpha  # or beta, rc
```

#### Step 6: Verify Publication

```bash
# Check npm package page
npm view @vanguard/wooden-ui-kit

# Verify version
npm view @vanguard/wooden-ui-kit version

# Check dist-tags
npm view @vanguard/wooden-ui-kit dist-tags
```

#### Step 7: Create GitHub Release

1. Go to GitHub repository
2. Navigate to Releases
3. Click "Create a new release"
4. Select the version tag
5. Add release notes (see template below)
6. Click "Publish release"

### 3.3 Publishing Pre-Release Versions

```bash
# Alpha release
npm version prerelease --preid=alpha
npm publish --tag alpha

# Beta release
npm version prerelease --preid=beta
npm publish --tag beta

# Release candidate
npm version prerelease --preid=rc
npm publish --tag rc
```

### 3.4 Publishing to GitHub Packages (Alternative)

```bash
# Configure .npmrc for GitHub Packages
# registry=https://npm.pkg.github.com/

# Publish
npm publish --registry=https://npm.pkg.github.com/
```

### 3.5 Troubleshooting

**Issue: "You cannot publish over a previously published version"**
- Solution: Bump version number before publishing

**Issue: "OTP required"**
- Solution: Run `npm publish --otp=123456` with your 2FA code

**Issue: "Package name already taken"**
- Solution: Ensure unique package name or use scoped package (@vanguard/)

**Issue: "403 Forbidden"**
- Solution: Verify npm account has publish permissions for the scope

---

## 4. Release Notes Template

### 4.1 Standard Release Template

```markdown
# [Version] - YYYY-MM-DD

## 🎉 What's New

Brief overview of the release highlights.

## 🚀 New Features

- **Feature 1**: Description of the feature
  - Component: `WoodButton`
  - Props: `newProp`, `anotherProp`
  - Example:
    ```tsx
    <WoodButton newProp="value">Click</WoodButton>
    ```

- **Feature 2**: Description
  - Component: `WoodCard`
  - Breaking: No

## 🐛 Bug Fixes

- **Fix 1**: Description of the bug fix
  - Issue: #123
  - Component: `WoodPanel`
  - Impact: Low

- **Fix 2**: Description
  - Issue: #124
  - Component: `WoodNavigation`
  - Impact: Medium

## ⚠️ Breaking Changes

> **Migration Required**: Steps to migrate from previous version

- **Change 1**: Description
  - Before:
    ```tsx
    // Old code
    ```
  - After:
    ```tsx
    // New code
    ```

## 📚 Documentation

- Updated README with new examples
- Added Storybook stories for WoodSpeciesShowcase
- Improved TypeScript type documentation

## 🧪 Testing

- Added unit tests for WoodButton loading state
- Added integration tests for theme switching
- Improved accessibility test coverage

## 📦 Bundle Size

- Core: 35KB (no change)
- Full: 48KB (+2KB from new features)
- Tree-shaken: 8KB per component

## 🙏 Contributors

- @contributor1 - Feature implementation
- @contributor2 - Bug fix
- @contributor3 - Documentation

## 📝 Full Changelog

[Full list of changes](https://github.com/vanguard/wooden-ui-kit/compare/v1.0.0...v1.1.0)
```

### 4.2 Example: v1.0.0-alpha.0 Release

```markdown
# v1.0.0-alpha.0 - 2026-03-16

## 🎉 Initial Alpha Release

First alpha release of Vanguard Wooden UI Kit with 5 core components and foundational features.

## 🚀 New Features

- **WoodPanel Component**: Foundational container with procedural wood textures
  - 4 wood species: Oak, Walnut, Cherry, Mahogany
  - 4 finish variants: Natural, Matte, Satin, Gloss
  - Adjustable grain intensity
  - Optional grain animation

- **WoodButton Component**: Interactive button with tactile feedback
  - Multiple variants: Primary, Secondary, Ghost, Danger
  - Loading state with spinner
  - Icon support (left/right)
  - Full accessibility

- **WoodCard Component**: Versatile card with slot composition
  - Sub-components: Header, Content, Footer, Actions, Media
  - 4 elevation levels
  - Hoverable and clickable states
  - Responsive layouts

- **WoodNavigation Component**: Responsive navigation bar
  - Horizontal and vertical orientations
  - Mobile menu with hamburger toggle
  - Nested submenu support
  - Sticky positioning

- **WoodSpeciesShowcase Component**: Interactive species selector
  - Grid, list, and comparison layouts
  - Color palette swatches
  - Technical specifications
  - Controlled/uncontrolled modes

- **Custom Hooks**:
  - `useWoodTexture`: Procedural texture generation
  - `useGrainEffect`: Grain animation control
  - `useWoodTheme`: Theme management

- **Theme System**:
  - CSS custom properties
  - ThemeProvider component
  - Runtime theme switching

## 🧪 Testing

- Unit tests for all components (85% coverage)
- Accessibility tests with axe-core
- Visual regression tests with Storybook

## 📦 Bundle Size

- Core (gzipped): 35KB
- Full library: 48KB
- Single component: ~8KB

## ⚠️ Known Issues

- WoodButton spinner is placeholder (to be replaced in beta)
- Some TypeScript types need refinement
- Storybook documentation incomplete

## 🙏 Contributors

- Vanguard Development Team

## 📝 Full Changelog

Initial release - no previous version to compare
```

---

## 5. Rollback Procedure

### 5.1 When to Rollback

Rollback immediately if:

- **Critical bug** causing application crashes
- **Security vulnerability** discovered post-publish
- **Breaking change** published accidentally as minor/patch
- **Corrupted package** (missing files, broken imports)
- **TypeScript errors** in published types
- **Accessibility regression** (WCAG compliance broken)

### 5.2 npm Rollback Steps

#### Step 1: Deprecate the Bad Version

```bash
# Deprecate the problematic version
npm deprecate @vanguard/wooden-ui-kit@1.0.1 "Critical bug - use v1.0.0 instead"

# This warns users but doesn't remove the package
```

#### Step 2: Restore Previous Version as Latest

```bash
# Tag the previous good version as latest
npm dist-tag add @vanguard/wooden-ui-kit@1.0.0 latest

# Verify the tag was updated
npm view @vanguard/wooden-ui-kit dist-tags
```

#### Step 3: Publish a Fix (Preferred Alternative)

Instead of rollback, publish a fix:

```bash
# Bump version
npm version patch  # 1.0.1 -> 1.0.2

# Publish fix
npm publish

# Tag as latest
npm dist-tag add @vanguard/wooden-ui-kit@1.0.2 latest
```

#### Step 4: Unpublish (Last Resort, 72-Hour Window)

> **Warning**: npm only allows unpublishing within 72 hours of publish

```bash
# Unpublish specific version
npm unpublish @vanguard/wooden-ui-kit@1.0.1

# Unpublish entire package (destructive, not recommended)
npm unpublish @vanguard/wooden-ui-kit --force
```

### 5.3 Git Rollback

```bash
# Revert the version commit
git revert HEAD

# Remove the tag
git tag -d v1.0.1
git push origin --delete v1.0.1

# Push the revert
git push origin main
```

### 5.4 Communication Plan

1. **Immediate**: Update GitHub release notes with rollback notice
2. **Within 1 hour**: Post in GitHub Discussions explaining the issue
3. **Within 24 hours**: Publish post-mortem with root cause analysis
4. **Within 48 hours**: Release fixed version with additional tests

### 5.5 Rollback Decision Matrix

| Issue Severity | Action | Timeline |
|----------------|--------|----------|
| **Critical** (crash, security) | Immediate rollback + deprecate | <1 hour |
| **High** (major feature broken) | Deprecate + publish fix | <4 hours |
| **Medium** (minor bug) | Publish fix in next patch | <24 hours |
| **Low** (cosmetic, docs) | Schedule for next release | Next sprint |

---

## 6. Post-Deployment Verification

### 6.1 Immediate Verification (First 15 Minutes)

#### npm Package Verification

```bash
# Verify package is published
npm view @vanguard/wooden-ui-kit

# Check version
npm view @vanguard/wooden-ui-kit version

# Check files in package
npm view @vanguard/wooden-ui-kit | grep files

# Verify dist-tags
npm view @vanguard/wooden-ui-kit dist-tags
```

#### Installation Test

```bash
# Create test directory
mkdir test-install && cd test-install

# Initialize project
npm init -y

# Install the package
npm install @vanguard/wooden-ui-kit

# Verify installation
ls -la node_modules/@vanguard/wooden-ui-kit

# Check package.json
cat node_modules/@vanguard/wooden-ui-kit/package.json
```

#### Import Test

```tsx
// Test basic import
import { WoodPanel, WoodButton } from '@vanguard/wooden-ui-kit'

// Test tree-shakeable import
import { WoodButton } from '@vanguard/wooden-ui-kit/components/WoodButton'

// Test hooks
import { useWoodTexture } from '@vanguard/wooden-ui-kit/hooks/useWoodTexture'

// Test types
import type { WoodSpecies } from '@vanguard/wooden-ui-kit'

// Test CSS import
import '@vanguard/wooden-ui-kit/styles.css'
```

### 6.2 Functional Testing (First Hour)

#### Component Rendering Test

```tsx
// Create test app
function TestApp() {
  return (
    <div>
      <WoodPanel species="oak">
        <WoodButton>Test</WoodButton>
      </WoodPanel>
      <WoodCard species="walnut">
        <p>Card content</p>
      </WoodCard>
    </div>
  )
}
```

**Verify:**
- [ ] Components render without errors
- [ ] Wood textures are visible
- [ ] No console errors or warnings
- [ ] Styles are applied correctly

#### TypeScript Verification

```bash
# In test project with strict TypeScript
tsc --noEmit

# Verify no type errors
# Check types are exported correctly
```

#### Accessibility Verification

```bash
# Run axe-core on test app
npm run test:axe

# Manual keyboard navigation test
# Screen reader test (NVDA/VoiceOver)
```

### 6.3 Browser Testing (First 2 Hours)

| Browser | Test Status | Notes |
|---------|-------------|-------|
| Chrome 90+ | [ ] | |
| Firefox 88+ | [ ] | |
| Safari 14.1+ | [ ] | |
| Edge 90+ | [ ] | |
| iOS Safari 14.5+ | [ ] | |
| Chrome Android 90+ | [ ] | |

**Test Checklist:**
- [ ] Components render correctly
- [ ] Wood textures visible
- [ ] Interactions work (hover, click, focus)
- [ ] Mobile responsive
- [ ] No console errors

### 6.4 Performance Verification

```bash
# Run Lighthouse
npm run lighthouse

# Check bundle size
npm run bundle-analyze

# Verify tree-shaking
npm run build -- --visualize
```

**Metrics:**
- [ ] Lighthouse Performance >90
- [ ] Lighthouse Accessibility >90
- [ ] Bundle size within budget
- [ ] First paint <1.5s

### 6.5 Documentation Verification

- [ ] npm package README displays correctly
- [ ] GitHub release published
- [ ] Storybook deployed and accessible
- [ ] API documentation up to date
- [ ] Code examples working

### 6.6 Monitoring Dashboard

Check monitoring tools:

- [ ] npm downloads tracking (npmjs.com)
- [ ] BundlePhobia size tracking
- [ ] GitHub stars/watchers
- [ ] CDN availability (unpkg, jsDelivr)

---

## 7. Monitoring Setup

### 7.1 npm Monitoring

#### npm Downloads

Track downloads via:

- **npmjs.com package page**: Real-time download stats
- **npm trends**: Compare with other packages
- **BundlePhobia**: Bundle size tracking

```bash
# Check download stats
npm view @vanguard/wooden-ui-kit

# API access
curl https://api.npmjs.org/downloads/point/last-month/@vanguard/wooden-ui-kit
```

#### npm Alerts

Set up alerts for:

- **Unusual download spikes** (potential issues)
- **Negative reviews** (npm doesn't have reviews, monitor GitHub)
- **Security advisories** (npm audit)

### 7.2 GitHub Monitoring

#### GitHub Insights

Monitor:

- **Stars**: Package popularity
- **Forks**: Community engagement
- **Issues**: Bug reports and feature requests
- **Discussions**: Community questions
- **Pull Requests**: Community contributions

#### GitHub Actions CI/CD

Set up automated workflows:

```yaml
# .github/workflows/npm-publish.yml
name: Publish to npm

on:
  release:
    types: [published]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm test
      - run: npm run build
      - run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

#### GitHub Issues Monitoring

Set up issue templates and labels:

- **bug**: Bug reports
- **feature**: Feature requests
- **accessibility**: WCAG compliance issues
- **performance**: Performance regressions
- **documentation**: Docs improvements
- **question**: Community questions

### 7.3 Bundle Size Monitoring

#### BundlePhobia Integration

Add to package.json:

```json
{
  "scripts": {
    "size": "bundlephobia @vanguard/wooden-ui-kit"
  }
}
```

#### Size Limits in CI

```yaml
# .github/workflows/size-limit.yml
name: Bundle Size Check

on: [pull_request]

jobs:
  size:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - uses: andresz1/size-limit-action@v1
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
```

### 7.4 Error Monitoring

#### Sentry Integration (for consumers)

Recommend consumers set up:

```typescript
// In consumer applications
import * as Sentry from '@sentry/react'

Sentry.init({
  dsn: 'your-dsn',
  integrations: [
    new Sentry.Replay(),
  ],
})
```

#### GitHub Issue Alerts

Set up GitHub Actions to auto-create issues:

```yaml
# Auto-create issue on test failure
name: Create Issue on Failure

on:
  workflow_run:
    workflows: ["CI"]
    types: [completed]
    branches: [main]
    conclusion: failure
```

### 7.5 Community Monitoring

#### Social Media

Monitor:

- **Twitter**: Search for package mentions
- **Reddit**: r/reactjs, r/webdev
- **Dev.to**: Articles and tutorials
- **Medium**: Blog posts

#### Developer Feedback

- **GitHub Discussions**: Q&A and feedback
- **Discord/Slack**: Developer communities
- **Stack Overflow**: Questions tagged with package

### 7.6 Monitoring Dashboard Setup

Create a dashboard with:

| Metric | Tool | Frequency |
|--------|------|-----------|
| npm downloads | npmjs.com | Daily |
| GitHub stars | GitHub Insights | Weekly |
| Issue count | GitHub Issues | Daily |
| Bundle size | BundlePhobia | Per release |
| Test coverage | Codecov | Per PR |
| Lighthouse score | Lighthouse CI | Per PR |
| Security vulnerabilities | npm audit | Daily |

---

## 8. Emergency Contacts

### 8.1 Core Team

| Role | Name | Contact | Availability |
|------|------|---------|--------------|
| **Maintainer** | [Name] | [email/phone] | 24/7 for critical |
| **Lead Developer** | [Name] | [email/phone] | Business hours |
| **QA Lead** | [Name] | [email/phone] | Business hours |

### 8.2 Escalation Path

1. **Level 1**: GitHub Issue (non-urgent, <24h response)
2. **Level 2**: Email maintainer (urgent, <4h response)
3. **Level 3**: Phone call (critical, <1h response)

### 8.3 Critical Issue Protocol

**For critical security vulnerabilities:**

1. **Immediately**: Deprecate affected version
2. **Within 1 hour**: Notify users via GitHub Security Advisory
3. **Within 4 hours**: Publish fix or rollback
4. **Within 24 hours**: Post-mortem and prevention plan

**For critical bugs:**

1. **Immediately**: Deprecate and rollback
2. **Within 2 hours**: Acknowledge issue publicly
3. **Within 24 hours**: Publish fix
4. **Within 48 hours**: Post-mortem

### 8.4 Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: Community questions
- **Email**: [maintainer @vanguard.ui]
- **Twitter**: [@VanguardUI]
- **Discord**: [Invite link]

---

## Appendix A: Quick Reference Commands

```bash
# Pre-publish checklist
npm run test:coverage && npm run build && npm run typecheck && npm run lint && npm audit

# Version bump
npm version patch  # or minor, major, prerelease

# Publish
npm publish --access public

# Verify
npm view @vanguard/wooden-ui-kit

# Rollback
npm dist-tag add @vanguard/wooden-ui-kit@1.0.0 latest
npm deprecate @vanguard/wooden-ui-kit@1.0.1 "Critical bug"

# Monitor
npm view @vanguard/wooden-ui-kit downloads
```

---

## Appendix B: Release Checklist

```markdown
## Pre-Release
- [ ] All tests passing
- [ ] Coverage >80%
- [ ] TypeScript clean
- [ ] Lint clean
- [ ] Build successful
- [ ] Bundle size OK
- [ ] README updated
- [ ] CHANGELOG updated
- [ ] Documentation complete

## Release
- [ ] Version bumped
- [ ] Git commit created
- [ ] Git tag created
- [ ] Pushed to GitHub
- [ ] Published to npm
- [ ] GitHub release created
- [ ] Release notes published

## Post-Release
- [ ] Package verified on npm
- [ ] Installation test passed
- [ ] Import test passed
- [ ] Browser testing complete
- [ ] Performance tests OK
- [ ] Accessibility tests OK
- [ ] Monitoring setup
- [ ] Team notified
```

---

**Document Version:** 1.0.0  
**Last Updated:** 2026-03-16  
**Next Review:** 2026-04-16  
**Owner:** Vanguard Development Team
