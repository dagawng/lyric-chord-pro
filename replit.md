# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

- **mobile** (`artifacts/mobile`) — Chord Sheet: Expo mobile app for displaying chord charts over lyrics with transposition. Uses AsyncStorage for local persistence (no backend).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Mobile**: Expo SDK 54 + Expo Router
- **API framework**: Express 5 (unused for mobile artifact)
- **Database**: PostgreSQL + Drizzle ORM (unused for mobile artifact)
- **Validation**: Zod (`zod/v4`)

## Mobile App Architecture

- **Routing**: Stack-based via Expo Router. Routes: `/` library, `/song/[id]` viewer, `/edit/[id]` editor, `/new` create.
- **State**: `SongsContext` (React Context) wrapping AsyncStorage CRUD. Seeded with three classic songs on first launch.
- **Chord format**: ChordPro-style inline brackets — `[C]Lyric text [F]continues here`. Section markers use `# Verse 1`, `# Chorus`, etc.
- **Transposition**: `lib/chords.ts` — root-note + suffix parsing, slash-chord aware, sharp/flat preference based on key.
- **Theme**: Warm cream paper / terracotta palette in `constants/colors.ts` with light + dark variants.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
