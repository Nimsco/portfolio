# Nimesh Joshi — Portfolio Design System

## Direction

**Night Terminal / Code as Craft.** A technical editorial portfolio that treats software as considered work. Use a strong page grid, deliberate asymmetry, quiet borders, precise typography, and one carefully lit 3D artifact. It should feel like a personal instrument panel, not a sci-fi dashboard or a stock portfolio template.

The structural kit is Design Lounge's `night-terminal` recipe: `night-desk` theme, `terminal-native` type pairing, `editorial` family, `hero-flashlight-reveal` hero, `text-scramble-reveal` effect, and `stacking-cards-scroll` work treatment. Adapt the kit to the user's explicit charcoal/navy, electric-blue, and violet brief. Motion stays optional and informational content stays readable without it.

## Reference research

- [Bruno Simon](https://bruno-simon.com/): one unmistakable interactive 3D centerpiece can carry a portfolio's identity. Keep this portfolio's scene quiet and let the content remain the main way to navigate.
- [Stefan Vitasović portfolio case study](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/): restrained type and a singular visual technique can feel authored without filling every section with effects.

These are references for hierarchy and restraint only; do not copy their content or layouts.

## Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `--background` | `#080B13` | Main ink/navy canvas |
| `--surface` | `#0D1220` | Quiet raised regions |
| `--surface-strong` | `#121A2B` | Focused interactive region |
| `--foreground` | `#F2F5FB` | Primary text |
| `--muted` | `#A8B2C6` | Supporting text |
| `--subtle` | `#74819B` | Labels and metadata |
| `--border` | `rgba(157, 176, 212, .17)` | Hairlines and divisions |
| `--accent` | `#6794FF` | Primary action and active state |
| `--accent-strong` | `#8AAEFF` | Focus and hover contrast |
| `--violet` | `#A582FF` | Refraction and small 3D highlights |
| `--signal` | `#87D9BC` | Availability marker only |

Blue is the only general-purpose accent. Violet belongs to the artwork. Keep glow close to the object and avoid gradient text, broad bloom, or glass panels behind ordinary copy.
The user specifically asked for subtle gradients. Keep them inside the hero artwork and abstract project studies only.

## Type

- **Body and headings:** IBM Plex Sans. Calm, readable, humanist.
- **Technical labels:** JetBrains Mono. Use sparingly for small metadata, section codes, and skill labels.
- Use a fluid display scale with a firm maximum line length. Large hero type is the primary decorative element; section headings stay direct and readable.
- Prefer sentence case for prose. Use uppercase only for short technical labels. No numbered eyebrow labels.

## Shape, space, and layout

- Editorial family: 2px corner radius; no card shadows; outlined actions; thin borders instead of nested panels.
- 8px base spacing. Use generous section spacing, a readable text measure (`60–68ch`), and a 12-column desktop grid with asymmetric hero/project proportions.
- Desktop navigation is an 88px fixed vertical rail. On narrow screens it becomes a 56px top bar with an accessible menu panel. Keep at least 44px interaction targets.
- Main page content has an 88px desktop inset and a 56px mobile top inset. Never let anchors hide under the fixed navigation.
- Projects are two editorial case-study panels with decorative geometry, descriptions and links.

## Motion and interaction

- Motion for React is the primary DOM animation system. Use short opacity/position entrance reveals, one sliding active-nav marker, and restrained hover/focus transitions.
- Hero text reveals by line with no typewriter delay. Gentle rotation, floating fragments and orbital elements animate the artwork. Pause 3D scenes offscreen and on reduced-motion preferences.
- Provide a visible pause control for ambient page animation. Section drawings drift slowly and respond to scroll progress. Keep them decorative and behind the content.
- Pointer light on the artwork is decorative. Keep it inside the scene boundary and make the underlying object legible without pointer input.
- On mobile, lower 3D pixel ratio, remove extra particles/rings, and disable pointer tracking.
- Honor `prefers-reduced-motion` globally; render final states immediately. No scroll-jacking, motion-dependent content, parallax on small screens, or `transition: all`.

## 3D art direction

- A compact faceted glass/metal object, two fine orbit lines, a few blue/violet lights, and sparse particles on a transparent canvas.
- R3F lives behind a dynamically loaded client boundary. Keep the scene in reusable `HeroScene`, `SceneCanvas`, and `FloatingObject` components. Cap DPR and geometry cost; pause outside the viewport.
- The Canvas has a CSS faceted-orb fallback and the scene is decorative to assistive technology.

## Content and components

- Personal content lives in `src/data`. Never invent profile URLs, employment facts, project details, dates, numbers, or technology lists.
- Showgraphy and NeForum are the only named projects. Their descriptions, stacks and links come from the public Nimsco repository READMEs. Keep description, stack, thumbnail, live URL, and GitHub URL editable in the data model.
- Show the degree as graduated from Islington College with London Metropolitan University. The CV stays source material only: never put it in `public/` or expose a download.
- Use semantic sections, one `h1`, an accessible skip link, visible focus, real anchors for navigation, and buttons only for actions.
- Footer attribution: “Designed using Design Lounge”.

## Motion and completion

The hero combines a faceted core, wireframe, metallic ring, orbital satellites, fragments and particles. Section and project artwork uses lazy-loaded 3D scenes with static fallbacks. Distinct line drawings respond to scroll in each section. The hero and skills pause controls share playback state. Desktop project panels use sticky positioning and a ScrollTrigger scale transition. ScrollTrigger also coordinates section entrances and artwork reveals. Reduced motion disables these effects and mobile retains natural scrolling.

Profiles and contact are included. Profile URLs and project details remain editable placeholders until supplied. The four AWS Academy courses and Cloud Quest appear under training. Spline is configured for future editable scenes, subject to account sign-in.
