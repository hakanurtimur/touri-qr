# TouriQR Design System

This file is the persisted UI/UX Pro Max source of truth. Page overrides live under `pages/`.

## Product

TouriQR is an Antalya-wide, account-free QR, 3D, and AI destination platform.
Kaleiçi is the first prepared pilot.

The operator dashboard uses static demo fixtures and a static AI simulation.
Kaleiçi is the only prepared and measurable pilot; local-device guest feedback
does not alter its dashboard data.

## Core Tokens

| Role | Value |
| --- | --- |
| Background | `#081018` |
| Raised surface | `#101B26` |
| Primary text | `#F6F0E5` |
| Secondary text | `#B9C1C6` |
| Digital signal | `#67E8F9` |
| Heritage route | `#D9A94E` |
| Primary action | `#E75B42` |
| Structural line | `#35424D` |

## Brand Application

- Use `TouriQRLogo` rather than a text-only wordmark. Choose the approved dark
  or light surface asset for its background and retain the 120px minimum
  horizontal lockup width.
- Product dashboard coral and focus states use the shared `--tq-coral` and
  `--tq-focus` tokens.
- Keep the dashboard's compact analytical layout distinct from the cinematic
  landing while preserving the same logo, focus treatment, and minimum 44px
  interactive targets.

## Type

- Display: Bodoni Moda, Georgia fallback.
- Body/interface: Manrope, system sans-serif fallback.
- Body minimum: 16px.
- Body measure: 68ch maximum.
- Display maximum: 96px with tracking no tighter than `-0.035em`.

## Layout

- Mobile-first breakpoints: 375, 768, 1024, 1440.
- Touch targets: at least 44 by 44 pixels.
- Use a fluid gutter and an 8px spacing rhythm.
- Avoid repeated identical cards, nested cards, decorative grids, and oversized radii.

## Motion

- Native scroll plus GSAP ScrollTrigger.
- One pinned section maximum.
- Transform and opacity first.
- Full `prefers-reduced-motion` alternative.
- One dynamically imported R3F Canvas; no decorative infinite animation.

## Quality Gates

- WCAG 2.2 AA contrast and keyboard behavior.
- No fake metrics, reviews, badges, or partner logos.
- No generic stock tourists, purple AI palette, neon cyberpunk, or beige heritage theme.
- No content may depend on WebGL to remain understandable or actionable.
