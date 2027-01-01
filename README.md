# Sariska Forest Trails

A static resort website built with Next.js App Router, React, TypeScript, Tailwind CSS and Lucide icons. The site includes a home page and room detail pages.

## Local development

```bash
npm ci
npm run optimize:images
npm run dev
```

Use Node.js 24 and open `http://localhost:3000/sariskaforesttrails/`.

Original photographs remain untouched in `assets`. `src/data/assets.json` maps each source to its alt text and responsive output variants in `public/assets/optimized`. Run `npm run optimize:images` to recursively inventory source and public images, generate responsive WebP renditions and gallery thumbnails, and update the manifest. Optional AVIF renditions are generated only when they are meaningfully smaller by running `npm run optimize:images -- --avif`. The script writes the complete CSV inventory and size summary to `reports/`.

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
