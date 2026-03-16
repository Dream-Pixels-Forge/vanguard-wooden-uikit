# 🔒 Security Policy

Thanks for helping make Vanguard Wooden UI Kit safe!

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.0-alpha.x | ✅ Security updates |

## Reporting a Vulnerability

We take security seriously. If you discover a security issue, please follow these steps:

### **DO NOT** Create a Public Issue

Please **do not** create public GitHub issues for security vulnerabilities.

### How to Report

1. **Email:** security@vanguard-ui-kit.dev (recommended)
2. **GitHub Security Advisories:** Use the "Report a vulnerability" button
3. **Include:**
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### Response Timeline

- **Initial Response:** Within 48 hours
- **Status Update:** Within 5 business days
- **Fix Timeline:** Depends on severity (see below)

### Severity Levels

| Severity | Response Time | Fix Timeline |
|----------|--------------|--------------|
| Critical | 24 hours | 7 days |
| High | 48 hours | 14 days |
| Medium | 5 days | 30 days |
| Low | 7 days | Next release |

## Security Best Practices for Contributors

When contributing code, please follow these guidelines:

### 1. Input Validation

```typescript
// ✅ GOOD: Validate all props
interface Props {
  className?: string;
  species: WoodSpecies;  // Typed enum
}

// Validate user-provided strings
const safeClassName = sanitizeClassName(props.className);
```

### 2. Secure localStorage Usage

```typescript
// ✅ GOOD: Validate before storing
function savePreferences(prefs: ThemePreferences) {
  // Validate structure
  if (!isValidPreferences(prefs)) {
    throw new Error('Invalid preferences');
  }
  
  // Safe to store
  localStorage.setItem(KEY, JSON.stringify(prefs));
}

// ✅ GOOD: Validate after loading
function loadPreferences(): ThemePreferences | null {
  const stored = localStorage.getItem(KEY);
  const parsed = JSON.parse(stored);
  
  // Runtime validation
  if (!isValidPreferences(parsed)) {
    return null;
  }
  
  return parsed;
}
```

### 3. Avoid Dangerous Patterns

```typescript
// ❌ BAD: Never use eval
eval(userInput);

// ❌ BAD: Never use dangerouslySetInnerHTML without sanitization
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ GOOD: Use safe alternatives
const result = safeEval(userInput);
<div>{sanitizeHTML(userInput)}</div>
```

### 4. Error Handling

```typescript
// ✅ GOOD: Don't expose internal errors
try {
  // operation
} catch (error) {
  // Log full error internally
  console.error('Operation failed:', error);
  
  // Show generic message to users
  throw new Error('Operation failed. Please try again.');
}
```

### 5. Dependencies

- Keep dependencies updated
- Run `npm audit` regularly
- Use Dependabot/Renovate for automated updates
- Review security advisories for dependencies

## Current Security Status

### Latest Audit

- **Date:** 2026-03-16
- **Status:** ✅ Secure
- **Critical Issues:** 0
- **High Priority:** 1 (being addressed)
- **Report:** [.dev_notes/SECURITY_AUDIT.md](./.dev_notes/SECURITY_AUDIT.md)

### Known Issues

| Issue | Severity | Status | ETA |
|-------|----------|--------|-----|
| localStorage validation | High | In Progress | v1.0.0-alpha.2 |
| className sanitization | Medium | Planned | v1.0.0-alpha.3 |

## Security Features

### Built-in Protections

- ✅ TypeScript type safety
- ✅ No eval() or Function() usage
- ✅ No dangerouslySetInnerHTML
- ✅ Proper error handling
- ✅ No sensitive data storage
- ✅ Resource cleanup (AudioContext, etc.)

### Recommended for Consuming Applications

If you're using this library in your application, we recommend:

1. **Content Security Policy (CSP)**
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'; script-src 'self' 'unsafe-inline';">
   ```

2. **Subresource Integrity (SRI)**
   ```html
   <script src="vanguard-wooden-ui-kit.js" 
           integrity="sha384-..." 
           crossorigin="anonymous"></script>
   ```

3. **HTTPS Only**
   - Always serve over HTTPS in production

4. **Regular Updates**
   - Keep the library updated
   - Monitor security advisories

## Security Tools

We use the following security tools:

- **npm audit:** Dependency vulnerability scanning
- **ESLint:** Code quality and security patterns
- **TypeScript:** Type safety
- **GitHub Security Advisories:** Vulnerability reporting

## Contact

- **Security Email:** security@vanguard-ui-kit.dev
- **PGP Key:** [Available upon request]

## Acknowledgments

We'd like to thank the following for their security contributions:

- Security researchers who report vulnerabilities
- Contributors who follow secure coding practices
- The open-source security community

---

**Last Updated:** 2026-03-16  
**Next Review:** 2026-06-16
