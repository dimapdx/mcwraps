# Magic City Wraps Website

Premium production website for Magic City Wraps, a luxury automotive customization studio in Portland, Oregon.

Built with Next.js 15, TypeScript, and Tailwind CSS.

Current local project root: `/Users/alexeyovchinkin/Projects/MAGIC_CITY_WRAPS`.

## Current Structure

```text
/
  app/
    components/
      BeforeAfterSlider.tsx
      Section.tsx
      PortfolioGallery.tsx
      QuoteForm.tsx
    lib/site-data.ts
    globals.css
    layout.tsx
    page.tsx
  public/images/
    mcwraps-logo.svg
    services/
  scripts/
    generate-responsive-images.mjs
  package.json
  package-lock.json
  tailwind.config.ts
  tsconfig.json
  .env.example
  .gitignore
  README.md
  AGENTS.md
```

## Main Features

- Cinematic hero with 75% viewport height on mobile and full-screen height on larger viewports.
- Image-rich premium service cards with cinematic overlays.
- Responsive WebP image variants served with `srcset`/`sizes`, plus PNG fallbacks for browsers without WebP support.
- Filterable portfolio gallery.
- Quote request form with required-field validation.
- Contact section with Google Maps embed, click-to-call, email, and Instagram placeholder.
- SEO metadata in `app/layout.tsx`.
- Vector Magic City Wraps logo in the hero navigation.

## Static Deployment

The project is configured for a static Next.js export. Run `npm run build` to generate deployable files in `out/`, which can be hosted on any static file host or opened directly from `out/index.html` for local preview.

The quote form opens the visitor's default email app with a prefilled request addressed to `mcwrapspdx@gmail.com`; no server-side environment variables or API routes are required.

## Development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Development Notes

- Build mobile-first.
- Keep reusable business content in `app/lib/site-data.ts`.
- Keep reusable sections/components in `app/components/`.
- Keep global reusable CSS patterns in `app/globals.css`.
- Update this README when the structure, pages, styling organization, JavaScript/API behavior, or preview instructions change.
- Run `node scripts/generate-responsive-images.mjs` after replacing an original PNG in `public/images/` to refresh its responsive WebP variants.
