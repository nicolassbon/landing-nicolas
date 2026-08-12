# Nicolás Bon Landing

My personal portfolio website. It showcases selected projects, my process, and ways to get in touch.

## Stack

- Astro 7
- TypeScript
- pnpm
- Netlify Forms

## Getting started

Requires Node.js 22.12.0 or later and pnpm.

```bash
pnpm install
pnpm dev
```

## Commands

```bash
pnpm dev      # Start the local development server
pnpm build    # Create the production build in dist/
pnpm check    # Run Astro checks, build, tests, and output validation
pnpm preview  # Preview the production build locally
```

## Deployment

The site is configured for Netlify. Deploy from the `main` branch with:

- Build command: `pnpm build`
- Publish directory: `dist`

Set `SITE_URL` in Netlify to the production URL so canonical and social metadata use the correct origin.
