import React from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

/**
 * Serves lightweight WebP alongside progressive JPEG fallback for local `/images/*` assets,
 * while ensuring `referrerPolicy="no-referrer"` and async decoding on all `<img>` tags.
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className,
  loading,
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  ...rest
}) => {
  const isLocalCatalogImage =
    typeof src === 'string' &&
    src.startsWith('/images/') &&
    /\.(jpg|jpeg|webp)$/i.test(src);

  if (isLocalCatalogImage) {
    const webpSrc = src.replace(/\.(jpg|jpeg|webp)$/i, '.webp');
    const jpgFallback = src.replace(/\.(jpg|jpeg|webp)$/i, '.jpg');

    return (
      <picture className="contents">
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={jpgFallback}
          alt={alt}
          className={className}
          loading={loading}
          decoding={decoding}
          referrerPolicy={referrerPolicy}
          {...rest}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      referrerPolicy={referrerPolicy}
      {...rest}
    />
  );
};
