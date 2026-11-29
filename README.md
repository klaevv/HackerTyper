# HackerTyper

Look like a movie hacker. Tap **Tap and hack!** to spew fake code onto the screen; **Clear** to
start over.

Built with Expo SDK 58, React Native 0.88, React 19 and TypeScript.

## Getting started

```bash
nvm use          # Node 22
npm install
npm start        # then scan the QR code with Expo Go, or press i / a / w
```

## Scripts

| Script                | What it does                                  |
| --------------------- | --------------------------------------------- |
| `npm start`           | Expo dev server                               |
| `npm run ios/android` | Dev server + open simulator / emulator        |
| `npm run web`         | Run in the browser                            |
| `npm run check`       | Typecheck, lint, format check and tests (CI)  |
| `npm test`            | Jest (`jest-expo` + React Native Testing Lib) |
| `npm run format`      | Prettier                                      |
| `npm run doctor`      | `expo-doctor` dependency/config sanity check  |

## AI agents

Agent instructions live in [`AGENTS.md`](./AGENTS.md) (imported by `CLAUDE.md`). Shared Claude
Code settings — permissions for the check commands and a Prettier format-on-edit hook — are in
`.claude/settings.json`.
