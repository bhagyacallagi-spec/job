import { type ClassValue, clsx } from "clsx";

/**
 * Utility function to conditionally join class names
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Spacing scale constants (in pixels)
 * Use only these values: 8, 16, 24, 40, 64
 */
export const spacing = {
  8: "8px",
  16: "16px",
  24: "24px",
  40: "40px",
  64: "64px",
} as const;

/**
 * Color system constants
 */
export const colors = {
  background: "#F7F6F3",
  foreground: "#111111",
  accent: "#8B0000",
  muted: "#6B6B6B",
  success: "#4A7C59",
  warning: "#B8860B",
  border: "#E5E4E0",
} as const;

/**
 * Transition timing constants
 */
export const transitions = {
  fast: "150ms ease-in-out",
  normal: "200ms ease-in-out",
} as const;

/**
 * Typography constants
 */
export const typography = {
  serif: "'Newsreader', Georgia, serif",
  sans: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  lineHeight: {
    tight: 1.2,
    normal: 1.6,
    relaxed: 1.8,
  },
  maxWidth: "720px",
} as const;
