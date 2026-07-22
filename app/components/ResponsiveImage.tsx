import type { ImgHTMLAttributes } from "react";

type ResponsiveImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  widths: readonly number[];
};

/**
 * Uses pre-generated WebP files for static exports, where Next's on-demand
 * image optimizer is unavailable. Keep `src` as the original PNG fallback.
 */
export function ResponsiveImage({ src, widths, sizes, ...props }: ResponsiveImageProps) {
  const srcSet = widths
    .map((width) => `${src.replace(/\.png$/, `-${width}.webp`)} ${width}w`)
    .join(", ");

  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img src={src} sizes={sizes} {...props} />
    </picture>
  );
}
