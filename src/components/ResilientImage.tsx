import { useState } from 'react';
import { Cross } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EDF3F0] via-[#E5EEEA] to-[#DCE8E2] text-[#0D6E52] p-8 text-center"
      >
        <div className="w-12 h-12 rounded-xl border border-[#0D6E52]/20 bg-white/70 flex items-center justify-center">
          <Cross className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-display text-base font-medium text-[#0F1F1C]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
