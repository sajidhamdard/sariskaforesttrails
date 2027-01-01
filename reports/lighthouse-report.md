# Lighthouse performance report

## Test setup

- Target: production static export in `out/`, served locally at `127.0.0.1:4173`.
- Lighthouse CLI: 13.9.1.
- Mobile: simulated mobile profile (412 x 823 viewport, 150 ms RTT, 1.6 Mbps, 4x CPU slowdown).
- Desktop: Lighthouse desktop preset with simulated throttling.
- Scores are lab results from this local static server, not field data from the deployed host.

## Results

| Profile | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 76 | 100 | 96 | 100 | 5.1 s | 0 | 210 ms |
| Desktop | 98 | 100 | 92 | 100 | 1.2 s | 0 | 30 ms |

The mobile performance target of 90+ and LCP under 2.5 seconds were not met in the simulated run. A second mobile run using DevTools throttling scored 79 with a 3.0 second LCP. The desktop performance target was met. Lab Lighthouse does not provide a field INP measurement; monitor INP with real-user data after deployment.

## Image delivery verification

- The inventory contains 125 source images (1.41 GB); 42 source images are referenced by the application (515.93 MB).
- The static export contains 255 optimized WebP/AVIF renditions totaling 26.87 MiB. This is a stored responsive bundle, not the amount a visitor downloads.
- The largest rendition per referenced source totals 10.87 MiB, a 97.89% reduction against those original files. The full responsive bundle is 94.79% smaller than the referenced originals.
- The mobile hero AVIF is 192,790 bytes (768 x 1024); the 1440 px desktop hero AVIF is 300,853 bytes.
- Browser verification at 390 px selected the mobile AVIF hero, kept it eager and high priority, and found no horizontal overflow. The gallery rendered 41 lazy-loaded thumbnails with AVIF/WebP sources.
- Every image URL in the application manifest resolved in the exported output.

See [the full image inventory](./image-inventory.csv) and [the optimization summary](./image-optimization-summary.md).

## Caveats

- The local static server returns 404 responses for Next.js RSC prefetch text URLs that are not emitted as separate files by this static export. The desktop Best Practices score reflects these local prefetch errors; verify routing and console output on the actual static host.
- Cache-lifetime findings reflect the local test server's one-hour cache headers. Configure the production host to give fingerprinted assets (optimized images and `/_next/static/` files) long-lived immutable caching, while keeping HTML revalidation appropriate to the deployment.
- Lighthouse reports no content layout shift in either profile. Image aspect-ratio warnings are caused by intentional `object-fit: cover` crops.

Raw results: [mobile JSON](./lighthouse-mobile.json) and [desktop JSON](./lighthouse-desktop.json).
