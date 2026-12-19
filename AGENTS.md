# Portfolio project notes

- Keep the site frontend-only. Do not add an API, database, or authentication.
- Use the App Router, strict TypeScript, Tailwind CSS, Motion, and React Three Fiber.
- Keep the 3D hero scene isolated in a client component, lazy loaded, and provide a static fallback.
- Keep the supplied personal content in `src/data` so it is easy to revise.
- Do not invent credentials, dates, project details, numbers, or profile URLs. Showgraphy and NeForum details come from their public Nimsco repository READMEs. Add screenshots only when supplied.
- The CV is source material only. Do not copy it into `public/`, provide a CV download, or otherwise attach it to the portfolio.
- Respect reduced motion, keyboard focus, semantic landmarks, and responsive layout.

## Portfolio design rules

- Follow `DESIGN.md` for the visual system and milestone scope. It overrides generated design-system suggestions where the user's brief differs.
- Keep the Night Terminal editorial direction: charcoal/navy surfaces, high-contrast IBM Plex Sans, sparse JetBrains Mono labels, electric-blue actions, violet restricted to 3D light, 2px corners, hairline borders, and no card shadows.
- Use an 88px desktop navigation rail and a 56px mobile top bar. Keep the content asymmetrical and spacious; do not turn each section into a repeated card grid.
- Keep all rendered copy factual. Use the project data in src/data for the verified descriptions, stacks and links.
- Keep the hero scene in dynamically loaded client components; reduce its workload on mobile, pause it offscreen, and show a static fallback.
- Provide a visible pause control for the ambient hero animation; also stop it for reduced-motion preferences.
- Preserve a Design Lounge credit in the footer.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
