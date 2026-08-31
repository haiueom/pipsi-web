# Pipsi Web

A fast, modern release mirror for game mods and tools. Browse and download the latest releases from GitHub with a clean neobrutalism interface.

> [!NOTE]
> This project mirrors GitHub releases for multiple game tools/mods, providing a centralized download hub with server-side rendering and API rate limit handling.

## Features

- **Fast Downloads** - Direct links to GitHub assets, no redirects or waiting
- **Always Updated** - Fetches the latest releases automatically
- **On-Demand Loading** - Load older versions progressively
- **Neobrutalism Design** - Bold, colorful UI with thick borders and offset shadows
- **Rate Limit Handling** - Uses Octokit with authentication for reliable API access
- **Custom Error Pages** - Styled 404 and 500 pages

## Project Structure

```
/
├── /hsr      # Honkai: Star Rail releases
├── /zzz      # Zenless Zone Zero releases
├── /gi       # Genshin Impact releases
├── /nte      # Neverness to Everness releases
└── /api/*   # Server-side API routes
```

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [React Router](https://reactrouter.com/) | v8 | Full-stack framework with SSR |
| [React](https://react.dev/) | 19 | UI library |
| [Tailwind CSS](https://tailwindcss.com/) | v4 | Styling |
| [Vite](https://vite.dev/) | 8 | Build tool |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Type safety |
| [Cloudflare Workers](https://workers.cloudflare.com/) | - | Serverless hosting |
| [Octokit](https://github.com/octokit/octokit.js) | 5.x | GitHub API client |

## Prerequisites

- [Node.js](https://nodejs.org/) >= 20
- [pnpm](https://pnpm.io/) >= 9
- [Cloudflare account](https://dash.cloudflare.com/sign-up) (for deployment)
- GitHub Personal Access Token with `public_repo` scope

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Z4ee/pipsi-web.git
cd pipsi-web
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment

Create a `.env.local` file in the root directory:

```bash
GITHUB_TOKEN=your_github_token_here
```

> [!TIP]
> Create a GitHub token at [Settings > Developer settings > Personal access tokens > Tokens (classic)](https://github.com/settings/tokens). Only the `public_repo` scope is needed.

### 4. Start development server

```bash
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with HMR |
| `pnpm build` | Create production build |
| `pnpm typecheck` | Generate types and run TypeScript check |
| `pnpm deploy` | Deploy to Cloudflare Workers |
| `pnpm preview` | Build and preview production locally |

## Deployment

### Deploy to Cloudflare Workers

1. Build the project:

   ```bash
   pnpm build
   ```

2. Set your GitHub token as a secret:

   ```bash
   wrangler secret put GITHUB_TOKEN
   ```

3. Deploy:

   ```bash
   pnpm deploy
   ```

Your app will be available at `https://pipsi-web.<your-subdomain>.workers.dev`.

## Architecture

### API Routes

The `/api/releases` endpoint proxies GitHub API requests with authentication:

```
GET /api/releases?owner=Z4ee&repo=Pipsi-HSR-Releases&perPage=5&page=1
```

This avoids rate limiting by using authenticated requests (higher rate limits) instead of unauthenticated calls.

### Error Handling

Custom neobrutalism error pages:

| Status | Background | Message |
|--------|------------|---------|
| 404 | Pink | Page Not Found |
| 500 | Orange | Something Went Wrong |

## Adding New Release Pages

1. Add route in `app/routes.ts`:

   ```ts
   route("newgame", "routes/newgame.tsx"),
   ```

2. Create `app/routes/newgame.tsx` using the existing pattern

3. Update owner, repo, title, description, and colors

## Styling

This project uses a **neobrutalism** design system with:

- Thick borders: `border-4 border-nb-black`
- Offset shadows: `shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`
- Hover effects: Translate + shadow reduction
- Bold colors: `nb-yellow`, `nb-pink`, `nb-blue`, `nb-green`, `nb-orange`, `nb-purple`

Custom colors are defined in `app/app.css`.

---

Built with React Router and deployed on Cloudflare Workers.
