# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repo.
`CLAUDE.md` imports this file, so keep this the single source of truth.

## What this is

HackerTyper — a tiny Expo / React Native toy app. Tap **"Tap and hack!"** to prepend a random
fake "hacker" code snippet to the screen; **Clear** resets it.

## Stack

- Expo SDK 58, React Native 0.88, React 19, TypeScript (strict + `noUncheckedIndexedAccess`)
- Jest via `jest-expo` + `@testing-library/react-native`
- ESLint 9 flat config (`eslint-config-expo` + `eslint-config-prettier`), Prettier 3
- npm (lockfile: `package-lock.json`). Node version in `.nvmrc`.

## Layout

```
index.ts                     entry, registerRootComponent(App)
App.tsx                      root: SafeAreaProvider + ScrollView shell
src/components/TextDisplay   the screen (state + buttons + output)
src/hacks.ts                 snippet data + pickHack(random)
src/theme.ts                 colors / font sizes
src/__tests__/               jest tests
```

## Commands

```bash
npm start              # expo dev server
npm run check          # typecheck + lint + format:check + tests — run before declaring done
npm run typecheck
npm run lint
npm run format         # prettier --write
npm test
```

Add packages with `npx expo install <pkg>` so versions match the SDK. If that can't reach
api.expo.dev, look up the pinned version in `node_modules/expo/bundledNativeModules.json`.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. Before touching an Expo / RN API, check the `expo`
major in `package.json` and read `https://docs.expo.dev/versions/v<major>.0.0/` or
https://docs.expo.dev/llms.txt instead of answering from memory.

## Rules

- Use `SafeAreaView` from `react-native-safe-area-context`, not `react-native`.
- Function components + hooks only; no class components.
- Keep randomness injectable (`random?: () => number`) so tests stay deterministic.
- `ios/` and `android/` are generated (CNG) and git-ignored — configure native via `app.json`.
- Expo Go only ships bundled native modules; a new native dep needs a dev build.
