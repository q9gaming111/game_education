import { useEffect, useState } from 'react';
import type { VisualStyle } from '../types/game';
import { resolveAssetUrl } from '../utils/assetUrl';

interface AssetImageProps {
  cartoonSrc?: string;
  realSrc?: string;
  emoji?: string;
  alt: string;
  visualStyle: VisualStyle;
  silhouette?: boolean;
  className?: string;
}

export function AssetImage({
  cartoonSrc,
  realSrc,
  emoji = '⭐',
  alt,
  visualStyle,
  silhouette = false,
  className = 'w-24 h-24',
}: AssetImageProps) {
  const preferReal = visualStyle === 'real' && Boolean(realSrc) && !silhouette;
  const primarySrc = preferReal ? realSrc : cartoonSrc;

  const [src, setSrc] = useState<string | undefined>(primarySrc);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setSrc(primarySrc);
    setFailedAll(false);
  }, [primarySrc]);

  if (!src || failedAll) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`inline-flex items-center justify-center select-none text-6xl ${
          silhouette ? 'brightness-0 opacity-80' : ''
        } ${className}`}
      >
        {emoji}
      </span>
    );
  }

  const isRealActive = src === realSrc && !silhouette;

  return (
    <img
      src={resolveAssetUrl(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => {
        if (src === realSrc && cartoonSrc) {
          setSrc(cartoonSrc);
        } else {
          setFailedAll(true);
        }
      }}
      className={`${className} ${
        isRealActive
          ? 'object-cover rounded-2xl border-4 border-white shadow-sm'
          : 'object-contain'
      } ${silhouette ? 'brightness-0 opacity-85' : ''}`}
    />
  );
}
