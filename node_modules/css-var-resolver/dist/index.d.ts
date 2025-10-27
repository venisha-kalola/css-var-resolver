// Type definitions for css-var-resolver
// Project: css-var-resolver
// Definitions by: Your Name <https://github.com/yourname>

export type CssVarFallback<T = string | undefined> = T | undefined;

/**
 * Read a CSS custom property (variable) from the computed styles.
 *
 * @param name CSS variable name, with or without the leading `--`.
 * @param fallback Optional value returned when variable is not defined or in non-DOM environments.
 * @param element Optional element to read from (defaults to document.documentElement).
 * @returns The computed CSS variable value (trimmed) or the fallback.
 */
export function cssVar<T = string | undefined>(
  name: string,
  fallback?: T,
  element?: Element
): string | T | undefined;

export default cssVar;
