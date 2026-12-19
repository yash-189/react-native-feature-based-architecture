# React Native Feature-Based Architecture

[![CI](https://github.com/yash-189/react-native-feature-based-architecture/actions/workflows/ci.yml/badge.svg)](https://github.com/yash-189/react-native-feature-based-architecture/actions/workflows/ci.yml)
![Expo SDK](https://img.shields.io/badge/Expo%20SDK-58-000020)
![License](https://img.shields.io/badge/license-MIT-blue)

A production-ready Expo starter with a layered, feature-based architecture whose
boundaries are enforced by the linter. It ships a small events app that runs
end to end against a built-in mock backend, and one command removes it.

## Highlights

- **Four layers, checked by Biome.** `app → features → entities → shared`.
  Features never import each other, and entities never import each other.
  A wrong import fails lint with a message saying where the code belongs.
- **Mobile-grade auth.** Access token in memory, refresh token in the
  Keychain/Keystore, one refresh shared by concurrent 401s, an offline-safe
  launch that never holds the splash on a slow network.
- **TanStack Query wired for React Native.** Refetch when the app returns to
  the foreground, pause offline and resume on reconnect, optimistic updates.
- **Design tokens with one owner.** Colors live in one CSS file and are
  mirrored to TypeScript by a generator; a script fails on any raw color,
  radius or font size outside the theme.
- **Runs with no backend.** MSW serves the API in development and in tests,
  using the same handlers. Production bundles contain no mock code.
- **Release-ready config.** Development, preview and production variants that
  install side by side, typed routes, Sentry (off until you add a DSN), and a
  CI check that tells you whether a change needs a new store build.

## Stack

Expo SDK 58 · React Native 0.88 · Expo Router · TypeScript · NativeWind ·
TanStack Query · Zustand · React Hook Form + Zod · Axios · FlashList ·
expo-image · MMKV · expo-secure-store · Sentry · MSW · Jest + Testing Library ·
Maestro · Biome

## Getting started

Requires Node 24 (`nvm use`), Xcode for iOS and Android Studio for Android.

```bash
cp .env.example .env
npm install
npm run ios        # or: npm run android
```

Sign in with **any email** and the code **123456**.

The first run builds the native app (a development build, not Expo Go). After
that, `npm start` is enough until you add or upgrade a native package.

## Scripts

| Script                       | Does                                                   |
| ---------------------------- | ------------------------------------------------------ |
| `npm run ios` / `android`    | build and run the development app                      |
| `npm start`                  | start Metro for an installed development build         |
| `npm run check`              | the full gate: tokens, lint, route types, tsc, tests   |
| `npm test`                   | unit and component tests                               |
| `npm run colors:gen`         | regenerate `colors.ts` after editing `global.css`      |
| `npm run reset`              | remove the events demo, keep the architecture and auth |
| `npm run native:fingerprint` | hash of everything native, for release decisions       |

End-to-end tests: install [Maestro](https://maestro.mobile.dev), run the app,
then `maestro test .maestro`.

## Structure

```
src/
  app/              routes only; screens compose features
  features/         user flows: auth, browse-events, save-event
  entities/         shared nouns: session, event
  shared/
    ui/             design system: Text, Button, Input, Icon, states, toast
    lib/            http, env, query, storage, secure, monitoring
    theme/          tokens: global.css, colors (generated), typography
    store/          UI state only
  providers/        app-wide providers
  mocks/            MSW handlers and demo data
  test/             Jest setup
```

The test for where code goes: *"a ___"* (an event, a user) is an entity.
*"The user can ___"* (sign in, save an event) is a feature. Code that knows
nothing about this app is shared.

See [docs/architecture.md](docs/architecture.md) for the rules, the auth flow
and the reasoning behind each decision.

## Starting a new app

```bash
npm run reset
```

Then rename the app in `app.config.ts` (`BUNDLE_ID`, names, schemes), set
`EXPO_PUBLIC_API_URL`, and add your first entity next to `entities/session`.

## License

MIT
