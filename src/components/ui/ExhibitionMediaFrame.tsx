import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ExhibitionMediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function ExhibitionMediaFrame({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  fallbackTitle,
}: ExhibitionMediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-white/10 bg-[#12191e] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#162028] via-[#12191e] to-[#1f1c18] p-4 text-center">
          <ImageIcon className="h-6 w-6 text-[#c9aa6c]/80" />
          {fallbackTitle && (
            <span className="mt-2 font-display text-sm text-[#e7dfd0]">
              {fallbackTitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
