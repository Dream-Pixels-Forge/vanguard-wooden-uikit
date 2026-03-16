/**
 * Security Utilities for Input Sanitization
 *
 * Provides functions to sanitize user inputs and prevent common security issues
 * such as XSS, CSS injection, and prototype pollution.
 *
 * @module utils/security
 */

/**
 * Sanitize className strings to prevent CSS injection and XSS attacks
 *
 * Removes potentially dangerous patterns from className strings:
 * - Event handlers (onclick, onerror, etc.)
 * - CSS expressions
 * - URL references
 * - JavaScript protocols
 *
 * @param className - Raw className string to sanitize
 * @returns Sanitized className string
 *
 * @example
 * sanitizeClassName('btn btn-primary') // 'btn btn-primary'
 * sanitizeClassName('btn onclick="alert(1)"') // 'btn'
 * sanitizeClassName('btn url(javascript:alert(1))') // 'btn'
 */
export function sanitizeClassName(className: string | undefined | null): string {
  if (!className) return '';

  // Convert to string if not already
  const input = String(className);

  // Split into individual classes
  const classes = input.split(/\s+/);

  // Filter out dangerous classes
  const safeClasses = classes.filter((cls) => {
    if (!cls) return false;

    // Check for event handler patterns
    if (/^on[a-z]+/i.test(cls)) return false;

    // Check for CSS expression patterns
    if (/expression\s*\(/i.test(cls)) return false;

    // Check for URL patterns that could be dangerous
    if (/url\s*\(/i.test(cls)) return false;

    // Check for javascript: protocol
    if (/javascript:/i.test(cls)) return false;

    // Check for data: protocol (could contain scripts)
    if (/data:/i.test(cls)) return false;

    // Check for vbscript: protocol
    if (/vbscript:/i.test(cls)) return false;

    // Only allow alphanumeric, hyphen, underscore, and basic characters
    // This prevents most injection attempts
    if (!/^[a-zA-Z0-9_\-]+$/.test(cls)) return false;

    return true;
  });

  return safeClasses.join(' ');
}

/**
 * Validate that a string is safe to use as an HTML attribute value
 *
 * @param value - String to validate
 * @returns True if safe, false otherwise
 */
export function isValidAttributeValue(value: string): boolean {
  if (!value) return true; // Empty is safe

  // Check for dangerous patterns
  const dangerousPatterns = [
    /javascript:/i,
    /vbscript:/i,
    /data:\s*text\/html/i,
    /expression\s*\(/i,
    /on[a-z]+\s*=/i,
  ];

  return !dangerousPatterns.some(pattern => pattern.test(value));
}

/**
 * Safely merge user-provided style objects with component styles
 *
 * @param userStyle - User-provided style object
 * @param baseStyle - Base component styles
 * @returns Merged and sanitized style object
 */
export function safeStyleMerge(
  userStyle: React.CSSProperties | undefined,
  baseStyle: React.CSSProperties
): React.CSSProperties {
  if (!userStyle) return baseStyle;

  // Only allow known CSS properties
  const allowedProperties = new Set([
    'color',
    'backgroundColor',
    'border',
    'borderColor',
    'borderWidth',
    'borderStyle',
    'borderRadius',
    'padding',
    'margin',
    'fontSize',
    'fontWeight',
    'fontStyle',
    'fontFamily',
    'textAlign',
    'textTransform',
    'letterSpacing',
    'lineHeight',
    'opacity',
    'visibility',
    'display',
    'position',
    'top',
    'right',
    'bottom',
    'left',
    'width',
    'height',
    'minWidth',
    'minHeight',
    'maxWidth',
    'maxHeight',
    'overflow',
    'zIndex',
    'flex',
    'flexDirection',
    'justifyContent',
    'alignItems',
    'gap',
    'cursor',
    'transition',
    'transform',
    'boxShadow',
    'textShadow',
    'filter',
    'backdropFilter',
  ]);

  const sanitized: React.CSSProperties = { ...baseStyle };

  for (const [key, value] of Object.entries(userStyle)) {
    // Skip CSS custom properties (could be used for injection)
    if (key.startsWith('--')) continue;

    // Only allow known properties
    if (!allowedProperties.has(key)) continue;

    // Validate value is safe
    if (typeof value === 'string' && !isValidAttributeValue(value)) continue;

    sanitized[key as keyof React.CSSProperties] = value;
  }

  return sanitized;
}

/**
 * Prevent prototype pollution by validating object keys
 *
 * @param obj - Object to validate
 * @returns True if safe, false if prototype pollution detected
 */
export function isSafeObject(obj: Record<string, unknown>): boolean {
  const dangerousKeys = ['__proto__', 'constructor', 'prototype'];
  return !dangerousKeys.some(key => key in obj);
}

/**
 * Safely parse JSON with prototype pollution protection
 *
 * @param jsonString - JSON string to parse
 * @returns Parsed object or null if unsafe
 */
export function safeJSONParse<T = unknown>(jsonString: string): T | null {
  try {
    const parsed: unknown = JSON.parse(jsonString);

    // Only validate objects
    if (typeof parsed !== 'object' || parsed === null) {
      return parsed as T;
    }

    // Check for prototype pollution
    if (!isSafeObject(parsed as Record<string, unknown>)) {
      console.warn('[Security] Prototype pollution attempt detected');
      return null;
    }

    return parsed as T;
  } catch (error) {
    console.warn('[Security] JSON parse failed:', 
      error instanceof Error ? error.message : 'Unknown error');
    return null;
  }
}
