import { Wrench } from 'lucide-react';
import { resolveAssetUrl } from '../utils/asset';

interface PhotoFrameProps {
  image: string | null;
  alt: string;
  label: string;
  hint?: string;
  recommendedFile?: string;
  aspectClass?: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export function PhotoFrame({
  image,
  alt,
  label,
  aspectClass = 'aspect-[4/3]',
  theme = 'light',
  className = '',
}: PhotoFrameProps) {
  const resolvedImage = resolveAssetUrl(image);

  if (resolvedImage) {
    return (
      <div
        className={`relative overflow-hidden border ${
          theme === 'dark' ? 'border-[#2E3438] bg-[#1D2123]' : 'border-[#CFDADD] bg-[#E4ECEE]'
        } ${aspectClass} ${className}`}
      >
        <img
          src={resolvedImage}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const isDark = theme === 'dark';
  // Clean customer-facing title (strip internal prefixes like "SERVICE PHOTO — ")
  const displayTitle = label.includes('—') ? label.split('—').slice(1).join('—').trim() : label;

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col items-center justify-center overflow-hidden border p-6 text-center ${
        isDark
          ? 'photo-slot-grid-dark border-[#2E3438] text-[#E6EEF0]'
          : 'photo-slot-grid-light border-[#C6D5D9] text-[#111517]'
      } ${aspectClass} ${className}`}
    >
      {/* Subtle architectural corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-[#00C8C8]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t-2 border-r-2 border-[#00C8C8]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-[#00C8C8]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r-2 border-b-2 border-[#00C8C8]"
      />

      <div
        className={`mb-3 flex h-10 w-10 items-center justify-center border ${
          isDark
            ? 'border-[#333D42] bg-[#16191B] text-[#00C8C8]'
            : 'border-[#B9CCD1] bg-white text-[#007A7A]'
        }`}
      >
        <Wrench className="h-4 w-4" strokeWidth={1.85} />
      </div>

      <p className="font-display-auto max-w-[22ch] text-xs leading-snug tracking-[0.04em]">
        {displayTitle}
      </p>

      <p
        className={`mt-2 text-xs font-medium ${
          isDark ? 'text-[#9BAAB0]' : 'text-[#48545A]'
        }`}
      >
        Shop photo coming soon
      </p>
    </div>
  );
}
