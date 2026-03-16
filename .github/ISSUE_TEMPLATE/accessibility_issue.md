---
name: ♿ Accessibility Issue
description: Report an accessibility issue or WCAG compliance concern
title: '[A11y]: '
labels: ['accessibility', 'wcag', 'triage']
assignees: []
---

## Accessibility Issue Description

<!-- A clear and concise description of the accessibility issue -->

## WCAG Criterion

<!-- Which WCAG 2.1 criterion is affected? -->

- [ ] 1.1.1 Non-text Content (Level A)
- [ ] 1.3.1 Info and Relationships (Level A)
- [ ] 1.3.2 Meaningful Sequence (Level A)
- [ ] 1.4.1 Use of Color (Level A)
- [ ] 1.4.3 Contrast (Minimum) (Level AA)
- [ ] 1.4.4 Resize Text (Level AA)
- [ ] 1.4.10 Reflow (Level AA)
- [ ] 1.4.11 Non-text Contrast (Level AA)
- [ ] 2.1.1 Keyboard (Level A)
- [ ] 2.1.2 No Keyboard Trap (Level A)
- [ ] 2.4.3 Focus Order (Level A)
- [ ] 2.4.4 Link Purpose (In Context) (Level A)
- [ ] 2.4.6 Headings and Labels (Level AA)
- [ ] 2.4.7 Focus Visible (Level AA)
- [ ] 2.4.11 Focus Not Obscured (Minimum) (Level AA)
- [ ] 2.5.3 Label in Name (Level A)
- [ ] 2.5.7 Dragging Movements (Level AA)
- [ ] 2.5.8 Target Size (Minimum) (Level AA)
- [ ] 3.1.1 Language of Page (Level AAA)
- [ ] 3.1.2 Language of Parts (Level AAA)
- [ ] 3.2.4 Consistent Identification (Level AA)
- [ ] 3.3.1 Error Identification (Level A)
- [ ] 3.3.2 Labels or Instructions (Level A)
- [ ] 4.1.2 Name, Role, Value (Level A)
- [ ] 4.1.3 Status Messages (Level AA)
- [ ] Other (please specify): _________

## WCAG Conformance Level

<!-- What conformance level is affected? -->

- [ ] Level A (Critical)
- [ ] Level AA (Standard)
- [ ] Level AAA (Enhanced)

## Component

<!-- Which component is affected? -->

- [ ] WoodPanel
- [ ] WoodButton
- [ ] WoodCard
- [ ] WoodNavigation
- [ ] WoodSpeciesShowcase
- [ ] ThemeProvider
- [ ] Hooks
- [ ] Other (please specify): _________

## Issue Type

<!-- What type of accessibility issue is this? -->

- [ ] Keyboard Navigation
- [ ] Focus Management
- [ ] Screen Reader Support
- [ ] Color Contrast
- [ ] Text Alternatives
- [ ] Semantic Structure
- [ ] ARIA Attributes
- [ ] Touch Target Size
- [ ] Motion/Animation
- [ ] Error Handling
- [ ] Other (please specify): _________

## Steps to Reproduce

<!-- Steps to reproduce the accessibility issue -->

1. Open page with component
2. Use [screen reader/keyboard/other assistive technology]
3. Navigate to [specific element]
4. Observe [issue]

## Assistive Technology

<!-- Which assistive technology was used when discovering this issue? -->

- [ ] NVDA (Windows)
- [ ] JAWS (Windows)
- [ ] VoiceOver (macOS/iOS)
- [ ] TalkBack (Android)
- [ ] Dragon NaturallySpeaking
- [ ] Switch Control
- [ ] Eye Tracking
- [ ] Other (please specify): _________

## Browser & OS

<!-- Browser and operating system details -->

**Browser:**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Other: _________

**Version:** _________

**Operating System:**
- [ ] Windows 10/11
- [ ] macOS
- [ ] Linux
- [ ] iOS
- [ ] Android

## Expected Behavior

<!-- What should happen from an accessibility perspective? -->

## Actual Behavior

<!-- What actually happens? -->

## Code Example

<!-- Provide code that demonstrates the issue -->

```tsx
// Paste your code here
```

## Test Results

<!-- Results from accessibility testing tools -->

### axe-core

<!-- Run axe-core and paste results -->

```
Paste axe-core results here
```

### Lighthouse

<!-- Lighthouse accessibility score -->

- Score: ___/100
- Issues: [List issues]

### WAVE

<!-- WAVE tool results URL or screenshot -->

### Other Tools

<!-- Any other accessibility testing tools used -->

## Manual Testing Results

### Keyboard Navigation

- [ ] Tab order is logical
- [ ] All interactive elements are focusable
- [ ] Focus is visible
- [ ] No keyboard traps
- [ ] Custom components support keyboard interaction

**Issues Found:**
```
Describe keyboard navigation issues
```

### Screen Reader Testing

**NVDA:**
- [ ] Component is announced correctly
- [ ] State changes are announced
- [ ] Labels are read correctly

**VoiceOver:**
- [ ] Component is announced correctly
- [ ] State changes are announced
- [ ] Labels are read correctly

**TalkBack:**
- [ ] Component is announced correctly
- [ ] State changes are announced
- [ ] Labels are read correctly

**Issues Found:**
```
Describe screen reader issues
```

### Color Contrast

<!-- Test color contrast ratios -->

**Text on Background:**
- Foreground color: #______
- Background color: #______
- Contrast ratio: ___:1 (required: 4.5:1 for normal text, 3:1 for large text)

**UI Components:**
- Foreground color: #______
- Background color: #______
- Contrast ratio: ___:1 (required: 3:1)

**Tool Used:** [e.g., WebAIM Contrast Checker, Colour Contrast Analyser]

## Screenshots/Videos

<!-- Add screenshots or screen recordings demonstrating the issue -->

## Suggested Fix

<!-- If you have ideas for how to fix this, please share -->

```tsx
// Suggested code changes
```

## References

<!-- Link to relevant WCAG documentation or resources -->

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- Other: _________

## Priority

<!-- How critical is this accessibility issue? -->

- [ ] Critical - Blocks users with disabilities completely
- [ ] High - Significantly impacts users with disabilities
- [ ] Medium - Impacts some users in some situations
- [ ] Low - Minor inconvenience, workarounds available

## Checklist

<!-- Please confirm the following -->

- [ ] I have tested with at least one assistive technology
- [ ] I have referenced specific WCAG criteria
- [ ] I have provided clear reproduction steps
- [ ] I have tested in multiple browsers if applicable
- [ ] I have checked existing issues for duplicates

## Are You Willing to Help?

<!-- Would you be interested in helping fix this issue? -->

- [ ] Yes, I can help test the fix
- [ ] Yes, I can provide accessibility expertise
- [ ] Yes, I can implement the fix
- [ ] No, I'm just reporting the issue

---

**Note:** Accessibility issues are prioritized based on their impact on users with disabilities. Critical issues are addressed immediately.
