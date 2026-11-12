import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'lazy' | 'eager';
}

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackClassName = 'bg-gradient-to-br from-cream-200 to-olive-100 text-olive-600',
  loading = 'lazy',
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center ${fallbackClassName} ${className}`}
      >
        <ImageIcon className="h-10 w-10 opacity-60" strokeWidth={1.25} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
