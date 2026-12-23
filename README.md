# stage-02 — FE-02: Look, type, a pattern for every program

The shared design-system foundation for Stage 1 (the daily loop): colours, type, motion
primitives and the 84-day pattern, in both looks (`.lk-peacock`, `.lk-night`) and all three
times of day (dawn/day/dusk). Blocks FE-07, FE-08, FE-29, FE-30, FE-31.

```
npm install
npm run dev   # http://localhost:3002
```

The `/` page is the review page the ticket asks for: every part, side by side, with controls
to switch look, time of day and preview reduced motion.

- `styles/tokens.css` — verbatim copy of `../design/app.css` (the source of truth; don't hand-edit here).
- `app/globals.css` — self-hosted fonts, type scale, button/card/sheet primitives (same content as `../design/system.css`).
- `components/`, `lib/` — `ThemeProvider`, `TabBar`, `PatternSVG` and their dependencies; copies also live in `../design/shared-components/` for other tickets to lift.
- `public/fonts/` — self-hosted Anek Latin + Anek Devanagari `.woff2` (source also in `../design/fonts/`).

See `../design/README.md` for what's shared across tickets and why.
