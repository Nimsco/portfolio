# Portfolio Design System Master File

The active design system is [DESIGN.md](../../DESIGN.md). That file is the source of truth for the finished portfolio and overrides generated recommendations in older versions of this file.

## Project

Nimesh Joshi portfolio. Named aesthetic: **Night Terminal / Code as Craft**. Direction: technical editorial, asymmetric, deliberate, and personal.

## Final tokens

| Token | Value | Role |
| --- | --- | --- |
| `--background` | `#080B13` | Charcoal/navy canvas |
| `--surface` | `#0D1220` | Quiet raised surface |
| `--surface-strong` | `#121A2B` | Focused interactive surface |
| `--foreground` | `#F2F5FB` | Main text |
| `--muted` | `#A8B2C6` | Supporting text |
| `--subtle` | `#74819B` | Metadata |
| `--border` | `rgba(157, 176, 212, .17)` | Hairlines |
| `--accent` | `#6794FF` | Actions and active state |
| `--accent-strong` | `#8AAEFF` | Focus/hover accent |
| `--violet` | `#A582FF` | 3D artwork only |
| `--signal` | `#87D9BC` | Availability marker |

## Type

- IBM Plex Sans: body and headings.
- JetBrains Mono: short labels and technical metadata.
- Load through `next/font/google`; expose `--font-text` and `--font-display` directly.

## Shape and spacing

- 8px base spacing, 2px corners, 1px hairlines, no shadows.
- Desktop navigation rail: 88px. Mobile top bar: 56px.
- Spacious sections, readable text measure, asymmetric project panels.
- Primary buttons are electric blue; secondary actions are outlined.

## Motion and 3D

- Motion for React controls DOM transitions and section reveals.
- Reduced motion renders final states and stops ambient 3D movement.
- The lazily loaded R3F scene is a faceted glass/metal object with fine orbit lines and sparse particles. Pause it offscreen, on mobile reduce DPR and particles, and provide both a static loading fallback and WebGL fallback.
- Keep subtle gradients and refraction within the hero artwork and abstract project studies only.

## Content rules

Only use the confirmed Showgraphy and NeForum project names. Keep descriptions, technologies, thumbnails, and links empty until supplied. Do not invent profile URLs, career facts, dates, or metrics. The CV stays out of `public/` and has no download link.

