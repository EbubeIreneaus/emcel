# Emcel Properties Nuxt Site

This Nuxt app is a copy of the existing static Emcel website. The original HTML pages remain outside `app/` as a reference and are not changed by the migration.

## Run locally

```bash
npm install
npm run dev
```

## Structure

- `app/pages/` contains the six Nuxt routes.
- `app/components/` contains reusable site chrome and page sections.
- `app/data/static-pages.json` contains the original static page markup, with Wix runtime scripts removed.
- `public/assets/css/`, `public/assets/fonts/`, and `public/media/` preserve the current styles and media.

Project content is static for now. No Sanity connection or API calls are configured.
