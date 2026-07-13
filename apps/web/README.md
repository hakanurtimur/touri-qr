# TouriQR Hadrian Gate Demo

## Run

Use Node.js `^20.19`, `^22.12`, or newer.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Experience

1. Wait for `hadrian-gate.glb` to load.
2. Read the opening card and select **Keşfet**.
3. Select any of the five numbered hotspots.
4. Read the Turkish story card while the camera focuses on the named GLB target.
5. Orbit or zoom the model, close the card, or select **Sıfırla**.

## Checks

```bash
pnpm check:glb
pnpm test
pnpm lint
pnpm build
```

The demo intentionally excludes QR scanning, routes, additional landmarks, audio, CMS
integration, analytics, AR, and deployment.
