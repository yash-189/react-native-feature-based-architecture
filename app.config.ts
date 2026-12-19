import type { ConfigContext, ExpoConfig } from 'expo/config';
import { version } from './package.json';

// One binary per variant, each with its own bundle id, so development,
// preview and production builds install side by side on one device.
const VARIANTS = {
  development: { suffix: '.dev', name: 'Starter (Dev)', scheme: 'starter-dev' },
  preview: {
    suffix: '.preview',
    name: 'Starter (Preview)',
    scheme: 'starter-preview',
  },
  production: { suffix: '', name: 'Starter', scheme: 'starter' },
} as const;

type Variant = keyof typeof VARIANTS;

const BUNDLE_ID = 'com.example.starter';

function readVariant(): Variant {
  const value = process.env.APP_VARIANT ?? 'development';
  if (value in VARIANTS) return value as Variant;
  throw new Error(
    `APP_VARIANT must be one of ${Object.keys(VARIANTS).join(', ')}; got "${value}".`,
  );
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const variantName = readVariant();
  const variant = VARIANTS[variantName];
  const bundleId = `${BUNDLE_ID}${variant.suffix}`;

  return {
    ...config,
    name: variant.name,
    slug: 'react-native-feature-based-architecture',
    version,
    scheme: variant.scheme,
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    ios: {
      bundleIdentifier: bundleId,
      supportsTablet: false,
      // CI sets BUILD_NUMBER; local builds use 1.
      buildNumber: process.env.BUILD_NUMBER ?? '1',
    },
    android: {
      package: bundleId,
      versionCode: Number(process.env.BUILD_NUMBER ?? 1),
      adaptiveIcon: {
        backgroundColor: '#FFFFFF',
        foregroundImage: './assets/android-icon-foreground.png',
        backgroundImage: './assets/android-icon-background.png',
        monochromeImage: './assets/android-icon-monochrome.png',
      },
    },
    plugins: [
      'expo-router',
      'expo-secure-store',
      [
        'expo-splash-screen',
        {
          image: './assets/splash-icon.png',
          imageWidth: 120,
          backgroundColor: '#FFFFFF',
          dark: { backgroundColor: '#0A0A0A' },
        },
      ],
      [
        '@sentry/react-native/expo',
        {
          organization: process.env.SENTRY_ORG,
          project: process.env.SENTRY_PROJECT,
          // Without a token the upload step would fail every local build;
          // a contributor with no Sentry account must still be able to run it.
          disableAutoUpload: !process.env.SENTRY_AUTH_TOKEN,
        },
      ],
    ],
    extra: { variant: variantName },
    experiments: {
      typedRoutes: true,
    },
  };
};
