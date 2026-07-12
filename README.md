# Magic City Wraps Website

Premium production website for Magic City Wraps, a luxury automotive customization studio in Portland, Oregon.

Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

Current local project root: `/Users/alexeyovchinkin/Projects/MAGIC_CITY_WRAPS`.

## Current Structure

```text
/
  app/
    api/quote/route.ts
    components/
      BeforeAfterSlider.tsx
      MotionSection.tsx
      PortfolioGallery.tsx
      QuoteForm.tsx
    lib/site-data.ts
    globals.css
    layout.tsx
    page.tsx
  public/images/
    services/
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
- Filterable portfolio gallery.
- Interactive before/after comparison slider.
- Quote request form with required-field validation.
- Contact section with Google Maps embed, click-to-call, email, and Instagram placeholder.
- SEO metadata in `app/layout.tsx`.

## Quote Email

Quote submissions post to `app/api/quote/route.ts`.

Email delivery uses Resend. Copy `.env.example` to `.env.local` and set:

```text
RESEND_API_KEY=
QUOTE_TO_EMAIL=mcwrapspdx@gmail.com
QUOTE_FROM_EMAIL=Magic City Wraps <quotes@yourdomain.com>
```

Without `RESEND_API_KEY`, the form validates but returns a configuration message instead of sending email.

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
