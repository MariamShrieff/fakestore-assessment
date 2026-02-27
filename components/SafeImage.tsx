'use client';

import { useMemo, useState } from 'react';

type Props = {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  style?: React.CSSProperties;
  // next/image compatibility (ignored or approximated)
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
};

export function SafeImage({
  src,
  alt,
  fallbackSrc = '/placeholder.svg',
  className,
  style,
  fill,
  width,
  height,
}: Props) {
  const [failed, setFailed] = useState(false);
  const finalSrc = useMemo(() => (failed ? fallbackSrc : src), [failed, fallbackSrc, src]);

  const baseStyle: React.CSSProperties = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%', ...style }
    : { ...style };

  return (
    // Using native <img> avoids Next.js remote image host restrictions (common in corporate/proxy networks)
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      style={baseStyle}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
