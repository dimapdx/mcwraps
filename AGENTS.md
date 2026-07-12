# AGENTS.md

## Project Goal

Premium production website for Magic City Wraps, a luxury automotive customization studio in Portland, Oregon.

Current project root: `/Users/alexeyovchinkin/Projects/MAGIC_CITY_WRAPS`.

The current stack is Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. This stack was explicitly requested for the production build.

Keep the implementation polished, readable, mobile-first, and easy to maintain.

## Before Changing Code

Read `README.md` before making changes. It is the project map: current structure, architecture, preview instructions, and important decisions live there.

Use it to avoid wasting time on unnecessary analysis and to keep changes aligned with the current project shape.

## Development Principles

- Build mobile-first, then enhance larger screens with media queries.
- Prefer clear, readable code over clever code.
- Keep reusable business content in `app/lib/site-data.ts`.
- Keep reusable UI in `app/components/`.
- Avoid large architectural changes without a clear reason.
- Do not add new dependencies unless they clearly improve the production site.

## Styling Organization

Use Tailwind utilities for layout and component-specific styling. Keep reusable global patterns in `app/globals.css`.

Do not add a UI framework or component library unless explicitly requested.

Whenever styling structure changes, update `README.md`.

## README Maintenance

After meaningful changes, update `README.md` if any of these changed:

- project purpose
- file structure
- page list
- styling organization
- JavaScript or API behavior
- design decisions
- setup or preview instructions

Keep `README.md` short but useful.

## Current Structure Direction

```text
/
  app/
    api/
    components/
    lib/
    globals.css
    layout.tsx
    page.tsx
  public/images/
  README.md
  AGENTS.md
```

This can change when needed, but keep the project simple and document meaningful changes in `README.md`.

## Design Direction

The site should feel luxury, precise, minimal, trustworthy, and appropriate for high-end vehicles and commercial fleet clients.

Balance:

- 70% luxury automotive brand
- 20% premium detailing studio
- 10% atmospheric Portland night energy

Use clear calls to action such as:

- Get a Quote
- View Portfolio
- Call Now
- Text Us
