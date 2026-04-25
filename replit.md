# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

- **mobile** (`artifacts/mobile`) — Chord Sheet (brand: Chord Gyi): Expo mobile app showing a read-only catalog of chord charts. Fetches songs from the API server. Premium Ultimate-Guitar-style UI with Trending / Top 100 / Library tabs, search, genre filtering, and a sticky in-song toolbar (transpose, font size, auto-scroll).
- **api-server** (`artifacts/api-server`) — Express 5 API serving the chord catalog at `/api/songs` and `/api/songs/:id`. Source of truth for song data; the mobile app is read-only.
- **mockup-sandbox** (`artifacts/mockup-sandbox`) — Vite preview server for component mockups.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Mobile**: Expo SDK 54 + Expo Router + @tanstack/react-query
- **API framework**: Express 5
- **Codegen**: orval generating react-query hooks (`@workspace/api-client-react`) and zod schemas (`@workspace/api-zod`) from `lib/api-spec/openapi.yaml`
- **Validation**: Zod (`zod/v3`)

## Mobile App Architecture

- **Routing**: Stack-based via Expo Router. Routes: `/` library, `/song/[id]` viewer. (No add/edit/delete — read-only.)
- **Data layer**: `@workspace/api-client-react` generated react-query hooks. Base URL configured at startup via `setBaseUrl(\`https://${EXPO_PUBLIC_DOMAIN}\`)` so relative `/api/...` paths hit the API server through the Replit proxy.
- **API helpers**: `lib/api.ts` re-exports thin `useSongs` / `useSong` wrappers around the generated `useListSongs` / `useGetSong` hooks.
- **Chord format**: ChordPro-style inline brackets — `[C]Lyric text [F]continues here`. Section markers use `# Verse 1`, `# Chorus`, etc.
- **Transposition**: `lib/chords.ts` — root-note + suffix parsing, slash-chord aware, sharp/flat preference based on key.
- **Theme**: Premium ink + amber palette in `constants/colors.ts` (light + dark). Uses Inter (400/500/600/700/800).

## API Server Architecture

- **Entry**: `artifacts/api-server/src/index.ts` (binds to `PORT`, defaults to 8080).
- **Routes**: `routes/health.ts` (`/api/healthz`) and `routes/songs.ts` (`/api/songs`, `/api/songs/:id`).
- **Catalog**: Curated, in-memory dataset in `lib/songs.ts` (~25 songs across genres with metadata: difficulty, capo, tuning, BPM, year, rating, plays, trending/featured flags, ChordPro content).
- **OpenAPI spec**: `lib/api-spec/openapi.yaml` — change here, then run codegen.

## Key Commands

- `pnpm --filter @workspace/api-spec run codegen` — regenerate api-zod & api-client-react from `openapi.yaml`
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
