import { useState } from 'react';
import { Globe } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export function SafeImage({
  src,
  alt,
  titleFallback,
  className = 'w-full h-full object-cover',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#F4F4F5] via-[#E4E4E7] to-[#D4D4D8] flex flex-col items-center justify-center gap-2 p-6 text-center"
      >
        <Globe className="w-7 h-7 text-[#52525B]" aria-hidden="true" />
        <span className="font-display text-lg font-semibold text-[#111111] tracking-tight">
          {titleFallback}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
