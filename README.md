# Aida Website

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

Landing page + Privacy Policy + Terms of Service for the Aida あいだ Discord music bot.
Static site, deployed to Cloudflare Pages.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- next-intl (TH default, EN toggle)
- Static export (`output: 'export'`)

## Local development

```bash
cd website
npm install
npm run dev
```

Open http://localhost:3000 — redirects to `/th/`

## Build for production

```bash
npm run build
```

Output: `out/` directory (static HTML/CSS/JS).

Test locally: `npx serve out`

## Configuration

All external URLs live in [`config.ts`](./config.ts):

- `chromeStore` — Chrome Web Store URL ✅
- `botInvite` — **TODO**: Discord OAuth invite URL (set after generating in Developer Portal)
- `discordInvite` — **TODO**: Community Discord invite link (set after creating server)
- `email` — `contact@aida-bot.xyz` (setup Cloudflare Email Routing → forward to gmail)

## Translations

Edit [`messages/th.json`](./messages/th.json) and [`messages/en.json`](./messages/en.json).
Both files must have the same keys.

## Deploy to Cloudflare Pages

1. Push code to GitHub (`mumuhrk/discord-youtube-bot`)
2. Cloudflare dashboard → Pages → Create → Connect to GitHub
3. Build configuration:
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `cd website && npm ci && npm run build`
   - **Build output directory**: `website/out`
   - **Root directory**: `/` (leave empty)
4. Environment variables: none needed
5. Deploy → wait for first build to complete
6. **Add custom domain**:
   - Pages project → Custom domains → Set up `aida-bot.xyz`
   - DNS already on Cloudflare → CNAME added automatically
7. Verify HTTPS works at https://aida-bot.xyz

## Email setup (Cloudflare Email Routing)

Free way to get `contact@aida-bot.xyz` forwarding to your gmail:

1. Cloudflare dashboard → `aida-bot.xyz` → Email → Email Routing
2. Enable Email Routing (auto-adds MX records)
3. Routing rules → Create address: `contact@aida-bot.xyz` → forward to your gmail
4. Verify gmail (click verification email)
5. Done — sending works one-way (incoming → your gmail)

## Updating Privacy Policy / Terms

If Chrome extension changes data collection behavior:

1. Edit `privacy.*` keys in `messages/th.json` and `messages/en.json`
2. Bump `lastUpdated` date in both files
3. Push → auto-deploy
4. If material change → notify users via Discord community server

## Status indicator

`StatusBadge.tsx` polls `https://api.aida-bot.xyz/api/health` every 60 seconds.
The endpoint must return `{ status: 'ok', guilds: <number>, uptime: <seconds> }`.

If you change the API base URL, update `SITE.apiBase` in `config.ts`.

## Related repositories

Part of the **Aida** project:

- 🤖 [aida-discord-bot](https://github.com/mumuhrk/aida-discord-bot) — the Discord music bot + REST API
- 🌐 **aida-website** — this repo (landing page, privacy & terms)
- 🧩 [aida-extension](https://github.com/mumuhrk/aida-extension) — Chrome extension

## License

[MIT](LICENSE)
