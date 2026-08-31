# AGENTS.md

## Project Overview
Simple website mirroring GitHub releases for multiple games. Each release page fetches the latest release on load, with on-demand loading for older versions.

**Release Pages:**
- `/hsr` - Honkai: Star Rail (`Pipsi-HSR-Releases`)
- `/zzz` - Zenless Zone Zero (`Pipsi-ZZZ-Releases`)
- `/gi` - Genshin Impact (`MiniPipsi-GI-Releases`)
- `/nte` - Neverness to Everness (`Pipsi-NTE-Releases`)

**Landing page:** `/` (2x2 grid with buttons to each release page)

## Package Manager
Always use `pnpm`. Never use `npm` or `yarn`.

Note: Dockerfile currently uses npm - needs updating to pnpm.

## Commands
- `pnpm dev` - Start dev server (http://localhost:5173)
- `pnpm build` - Production build
- `pnpm start` - Serve production build locally
- `pnpm typecheck` - Generate types and run TypeScript check
- `pnpm deploy` - Build and deploy to Cloudflare Pages
- `pnpm preview` - Build and preview Cloudflare Pages locally

## Tech Stack
- React Router v8 (SSR enabled)
- React 19
- Tailwind CSS v4
- Vite 8
- TypeScript 5.9
- Cloudflare Pages (Wrangler)

## Styling
Use neobrutalism design style with thick borders (3-4px), offset box shadows, and bold colors.

**Custom colors defined in `app/app.css`:**
- `nb-yellow`, `nb-pink`, `nb-blue`, `nb-green`, `nb-orange`, `nb-purple`, `nb-black`, `nb-white`

## Color Scheme

| Page | Background | Landing Button | Load Older Button |
|------|------------|----------------|-------------------|
| HSR | `bg-nb-pink` | `bg-nb-pink` | `bg-nb-purple` |
| ZZZ | `bg-nb-orange` | `bg-nb-orange` | `bg-nb-purple` |
| GI | `bg-nb-green` | `bg-nb-green` | `bg-nb-purple` |
| NTE | `bg-nb-blue` | `bg-nb-blue` | `bg-nb-purple` |

## Dependencies
Do not add any dependency without asking first.

## Routes
Routes are defined in `app/routes.ts` following React Router v8 pattern:

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("hsr", "routes/hsr.tsx"),
  route("nte", "routes/nte.tsx"),
  route("gi", "routes/gi.tsx"),
  route("zzz", "routes/zzz.tsx"),
] satisfies RouteConfig;
```

To add a new release page:
1. Add route entry in `app/routes.ts`
2. Create new file in `app/routes/[game].tsx`
3. Copy structure from existing release page
4. Update GitHub API URL, title, description, and colors

## Release Page Structure

All release pages (`hsr.tsx`, `zzz.tsx`, `gi.tsx`, `nte.tsx`) follow the same pattern:

**1. Loader:** Fetches only the latest release initially (`?per_page=1`)
**2. Client-side state:** Manages loaded releases, pagination, loading state
**3. On-demand loading:** "Load Older Versions" button fetches 5 more releases per click
**4. Release card layout:**
   - Version badge (yellow) + LATEST badge (green, only on first release)
   - Date (responsive: inline on large screens, below badges on small screens)
   - Release name
   - Asset list with download buttons
   - Release notes (if available)

**Responsive patterns:**
- Download button: Shows only `↓` icon on small screens, `Download ↓` on large screens
- Date: Inline with badges on large screens, below badges on small screens
