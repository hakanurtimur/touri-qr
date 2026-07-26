# TouriQR business and guest demo

TouriQR is an account-free Antalya destination-experience demo for hotel
operators and guests. The business surface presents Antalya-wide, anonymous
demo signals; Kaleiçi is the only prepared and measurable pilot.

## Local development

Use Node.js 22 and pnpm.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Demo routes

- `/` — business landing with dashboard and guest-demo entry points.
- `/hotel/demo-hotel/plan` — account-free guest preference flow.
- `/experience/kaleici` — Kaleiçi route experience.
- `/dashboard/demo-hotel` — Antalya-first Hotel Intelligence dashboard.

## Checks

```bash
pnpm test
pnpm lint
pnpm run check:glb
pnpm build
```

## Demo integrity

The planning and dashboard decision surfaces are a static AI simulation; no
live model or live analytics service is connected. Guest feedback is stored
only on the current device for this demo and is not added to the dashboard's
static fixture data. The experience does not create guest accounts or personal
profiles.

## Vercel

Create the Vercel project with **Root Directory** set to `apps/web` and use
**Node.js 22**. `vercel.json` declares the Next.js framework.

`NEXT_PUBLIC_SITE_URL` is optional. When supplied, set it to the public site
origin (for example, `https://example.com`) without a trailing slash.
