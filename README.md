# GradRight Counselor — Dashboard

A faithful, editable rebuild of the counselor-flow prototype, as a fresh
**Next.js (App Router) + TypeScript + Tailwind CSS** project.

It reproduces the counselor workspace with eight routes:

- `/dashboard` — funnel, student connects, upcoming meets, community prompt, recent activity
- `/chats` — two-pane messenger
- `/calls` — Meet: stats, activity chart, ongoing/upcoming, history
- `/community` — post composer, feed, for-you, trending topics
- `/profile` — profile editor (identity, contact, background) + profile-strength rail
- `/transactions` — earnings stats, chart, bank payout, transactions table
- `/reviews` — rating stats, chart, student reviews
- `/badges` — earned and locked badges

All data is mock data generated in `lib/data.ts` (the prototype is a static
demo with no backend).

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it redirects to `/dashboard`.

## Deploy to Vercel

1. Push this repo to GitHub (already done if you created it via the setup).
2. In the Vercel dashboard, **Add New → Project → Import** this repository.
3. Framework preset auto-detects **Next.js**. No env vars needed. Click **Deploy**.

Or via CLI:

```bash
npx vercel          # first run prompts you to log in
npx vercel --prod   # production deploy
```

## Tech

- Next.js 14 (App Router)
- React 18, TypeScript
- Tailwind CSS 3
- lucide-react icons
- Inter (via `next/font`)
- Hand-rolled SVG sparkline / area charts (no chart dependency)
