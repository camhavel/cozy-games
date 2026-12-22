# Cozy Games

Lean directory for cozy, relaxing video games. Built with Astro.

## Local development (Termux / any computer)

```bash
npm install
npm run dev
```

Open the URL shown (usually http://localhost:4321 or your phone's local IP).

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repo
2. Go to [Cloudflare Pages](https://pages.cloudflare.com)
3. Create a project → Connect to Git → select the repo
4. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy

## Project structure

```
src/
  data/games.ts       # Game data + Amazon affiliate links
  layouts/            # Shared layout + affiliate disclosure
  pages/              # Routes
  styles/global.css   # Design system
```

Affiliate links are already wired for several games. Add more in `src/data/games.ts` under the `affiliate` field.
