// Loaded by tailwind.config.js under Node: no react-native imports here,
// directly or transitively.

export const theme = {
  spacing: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
  },
  /** The screen's side margin; every page edge reads it. */
  gutter: 16,
  // Radius by role, not size: every card shares one radius, so they stay
  // identical when it changes.
  radius: {
    control: 9999,
    card: 16,
    field: 12,
  },
  /** Smallest tappable size (Apple HIG 44pt, Material 48dp → 44 floor). */
  touchTarget: 44,
} as const;

export type { TextVariant } from './typography';
export { typography } from './typography';
