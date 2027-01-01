import { createReadStream } from "node:fs";
import {
  access,
  mkdir,
  readFile,
  readdir,
  rename,
  stat,
  unlink,
  writeFile,
} from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp, { type ResizeOptions } from "sharp";

interface ManifestImage {
  id?: string;
  originalPath: string;
  src: string;
  variants?: Record<string, string>;
  avifVariants?: Record<string, string>;
  thumbnailSrc?: string;
  thumbnailAvifSrc?: string;
  mobileSrc?: string;
  mobileAvifSrc?: string;
  alt?: string;
  usage?: string[];
  category?: string;
}

interface ImageManifest {
  logo: ManifestImage;
  photos: ManifestImage[];
}

interface EncodedRendition {
  webp: string;
  avif?: string;
}

interface OptimizerCacheEntry {
  sourceSize: number;
  sourceModified: number;
  settings: string;
  variants: Record<string, EncodedRendition>;
  thumbnail?: EncodedRendition;
  mobile?: EncodedRendition;
}

interface InventoryImage {
  path: string;
  location: string;
  name: string;
  size: number;
  width: number;
  height: number;
  format: string;
  duplicateOf?: string;
  references: string[];
  optimizedSize?: number;
  responsiveBytes?: number;
  optimizedFormat?: string;
}

const root = process.cwd();
const sourceRoot = path.join(root, "assets");
const publicRoot = path.join(root, "public");
const outputRoot = path.join(publicRoot, "assets", "optimized");
const reportRoot = path.join(root, "reports");
const cachePath = path.join(
  root,
  "node_modules",
  ".cache",
  "sariska-image-optimization.json",
);
const manifestPath = path.join(root, "src", "data", "assets.json");
const inventoryPath = path.join(reportRoot, "image-inventory.csv");
const summaryPath = path.join(reportRoot, "image-optimization-summary.md");

const RESPONSIVE_WIDTHS = [480, 768, 1024, 1440, 1920];
const WEBP_QUALITY = 82;
const AVIF_QUALITY = 52;
const AVIF_MIN_SAVING = 0.12;
const GENERATE_AVIF = process.argv.includes("--avif");
const GENERATOR_VERSION = 1;
const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".svg",
]);
const SETTINGS = JSON.stringify({
  version: GENERATOR_VERSION,
  widths: RESPONSIVE_WIDTHS,
  webpQuality: WEBP_QUALITY,
  avifQuality: AVIF_QUALITY,
  generateAvif: GENERATE_AVIF,
  avifMinimumSaving: AVIF_MIN_SAVING,
  thumbnail: [600, 450],
  mobileHero: [768, 1024],
});

function toPublicUrl(filePath: string): string {
  return `/${path.relative(publicRoot, filePath).split(path.sep).join("/")}`;
}

function outputPathFor(url: string): string {
  return path.join(publicRoot, url.replace(/^[/\\]/, ""));
}

function safeId(image: ManifestImage, index: number): string {
  const id = image.id ?? (index === -1 ? "logo" : `photo-${index + 1}`);
  return id.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
}

async function exists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function walkImages(directory: string): Promise<string[]> {
  const found: string[] = [];

  async function visit(current: string): Promise<void> {
    for (const entry of await readdir(current, { withFileTypes: true })) {
      const filePath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await visit(filePath);
      } else if (entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
        found.push(filePath);
      }
    }
  }

  await visit(directory);
  return found.sort((first, second) => first.localeCompare(second));
}

async function hashFile(filePath: string): Promise<string> {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(filePath)) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}

async function findDuplicates(files: string[]): Promise<Map<string, string>> {
  const bySize = new Map<number, string[]>();
  const duplicates = new Map<string, string>();

  for (const filePath of files) {
    const fileSize = (await stat(filePath)).size;
    const candidates = bySize.get(fileSize) ?? [];
    candidates.push(filePath);
    bySize.set(fileSize, candidates);
  }

  for (const candidates of bySize.values()) {
    if (candidates.length < 2) continue;

    const byHash = new Map<string, string[]>();
    for (const filePath of candidates) {
      const hash = await hashFile(filePath);
      const matches = byHash.get(hash) ?? [];
      matches.push(filePath);
      byHash.set(hash, matches);
    }

    for (const matches of byHash.values()) {
      if (matches.length < 2) continue;
      const original = matches[0];
      for (const duplicate of matches.slice(1)) {
        duplicates.set(duplicate, original);
      }
    }
  }

  return duplicates;
}

function orientedDimensions(
  width: number,
  height: number,
  orientation?: number,
): { width: number; height: number } {
  if (orientation && orientation >= 5 && orientation <= 8) {
    return { width: height, height: width };
  }
  return { width, height };
}

async function writeFormats(
  sourcePath: string,
  webpPath: string,
  resize: ResizeOptions,
  quality: number,
  allowAvif = true,
): Promise<EncodedRendition> {
  await mkdir(path.dirname(webpPath), { recursive: true });

  const avifPath = webpPath.replace(/\.webp$/i, ".avif");

  await sharp(sourcePath)
    .rotate()
    .resize({ ...resize, withoutEnlargement: true })
    .webp({ quality, effort: 5, smartSubsample: true })
    .toFile(webpPath);

  if (!allowAvif || !GENERATE_AVIF) {
    if (await exists(avifPath)) await unlink(avifPath);
    return { webp: webpPath };
  }

  const candidatePath = `${avifPath}.candidate`;
  try {
    await sharp(sourcePath)
      .rotate()
      .resize({ ...resize, withoutEnlargement: true })
      .avif({ quality: AVIF_QUALITY, effort: 2 })
      .toFile(candidatePath);

    const [webpSize, avifSize] = await Promise.all([
      stat(webpPath).then((file) => file.size),
      stat(candidatePath).then((file) => file.size),
    ]);

    if (avifSize <= webpSize * (1 - AVIF_MIN_SAVING)) {
      if (await exists(avifPath)) await unlink(avifPath);
      await rename(candidatePath, avifPath);
      return { webp: webpPath, avif: avifPath };
    }

    await unlink(candidatePath);
    if (await exists(avifPath)) await unlink(avifPath);
    return { webp: webpPath };
  } catch (error) {
    if (await exists(candidatePath)) await unlink(candidatePath);
    if (await exists(avifPath)) await unlink(avifPath);
    console.warn(
      `AVIF generation skipped for ${path.relative(root, sourcePath)}:`,
      error,
    );
    return { webp: webpPath };
  }
}

async function cachedEntryIsValid(
  entry: OptimizerCacheEntry | undefined,
  sourceSize: number,
  sourceModified: number,
): Promise<boolean> {
  if (
    !entry ||
    entry.sourceSize !== sourceSize ||
    entry.sourceModified !== sourceModified ||
    entry.settings !== SETTINGS
  ) {
    return false;
  }

  const paths = [
    ...Object.values(entry.variants).flatMap((rendition) =>
      rendition.avif ? [rendition.webp, rendition.avif] : [rendition.webp],
    ),
    ...(entry.thumbnail
      ? [
          entry.thumbnail.webp,
          ...(entry.thumbnail.avif ? [entry.thumbnail.avif] : []),
        ]
      : []),
    ...(entry.mobile
      ? [entry.mobile.webp, ...(entry.mobile.avif ? [entry.mobile.avif] : [])]
      : []),
  ];

  return (await Promise.all(paths.map((filePath) => exists(filePath)))).every(
    Boolean,
  );
}

function csvCell(value: string | number | undefined): string {
  const text = value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function formatBytes(bytes: number): string {
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(unitIndex === 0 ? 0 : 2)} ${units[unitIndex]}`;
}

function parseFormattedBytes(value: string | undefined): number | undefined {
  const match = value?.match(/([\d.]+)\s*(B|KB|MB|GB)/i);
  if (!match) return undefined;
  const multiplier: Record<string, number> = {
    B: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
  };
  return Number(match[1]) * multiplier[match[2].toUpperCase()];
}

async function main(): Promise<void> {
  const manifest = JSON.parse(
    await readFile(manifestPath, "utf8"),
  ) as ImageManifest;
  const sourceFiles = await walkImages(sourceRoot);
  const duplicates = await findDuplicates(sourceFiles);
  const legacyAssetDirectory = path.join(publicRoot, "assets");
  const oldDeliveryFiles = (await readdir(legacyAssetDirectory, {
    withFileTypes: true,
  }))
    .filter(
      (entry) =>
        entry.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()) &&
        path.extname(entry.name).toLowerCase() !== ".svg",
    )
    .map((entry) => path.join(legacyAssetDirectory, entry.name));
  const oldDeliveryBytes = (
    await Promise.all(oldDeliveryFiles.map((filePath) => stat(filePath)))
  ).reduce((total, file) => total + file.size, 0);
  const oldDeliverySizeByPath = new Map<string, number>();
  for (const filePath of oldDeliveryFiles) {
    oldDeliverySizeByPath.set(
      path.resolve(filePath),
      (await stat(filePath)).size,
    );
  }
  const legacyGalleryBytes = manifest.photos.reduce((total, image) => {
    const legacyPath = path.join(
      legacyAssetDirectory,
      `${path.parse(image.originalPath).name}.webp`,
    );
    return total + (oldDeliverySizeByPath.get(path.resolve(legacyPath)) ?? 0);
  }, 0);
  const previousSummary = (await exists(summaryPath))
    ? await readFile(summaryPath, "utf8")
    : "";
  const previousPublicSize = parseFormattedBytes(
    previousSummary.match(
      /Existing public image bytes before optimization:\s+\*\*([^*]+)\*\*/,
    )?.[1],
  );
  const previousGallerySize = parseFormattedBytes(
    previousSummary.match(
      /Existing full-size gallery assets to new thumbnail-only grid assets:\s+\*\*([^→]+)→/,
    )?.[1],
  );
  const publicBeforeBytes = oldDeliveryBytes || previousPublicSize || 0;
  const galleryBeforeBytes = legacyGalleryBytes || previousGallerySize || 0;

  await mkdir(outputRoot, { recursive: true });
  await mkdir(reportRoot, { recursive: true });
  await mkdir(path.dirname(cachePath), { recursive: true });

  let cache: Record<string, OptimizerCacheEntry> = {};
  if (await exists(cachePath)) {
    cache = JSON.parse(await readFile(cachePath, "utf8")) as Record<
      string,
      OptimizerCacheEntry
    >;
  }

  const errors: string[] = [];
  const outputBySource = new Map<
    string,
    { optimizedSize: number; responsiveBytes: number }
  >();
  for (const [imageIndex, image] of [
    manifest.logo,
    ...manifest.photos,
  ].entries()) {
    const sourcePath = path.resolve(root, image.originalPath);
    const sourceInfo = await stat(sourcePath);
    const metadata = await sharp(sourcePath).metadata();
    const imageId = safeId(image, imageIndex === 0 ? -1 : imageIndex - 1);
    const maxWidth = imageId === "logo" ? 700 : imageId === "hero" ? 1920 : 1440;
    const dimensions = orientedDimensions(
      metadata.width ?? 0,
      metadata.height ?? 0,
      metadata.orientation,
    );
    const largestWidth = Math.min(maxWidth, dimensions.width);
    const widths = RESPONSIVE_WIDTHS.filter(
      (width) => width <= largestWidth,
    );
    if (!widths.includes(largestWidth) && largestWidth > 0) {
      widths.push(largestWidth);
    }
    if (widths.length === 0) {
      errors.push(`No usable dimensions found for ${image.originalPath}`);
      continue;
    }
    widths.sort((first, second) => first - second);

    const cacheKey = path.relative(root, sourcePath).split(path.sep).join("/");
    let entry = cache[cacheKey];
    if (
      !entry ||
      !(await cachedEntryIsValid(entry, sourceInfo.size, sourceInfo.mtimeMs))
    ) {
      try {
        const variants: Record<string, EncodedRendition> = {};
        for (const width of widths) {
          const webpPath = path.join(outputRoot, `${imageId}-${width}.webp`);
          variants[String(width)] = await writeFormats(
            sourcePath,
            webpPath,
            { width, fit: "inside" },
            imageId === "logo" ? 88 : WEBP_QUALITY,
            imageId === "hero",
          );
        }

        const thumbnail =
          imageId === "logo"
            ? undefined
            : await writeFormats(
                sourcePath,
                path.join(outputRoot, `${imageId}-thumb.webp`),
                {
                  width: 600,
                  height: 450,
                  fit: "cover",
                  position: "centre",
                },
                80,
              );
        const mobile =
          imageId === "hero"
            ? await writeFormats(
                sourcePath,
                path.join(outputRoot, `${imageId}-mobile.webp`),
                {
                  width: 768,
                  height: 1024,
                  fit: "cover",
                  position: "centre",
                },
                WEBP_QUALITY,
              )
            : undefined;

        entry = {
          sourceSize: sourceInfo.size,
          sourceModified: sourceInfo.mtimeMs,
          settings: SETTINGS,
          variants,
          ...(thumbnail ? { thumbnail } : {}),
          ...(mobile ? { mobile } : {}),
        };
        cache[cacheKey] = entry;
        console.log(
          `Optimized ${image.originalPath} (${widths.join(", ")}px variants)`,
        );
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);
        errors.push(`${image.originalPath}: ${message}`);
        console.error(`Failed to optimize ${image.originalPath}: ${message}`);
        continue;
      }
    } else {
      console.log(`Using cached optimized variants for ${image.originalPath}`);
    }

    const variants: Record<string, string> = {};
    const avifVariants: Record<string, string> = {};
    for (const [width, rendition] of Object.entries(entry.variants)) {
      variants[width] = toPublicUrl(rendition.webp);
      if (rendition.avif) avifVariants[width] = toPublicUrl(rendition.avif);
    }

    image.src = variants[String(largestWidth)];
    image.variants = variants;
    image.avifVariants = avifVariants;

    if (entry.thumbnail) {
      image.thumbnailSrc = toPublicUrl(entry.thumbnail.webp);
      if (entry.thumbnail.avif) {
        image.thumbnailAvifSrc = toPublicUrl(entry.thumbnail.avif);
      } else {
        delete image.thumbnailAvifSrc;
      }
    }

    if (entry.mobile) {
      image.mobileSrc = toPublicUrl(entry.mobile.webp);
      if (entry.mobile.avif) {
        image.mobileAvifSrc = toPublicUrl(entry.mobile.avif);
      } else {
        delete image.mobileAvifSrc;
      }
    }

    const outputFiles = [
      ...Object.values(entry.variants).flatMap((rendition) =>
        rendition.avif
          ? [rendition.webp, rendition.avif]
          : [rendition.webp],
      ),
      ...(entry.thumbnail
        ? [
            entry.thumbnail.webp,
            ...(entry.thumbnail.avif ? [entry.thumbnail.avif] : []),
          ]
        : []),
      ...(entry.mobile
        ? [
            entry.mobile.webp,
            ...(entry.mobile.avif ? [entry.mobile.avif] : []),
          ]
        : []),
    ];
    const outputStats = await Promise.all(
      outputFiles.map((filePath) => stat(filePath)),
    );
    const variantStats = await stat(outputPathFor(image.src));
    outputBySource.set(path.resolve(sourcePath), {
      optimizedSize: variantStats.size,
      responsiveBytes: outputStats.reduce((total, file) => total + file.size, 0),
    });
    await writeFile(cachePath, `${JSON.stringify(cache, null, 2)}\n`);
  }

  if (errors.length > 0) {
    throw new Error(
      `${errors.length} image(s) failed to optimize. Resolve these before building.`,
    );
  }

  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await writeFile(cachePath, `${JSON.stringify(cache, null, 2)}\n`);

  const imageMetadata = new Map<string, InventoryImage>();
  for (const filePath of sourceFiles) {
    const [fileInfo, metadata] = await Promise.all([
      stat(filePath),
      sharp(filePath).metadata(),
    ]);
    const sourcePath = path.resolve(filePath);
    const output = outputBySource.get(sourcePath);
    const image: InventoryImage = {
      path: path.relative(root, filePath).split(path.sep).join("/"),
      location: "Source",
      name: path.basename(filePath),
      size: fileInfo.size,
      width: metadata.width ?? 0,
      height: metadata.height ?? 0,
      format: path.extname(filePath).slice(1).toUpperCase(),
      references: [],
      ...(output
        ? {
            optimizedSize: output.optimizedSize,
            responsiveBytes: output.responsiveBytes,
            optimizedFormat: GENERATE_AVIF
              ? "WEBP + AVIF when >=12% smaller"
              : "WEBP",
          }
        : {}),
    };
    const reference = [
      manifest.logo,
      ...manifest.photos,
    ].find((candidate) => path.resolve(root, candidate.originalPath) === sourcePath);
    if (reference) {
      image.references =
        reference.id === "hero"
          ? ["hero", "gallery"]
          : reference.id
            ? [reference.id, ...(reference.usage ?? [])]
            : ["logo"];
    }
    imageMetadata.set(sourcePath, image);
  }

  for (const [duplicatePath, originalPath] of duplicates) {
    const duplicate = imageMetadata.get(path.resolve(duplicatePath));
    if (duplicate) {
      duplicate.duplicateOf = path
        .relative(root, originalPath)
        .split(path.sep)
        .join("/");
    }
  }

  const publicInventory: InventoryImage[] = [];
  const publicImageFiles = await walkImages(publicRoot);
  const referencedUrls = new Map<string, string[]>();
  for (const image of [manifest.logo, ...manifest.photos]) {
    const uses = image.id === "hero"
      ? ["Hero", "Gallery"]
      : image.id
        ? [image.id, ...(image.usage ?? [])]
        : ["Logo"];
    const urls = [
      image.src,
      ...Object.values(image.variants ?? {}),
      ...Object.values(image.avifVariants ?? {}),
      image.thumbnailSrc,
      image.thumbnailAvifSrc,
      image.mobileSrc,
      image.mobileAvifSrc,
    ].filter((url): url is string => Boolean(url));
    for (const url of urls) referencedUrls.set(url, uses);
  }

  for (const filePath of publicImageFiles) {
    const [fileInfo, metadata] = await Promise.all([
      stat(filePath),
      sharp(filePath).metadata(),
    ]);
    const references = referencedUrls.get(toPublicUrl(filePath)) ?? [];
    publicInventory.push({
      path: path.relative(root, filePath).split(path.sep).join("/"),
      location: "Public delivery",
      name: path.basename(filePath),
      size: fileInfo.size,
      width: metadata.width ?? 0,
      height: metadata.height ?? 0,
      format: path.extname(filePath).slice(1).toUpperCase(),
      references,
      ...(references.length
        ? {
            optimizedSize: fileInfo.size,
            responsiveBytes: fileInfo.size,
            optimizedFormat: metadata.format?.toUpperCase(),
          }
        : {}),
    });
  }

  const inventory = [...imageMetadata.values(), ...publicInventory].sort(
    (first, second) => first.path.localeCompare(second.path),
  );
  const csvRows = [
    [
      "Asset Location",
      "Filename",
      "Original Format",
      "Original Size (bytes)",
      "Dimensions",
      "Optimized Format",
      "Optimized Size (bytes)",
      "Responsive Output Total (bytes)",
      "Reduction (%)",
      "Referenced By",
      "Duplicate Of",
    ],
    ...inventory.map((image) => {
      const reduction =
        image.optimizedSize === undefined
          ? ""
          : (
              ((image.size - image.optimizedSize) / image.size) *
              100
            ).toFixed(2);
      return [
        image.location,
        image.path,
        image.format,
        image.size,
        `${image.width} × ${image.height}`,
        image.optimizedFormat,
        image.optimizedSize,
        image.responsiveBytes,
        reduction,
        image.references.join("; "),
        image.duplicateOf,
      ];
    }),
  ];
  await writeFile(
    inventoryPath,
    `${csvRows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`,
  );

  const sourceInventory = [...imageMetadata.values()];
  const originalTotal = sourceInventory.reduce(
    (total, image) => total + image.size,
    0,
  );
  const referencedSources = sourceInventory.filter(
    (image) => image.references.length > 0,
  );
  const referencedOriginalTotal = referencedSources.reduce(
    (total, image) => total + image.size,
    0,
  );
  const optimizedLargestTotal = referencedSources.reduce(
    (total, image) => total + (image.optimizedSize ?? 0),
    0,
  );
  const responsiveTotal = referencedSources.reduce(
    (total, image) => total + (image.responsiveBytes ?? 0),
    0,
  );
  const galleryOriginalTotal = galleryBeforeBytes;
  const galleryThumbStats = await Promise.all(
    manifest.photos
      .flatMap((image) =>
        image.thumbnailSrc
          ? [
              outputPathFor(image.thumbnailSrc),
              ...(image.thumbnailAvifSrc
                ? [outputPathFor(image.thumbnailAvifSrc)]
                : []),
            ]
          : [],
      )
      .map((filePath) => stat(filePath)),
  );
  const galleryThumbTotal = galleryThumbStats.reduce(
    (total, file) => total + file.size,
    0,
  );
  const duplicateCount = duplicates.size;
  const duplicateGroups = new Set(
    [...duplicates.values()].map((filePath) => path.resolve(filePath)),
  ).size;
  const reductions = {
    originalToLargest:
      referencedOriginalTotal === 0
        ? 0
        : ((referencedOriginalTotal - optimizedLargestTotal) /
            referencedOriginalTotal) *
          100,
    legacyGalleryToThumbnails:
      galleryOriginalTotal === 0
        ? 0
        : ((galleryOriginalTotal - galleryThumbTotal) / galleryOriginalTotal) *
          100,
    originalToResponsive:
      referencedOriginalTotal === 0
        ? 0
        : ((referencedOriginalTotal - responsiveTotal) /
            referencedOriginalTotal) *
          100,
  };
  const largestFiles = sourceInventory
    .filter((image) => image.size >= 10 * 1024 * 1024)
    .sort((first, second) => second.size - first.size)
    .slice(0, 15);
  const sourceFormatCounts = new Map<string, number>();
  for (const image of sourceInventory) {
    sourceFormatCounts.set(
      image.format,
      (sourceFormatCounts.get(image.format) ?? 0) + 1,
    );
  }
  const sourceFormatSummary = [...sourceFormatCounts]
    .map(([format, count]) => `${format}: ${count}`)
    .join(", ");
  const summary = [
    "# Image optimization report",
    "",
    `- Source images inventoried: **${sourceFiles.length}** (${formatBytes(originalTotal)} total).`,
    `- Source formats: ${sourceFormatSummary}.`,
    `- Public image files inventoried after optimization: **${publicInventory.length}**.`,
    `- App-referenced original files: **${referencedSources.length}** (${formatBytes(referencedOriginalTotal)}).`,
    `- Existing public image bytes before optimization: **${formatBytes(publicBeforeBytes)}**.`,
    `- Optimized largest renditions (one per app image): **${formatBytes(optimizedLargestTotal)}** (${reductions.originalToLargest.toFixed(2)}% smaller than referenced originals).`,
    `- All responsive variants, thumbnails, and hero mobile image: **${formatBytes(responsiveTotal)}** (${reductions.originalToResponsive.toFixed(2)}% smaller than referenced originals as a stored bundle).`,
    `- Existing full-size gallery assets to new thumbnail-only grid assets: **${formatBytes(galleryOriginalTotal)} → ${formatBytes(galleryThumbTotal)}** (${reductions.legacyGalleryToThumbnails.toFixed(2)}% less for the gallery grid).`,
    `- Exact duplicate copies detected: **${duplicateCount}** across **${duplicateGroups}** duplicate groups. Original files are retained.`,
    GENERATE_AVIF
      ? "- AVIF renditions are retained only when at least 12% smaller than their WebP counterpart; WebP remains the fallback."
      : "- WebP is the default output. Rerun with --avif to optionally generate AVIF only when at least 12% smaller.",
    "- Unreferenced source images are inventoried but not copied into the public export.",
    "",
    "## Largest original source files (10 MB+)",
    "",
    "| Filename | Original format | Original size | Dimensions | Optimized rendition | Reduction |",
    "| --- | --- | ---: | ---: | ---: | ---: |",
    ...largestFiles.map((image) => {
      const reduction =
        image.optimizedSize === undefined
          ? "Not referenced"
          : `${(((image.size - image.optimizedSize) / image.size) * 100).toFixed(2)}%`;
      return `| ${image.path} | ${image.format} | ${formatBytes(image.size)} | ${image.width} × ${image.height} | ${image.optimizedSize === undefined ? "—" : formatBytes(image.optimizedSize)} | ${reduction} |`;
    }),
    "",
    "The complete per-file inventory is in [image-inventory.csv](./image-inventory.csv).",
    "",
  ].join("\n");
  await writeFile(summaryPath, summary);

  console.log(`Image inventory: ${path.relative(root, inventoryPath)}`);
  console.log(`Optimization summary: ${path.relative(root, summaryPath)}`);
  console.log(
    `Original source total: ${formatBytes(originalTotal)}; referenced original total: ${formatBytes(referencedOriginalTotal)}.`,
  );
  console.log(
    `Public image output (before): ${formatBytes(publicBeforeBytes)}; responsive image output (after): ${formatBytes(responsiveTotal)}.`,
  );
  if (!GENERATE_AVIF) {
    console.log("WebP-only mode; rerun with --avif to create optional AVIF renditions.");
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
