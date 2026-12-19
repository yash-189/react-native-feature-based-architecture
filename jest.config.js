const preset = require('jest-expo/ios/jest-preset');

// msw's dependencies ship ES modules as .mjs only, which the preset's
// Babel transform skips; reuse that same transform for them.
const babel = preset.transform['\\.[jt]sx?$'];

/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo/ios',
  transform: { ...preset.transform, '\\.mjs$': babel },
  setupFiles: ['<rootDir>/src/test/env.ts'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|lucide-react-native|sonner-native|@shopify/flash-list|nativewind|react-native-css-interop|msw|@mswjs/.*|@open-draft/.*|rettime|until-async|outvariant|strict-event-emitter|headers-polyfill|tough-cookie|tldts|tldts-core))',
  ],
  // msw/node must resolve its Node build, not the React Native one.
  testEnvironmentOptions: { customExportConditions: [''] },
  testPathIgnorePatterns: ['/node_modules/', '/.maestro/'],
};
