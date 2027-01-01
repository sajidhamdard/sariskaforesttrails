# Sariska Forest Trails

A static, single-page resort website built with Next.js App Router, React, TypeScript, Tailwind CSS and Lucide icons.

## Local development

```bash
npm install
npm run optimize:images
npm run dev
```

Original photographs remain untouched in `assets`. `src/data/assets.json` maps each source to its alt text and responsive output variants in `public/assets/optimized`. Run `npm run optimize:images` to recursively inventory source and public images, generate responsive WebP renditions and gallery thumbnails, and update the manifest. Optional AVIF renditions are generated only when they are meaningfully smaller by running `npm run optimize:images -- --avif`. The script writes the complete CSV inventory and size summary to `reports/`.

The site uses native `<picture>` source selection with WebP fallback and pre-generated files, so static export does not depend on a runtime image service. Gallery thumbnails are lazy-loaded; the larger rendition is requested only when a lightbox opens. The hero uses a dedicated mobile crop and high-priority loading.

The generated source inventory and image-size comparison are in `reports/image-inventory.csv` and `reports/image-optimization-summary.md`. Lighthouse results and test limitations are documented in `reports/lighthouse-report.md`, with the raw desktop and mobile reports alongside it.

## Production build

```bash
npm run optimize:images
npm run lint
npm run typecheck
npm run build
```

The static website is generated in `out/`. Deploy the contents of that directory to a static host configured to serve `index.html` for the site root. The site does not require a Node.js server, backend, database or API.

The WhatsApp links are static enquiry links. Room details and availability are not simulated. Future booking and availability services can be connected through the existing presentation/data separation without changing the static Phase 1 behavior.
