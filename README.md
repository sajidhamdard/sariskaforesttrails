# Sariska Forest Trails

A static resort website built with Next.js App Router, React, TypeScript, Tailwind CSS and Lucide icons. The site includes a home page and room detail pages.

## Tech stack

- **Next.js App Router and React** for pages, components and static site generation.
- **TypeScript** for application code and data models.
- **Tailwind CSS and CSS** for styling, with Lucide React for icons.
- **Sharp** for generating responsive WebP and optional AVIF images.
- **ESLint and TypeScript** for linting and type checking.
- **GitHub Actions and GitHub Pages** for automated static deployment.

## Project structure

```text
assets/                     Source photographs and logo
public/                     Static assets, robots.txt and sitemap.xml
  assets/optimized/         Generated image renditions
reports/                    Image inventory, optimization and Lighthouse reports
scripts/                    Image optimization scripts
src/
  app/                      Pages, shared layout, global styles and site icon
    cottage-room/           Cottage Room route
    family-room/            Family Room route
    suite-room/             Suite Room route
  components/               Shared UI, gallery, responsive images and room layout
  data/                     Room content and image manifest
  lib/                      Business details, URL paths and WhatsApp helpers
.github/workflows/          GitHub Pages deployment workflow
next.config.ts              Static export, base path and build configuration
```

## Developer notes

- The home page is `src/app/page.tsx`; shared layout and metadata are in `src/app/layout.tsx`. Global styles are in `src/app/globals.css`.
- Each room route selects its content from `src/data/rooms.ts` and renders the shared `src/components/rooms/RoomDetailPage.tsx`. Update the room data for descriptions, amenities and metadata.
- `src/components/site-sections.tsx` contains home page sections and the shared footer. The header, gallery, responsive images and WhatsApp button have separate components in `src/components/`.
- `src/data/assets.json` maps image IDs to source files, alt text and optimized renditions. `src/data/assets.ts` exposes the manifest and the `getPhoto` lookup.
- Business details and the site URL are in `src/lib/constants.ts`; enquiry messages and links are in `src/lib/whatsapp.ts`. The sitemap and robots file are maintained in `public/`.
- The GitHub Pages base path is defined in `src/lib/site-path.ts` and used by `next.config.ts`. Next.js `Link` adds it to internal page links; use `publicAssetPath` for root-relative public assets rendered directly, and avoid adding the prefix twice.
- The site is statically exported. Avoid features that require a runtime server, and check the exported routes and assets when changing navigation or deployment paths.

## Local development

```bash
npm ci
npm run optimize:images
npm run dev
```

Use Node.js 24 and open `http://localhost:3000/sariskaforesttrails/`.

## Image optimization

Original photographs remain untouched in `assets`. `src/data/assets.json` maps each source to its alt text and responsive output variants in `public/assets/optimized`. Run `npm run optimize:images` to recursively inventory source and public images, generate responsive WebP renditions and gallery thumbnails, and update the manifest. Optional AVIF renditions are generated only when they are meaningfully smaller by running `npm run optimize:images -- --avif`. The script writes the complete CSV inventory and size summary to `reports/`.

The default WebP-only command removes optional AVIF renditions and their manifest references. Use the `--avif` option to retain AVIF support, as the deployment workflow does. Review generated image, manifest and report changes before committing; do not edit the original photographs.

The site uses native `<picture>` source selection with WebP fallback and pre-generated files, so static export does not depend on a runtime image service. Gallery thumbnails are lazy-loaded; the larger rendition is requested only when a lightbox opens. The hero uses a dedicated mobile crop and high-priority loading.

The generated source inventory and image-size comparison are in `reports/image-inventory.csv` and `reports/image-optimization-summary.md`. Lighthouse results and test limitations are documented in `reports/lighthouse-report.md`, with the raw desktop and mobile reports alongside it.

## Production build

```bash
npm run optimize:images -- --avif
npm run lint
npm run typecheck
npm run build
```

The static website is generated in `out/`, with URLs configured for the `/sariskaforesttrails` base path. It does not require a Node.js server, backend, database or API. The generated `out/` directory is not committed.

## GitHub Pages deployment

The deployment URL is https://sajidhamdard.github.io/sariskaforesttrails/.
In the repository's **Settings > Pages**, set **Build and deployment > Source** to **GitHub Actions**. The deployment workflow installs dependencies, generates optimized images, runs checks, builds the static site and publishes only `out/`. It runs automatically after every push to `main`.

To deploy manually, open the repository's **Actions** tab, select **Deploy to GitHub Pages**, choose **Run workflow**, select `main`, and confirm. If the `github-pages` environment has protection rules, satisfy any required approvals before deployment.

The WhatsApp links are static enquiry links. Room details and availability are not simulated. Future booking and availability services can be connected through the existing presentation/data separation without changing the static Phase 1 behavior.
