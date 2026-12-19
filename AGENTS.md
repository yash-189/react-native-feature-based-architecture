# Agent and contributor guide

Expo SDK 58 / React Native 0.88 app. Read `docs/architecture.md` before any
structural change: it holds the layers, single owners and auth rules.

## Expo changes fast

APIs move between SDK releases. Before using an Expo or React Native API,
check the docs for this SDK: https://docs.expo.dev/versions/v58.0.0/ and
https://docs.expo.dev/llms.txt. Install packages with `npx expo install`,
which picks versions that match the SDK.

## Rules

- **Layers:** `app → features → entities → shared`, imports one way only.
  Features never import features; entities never import entities. Import
  a slice through its `index.ts`. Biome enforces all of this.
- **No raw colors, radius or type outside `src/shared/theme`.** Use token
  classes, `Text` variants, or `useColor()` for string props.
- **Server data lives in TanStack Query**, never in Zustand.
- **Every data screen handles loading, error, empty and content.**
- **Screens hold no business logic:** hooks and composition only.
- **Tokens never leave** `shared/lib/http/tokens.ts` and `shared/lib/secure.ts`.
- Named exports only, except route files. No `any`, no `console`.
- Comments explain why, never what.
- Don't add speculative code; build a thing when its second use appears.

## Builds

Local builds only: `npm run ios` / `npm run android` (`expo prebuild`, then
Xcode or Gradle). No EAS. `ios/` and `android/` are generated; never edit
them by hand. After adding a native package, rebuild the app.

## Before finishing

```bash
npm run check
```

Then run the app and look at the change. Type checks don't catch missing
native modules, worklet errors, or NativeWind classes on third-party views.

Never commit unless asked.
