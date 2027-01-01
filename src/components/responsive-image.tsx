import Image, { type ImageProps } from "next/image";
import { publicAssetPath } from "@/lib/site-path";

export interface ResponsiveImageAsset {
  src: string;
  variants?: Record<string, string | undefined>;
  avifVariants?: Record<string, string | undefined>;
  thumbnailSrc?: string;
  thumbnailAvifSrc?: string;
  mobileSrc?: string;
  mobileAvifSrc?: string;
}

type ResponsiveImageProps = Omit<
  ImageProps,
  "src" | "sizes" | "unoptimized"
> & {
  photo: ResponsiveImageAsset;
  sizes: string;
  rendition?: "responsive" | "thumbnail";
};

function makeSrcSet(
  variants: Record<string, string | undefined> | undefined,
): string {
  return Object.entries(variants ?? {})
    .filter((entry): entry is [string, string] => typeof entry[1] === "string")
    .sort(([firstWidth], [secondWidth]) => Number(firstWidth) - Number(secondWidth))
    .map(([width, src]) => `${publicAssetPath(src)} ${width}w`)
    .join(", ");
}

export default function ResponsiveImage({
  photo,
  sizes,
  rendition = "responsive",
  alt,
  ...imageProps
}: ResponsiveImageProps) {
  const isThumbnail = rendition === "thumbnail";
  const webpSrcSet = isThumbnail
    ? photo.thumbnailSrc
      ? `${publicAssetPath(photo.thumbnailSrc)} 600w`
      : ""
    : makeSrcSet(photo.variants);
  const avifSrcSet = isThumbnail
    ? photo.thumbnailAvifSrc
      ? `${publicAssetPath(photo.thumbnailAvifSrc)} 600w`
      : ""
    : makeSrcSet(photo.avifVariants);
  const fallbackSrc = isThumbnail
    ? photo.thumbnailSrc ?? photo.src
    : photo.src;

  return (
    <picture className="responsive-picture">
      {photo.mobileAvifSrc && (
        <source
          type="image/avif"
          media="(max-width: 640px)"
          srcSet={publicAssetPath(photo.mobileAvifSrc)}
        />
      )}
      {photo.mobileSrc && (
        <source
          type="image/webp"
          media="(max-width: 640px)"
          srcSet={publicAssetPath(photo.mobileSrc)}
        />
      )}
      {avifSrcSet && (
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      )}
      {webpSrcSet && (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      )}
      <Image
        {...imageProps}
        src={publicAssetPath(fallbackSrc)}
        alt={alt}
        sizes={sizes}
        unoptimized
      />
    </picture>
  );
}
