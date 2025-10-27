// css-var-resolver (ESM)
// Read CSS custom properties from JavaScript with optional fallback values.
// Zero dependencies. Safe in SSR: returns fallback if window/document missing.

/**
 * Read a CSS custom property (variable) from the computed styles.
 * - Works in browsers; in non-DOM environments returns the fallback.
 * - Accepts names with or without the `--` prefix.
 *
 * @template T
 * @param {string} name - CSS variable name, e.g. "--primary-color" or "primary-color".
 * @param {T} [fallback] - Value to return if the CSS variable is not defined.
 * @param {Element|undefined} [element] - Optional element to read from (defaults to document.documentElement).
 * @returns {string|T|undefined} The computed CSS variable value (trimmed) or the fallback.
 */
export function cssVar(name, fallback, element) {
  // SSR/Non-DOM safety
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return fallback;
  }

  try {
    const el = element || document.documentElement;
    if (!el) return fallback;

    const varName = name.startsWith('--') ? name : `--${name}`;
    const style = window.getComputedStyle(el);
    // getPropertyValue returns empty string if not found
    const value = style.getPropertyValue(varName).trim();
    return value || fallback;
  } catch {
    // In very old browsers or restricted environments, fail safely
    return fallback;
  }
}

export default cssVar;
