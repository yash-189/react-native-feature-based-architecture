# Architecture

This document holds the decisions and rules the code can't state about
itself. It doesn't list files or component APIs; those live in the code.
When this file and the code disagree, the code is right: fix this file.

## Layers

```
app  →  features  →  entities  →  shared
```

Imports flow one way, toward `shared`. Biome (`noRestrictedImports` in
`biome.json`) fails the build on any import against that direction.

| Layer       | Holds                                                            | May import       |
| ----------- | ---------------------------------------------------------------- | ---------------- |
| `app/`      | Expo Router routes. Screens call hooks and compose features.     | everything       |
| `features/` | User flows: "the user can ___"                                   | entities, shared |
| `entities/` | Shared nouns: "a ___". Data, rules and display UI for one thing. | shared           |
| `shared/`   | Code that knows nothing about this app                           | itself only      |

Two more rules make the layers hold as the app grows:

- **No imports within a layer.** A feature never imports another feature,
  and an entity never imports another entity. Shared code moves down a
  layer; two features meet only in a screen.
- **One door per slice.** Other code imports a feature or entity through
  its `index.ts` only.

Inside `shared/` the order is `theme → lib → ui`, with `store` beside `ui`.
`theme` imports nothing, because `tailwind.config.js` loads it under Node.
`ui` never imports the store: `providers/` reads the store and applies it.

### Noun or flow?

|       | Entity                                             | Feature                                 |
| ----- | -------------------------------------------------- | --------------------------------------- |
| Test  | "a ___": an event, a user                          | "the user can ___": save an event       |
| Holds | schema, api, query options, formatters, display UI | forms, mutations, flow state, action UI |

A rule that is true of the thing everywhere ("free when the price is 0")
goes with the entity. A rule that exists only during one flow goes with the
feature. When a feature's component turns out to be needed by a second
feature, that is the signal to move it down: `EventList` started in
`browse-events` and moved to `entities/event` when Saved needed it.

Entity UI never contains a feature's action. `EventCard` takes an `action`
slot; the screen passes in `SaveButton`. That keeps entities below features.

### How a slice grows

Files start flat. When a second file of a kind appears (two components, two
hooks), both move into a folder (`components/`, `hooks/`). An `api.ts` past
roughly 300 lines becomes `api/`. No empty folders in advance.

## Single owners

| Concept                       | Owner                                                                   |
| ----------------------------- | ----------------------------------------------------------------------- |
| Colors                        | `shared/theme/global.css`, mirrored by `scripts/gen-colors.mjs`         |
| Spacing, radius, touch target | `shared/theme/index.ts`                                                 |
| Type scale                    | `shared/theme/typography.ts`                                            |
| Date and money wording        | `shared/lib/format.ts`                                                  |
| Query keys                    | `shared/lib/query.ts`                                                   |
| Environment                   | `.env` → `shared/lib/env.ts` (validated with Zod)                       |
| Tokens                        | `shared/lib/http/tokens.ts` (access) · `shared/lib/secure.ts` (refresh) |

Libraries that should be swappable have one owner file each, and Biome
blocks importing them anywhere else: axios (`shared/lib/http`), the icon
pack (`shared/ui/Icon.tsx`), toasts (`shared/ui/toast.ts`), MMKV, secure
storage and Sentry.

## Styling

NativeWind classes by default. Use `style` only for animated values,
runtime values (safe-area insets) and props on third-party components,
which NativeWind silently ignores (`expo-image`, `FlashList`).

`npm run check:tokens` fails on raw colors, raw radius, raw font sizes and
Tailwind's size classes outside `shared/theme`. Radius is named by role
(`rounded-card`, `rounded-control`, `rounded-field`), so every card stays
identical when the value changes. Props that need a color string read
`useColor()`.

Dark mode uses NativeWind's `colorScheme.set()`. Adding a `dark` class to
the root view breaks Expo Router when the device theme changes.

## Data

- **Server data lives in TanStack Query**, never copied into Zustand.
  Zustand holds UI state only (`shared/store`) and the signed-in user.
- **Every response is parsed with Zod** in the entity's `api.ts`, so a
  server change fails at one clear place.
- **Each query key is paired with its fetch once**, as `queryOptions` in
  the owner's `queries.ts`. Two features can't read one cache entry
  through different requests.
- `shared/lib/query.ts` connects Query to `AppState` (refetch on
  foreground) and NetInfo (pause offline, resume on reconnect).

## Auth

```
launch → restoreSession()
           no refresh token      → signed out
           refresh + /me ok      → signed in
           offline or > 5s       → signed in as the cached user
           refresh token refused → signed out
```

- The **access token** is kept in memory only, and minted again from the
  refresh token on each launch.
- The **refresh token** sits in the Keychain/Keystore (`expo-secure-store`).
- On a 401 the client refreshes once and retries once. Concurrent 401s
  share one refresh, so token rotation never sees a reused token.
- A refresh that fails **offline keeps the session**; only a refused
  refresh token signs the user out.
- **Sign-out** clears tokens, the cached user, the whole query cache and
  the Sentry user. Leaving the cache would show one user's data to the next.

Route groups use `Stack.Protected` with mutually exclusive guards, and each
group has an `index.tsx`, or `/` is unmatched while that group is active.

## Environments and builds

`APP_VARIANT` (`development`, `preview`, `production`) picks the bundle id,
name and URL scheme in `app.config.ts`, so all three install side by side.

Builds are local: `expo prebuild` generates `ios/` and `android/` (not
committed), then Xcode or Gradle builds them. After adding or upgrading a
native package, rebuild with `npm run ios`; Metro only reloads JavaScript.

`EXPO_PUBLIC_*` variables are compiled into the app and readable by anyone
who has it. Secrets belong on the server.

The CI `native-changes` job compares the native fingerprint with the base
branch. A changed fingerprint means the change needs a store build; an
unchanged one means JavaScript only, which an over-the-air update could
ship once `expo-updates` and an update server are added.

## Errors and monitoring

- Expo Router's `ErrorBoundary` (`shared/ui/RouteError.tsx`) catches render
  errors per route, reports them and offers a retry.
- The HTTP client reports 5xx responses. Offline errors and 4xx are expected
  and not reported.
- With no `EXPO_PUBLIC_SENTRY_DSN`, Sentry is off. Source map upload runs
  only when `SENTRY_AUTH_TOKEN` is set, so local builds need no account.

## Testing

- **Jest + Testing Library** for logic and components. Tests use the same
  MSW handlers as the app; an unmocked request fails the test.
- **Pure logic in plain `.ts` files** (`search.ts`, `format.ts`) with a test
  beside them.
- **Maestro** (`.maestro/`) drives the real app for sign-in, browse and save.

## Adding things later

| Need                 | Where                                                              |
| -------------------- | ------------------------------------------------------------------ |
| Over-the-air updates | `expo-updates` + an update server; the fingerprint job is ready    |
| Push notifications   | an entity (`notification`) + a feature per flow                    |
| Offline-first cache  | TanStack Query persister over MMKV in `shared/lib/query.ts`        |
| Analytics            | one owner file in `shared/lib`, locked in `biome.json` like Sentry |
| Translations         | `expo-localization` + i18next in `shared/lib`                      |
