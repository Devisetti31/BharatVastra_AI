import React, { useState, useEffect } from 'react';

/**
 * Determines available responsive widths for local /images/ paths.
 */
function getLocalImageWidths(src) {
  if (!src || typeof src !== 'string') return [];
  if (src.includes('/images/hero/')) return [480, 800, 1200];
  if (src.includes('/images/about/')) return [480, 800, 1100];
  if (src.includes('/images/offers/')) return [400, 800];
  if (
    src.includes('/images/mens/') ||
    src.includes('/images/womens/') ||
    src.includes('/images/kids/')
  ) {
    return [160, 400, 800];
  }
  if (src.includes('/images/reviews/')) return [128];
  return [];
}

/**
 * Builds an optimized URL for either local /images/ assets or external Pexels CDN assets.
 */
function buildVariantUrl(src, width, maxWidth, format) {
  if (!src) return '';

  // External Pexels URL (Imgix-backed CDN)
  if (src.startsWith('https://images.pexels.com/')) {
    const cleanBase = src.split('?')[0];
    const params = new URLSearchParams({
      auto: 'compress',
      cs: 'tinysrgb',
      w: String(width),
    });
    if (format === 'webp') {
      params.set('fm', 'webp');
    }
    return `${cleanBase}?${params.toString()}`;
  }

  // Local /images/ asset with generated .avif / .webp / .jpg variants
  if (src.startsWith('/images/') && /\.(jpe?g|png)$/i.test(src)) {
    const baseWithoutExt = src.replace(/\.(jpe?g|png)$/i, '');
    const ext = format === 'avif' ? 'avif' : format === 'webp' ? 'webp' : 'jpg';
    const suffix = width && maxWidth && width < maxWidth ? `-${width}w` : '';
    return `${baseWithoutExt}${suffix}.${ext}`;
  }

  return src;
}

function buildSrcSet(src, widths, format) {
  if (!widths || widths.length === 0) return undefined;
  const maxWidth = widths[widths.length - 1];
  if (widths.length === 1) {
    return buildVariantUrl(src, widths[0], maxWidth, format);
  }
  return widths
    .map((w) => `${buildVariantUrl(src, w, maxWidth, format)} ${w}w`)
    .join(', ');
}

/**
 * Reusable responsive <picture> image component supporting:
 * - AVIF and WebP modern formats with automatic JPEG fallback
 * - Responsive srcSet & sizes for local and Pexels images
 * - Explicit width & height to prevent Cumulative Layout Shift (CLS)
 * - Lazy/eager loading & fetchPriority controls
 * - Graceful error fallback UI
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  sizes,
  widths,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  className = '',
  pictureClassName = 'contents',
  fallback,
  referrerPolicy = 'no-referrer',
  onError,
  ...rest
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError && fallback) {
    return fallback;
  }

  const isPexels = typeof src === 'string' && src.startsWith('https://images.pexels.com/');
  const isLocalOptimized =
    typeof src === 'string' &&
    src.startsWith('/images/') &&
    /\.(jpe?g|png)$/i.test(src);

  const resolvedWidths =
    widths || (isPexels ? [160, 400, 800] : isLocalOptimized ? getLocalImageWidths(src) : []);

  const maxWidth = resolvedWidths.length > 0 ? resolvedWidths[resolvedWidths.length - 1] : undefined;

  const avifSrcSet = isLocalOptimized ? buildSrcSet(src, resolvedWidths, 'avif') : undefined;
  const webpSrcSet =
    isLocalOptimized || isPexels ? buildSrcSet(src, resolvedWidths, 'webp') : undefined;
  const jpgSrcSet =
    resolvedWidths.length > 1 ? buildSrcSet(src, resolvedWidths, 'jpg') : undefined;

  const fallbackSrc =
    isPexels && maxWidth
      ? buildVariantUrl(src, Math.min(600, maxWidth), maxWidth, 'jpg')
      : src;

  const handleImgError = (e) => {
    setHasError(true);
    if (onError) onError(e);
  };

  return (
    <picture className={pictureClassName}>
      {avifSrcSet && (
        <source
          type="image/avif"
          srcSet={avifSrcSet}
          sizes={resolvedWidths.length > 1 ? sizes : undefined}
        />
      )}
      {webpSrcSet && (
        <source
          type="image/webp"
          srcSet={webpSrcSet}
          sizes={resolvedWidths.length > 1 ? sizes : undefined}
        />
      )}
      <img
        src={fallbackSrc}
        srcSet={jpgSrcSet}
        sizes={jpgSrcSet ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy={referrerPolicy}
        onError={handleImgError}
        className={className}
        {...rest}
      />
    </picture>
  );
}
