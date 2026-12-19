const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { theme, typography } = require('./src/shared/theme');

const CSS = join(__dirname, 'src/shared/theme/global.css');

// Color classes come from global.css, so adding a token there is all it
// takes to get `bg-<token>` / `text-<token>`.
function colorsFromCss() {
  const css = readFileSync(CSS, 'utf8');
  const colors = {};
  for (const [, name] of css.matchAll(/--color-([\w-]+):/g)) {
    colors[name] = `rgb(var(--color-${name}) / <alpha-value>)`;
  }
  return colors;
}

function fontSizes() {
  return Object.fromEntries(
    Object.entries(typography).map(([name, t]) => [
      name,
      [
        `${t.fontSize}px`,
        { lineHeight: `${t.lineHeight}px`, fontWeight: t.fontWeight },
      ],
    ]),
  );
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: colorsFromCss(),
      spacing: { ...theme.spacing, gutter: theme.gutter },
      borderRadius: theme.radius,
      fontSize: fontSizes(),
      minHeight: { touch: theme.touchTarget },
      minWidth: { touch: theme.touchTarget },
    },
  },
  plugins: [],
};
