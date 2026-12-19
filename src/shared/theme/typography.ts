// One type scale: every Text variant maps to one entry, and tailwind.config.js
// turns each into a `text-<variant>` class. No raw sizes anywhere else.

export const typography = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '700' },
  headline: { fontSize: 24, lineHeight: 30, fontWeight: '700' },
  title: { fontSize: 18, lineHeight: 24, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 18, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
} as const;

export type TextVariant = keyof typeof typography;
