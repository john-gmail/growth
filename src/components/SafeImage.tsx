import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function SafeImage({ src, alt, title, className = '' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-slate-50 to-white text-slate-600 dark:from-[#0F131D] dark:via-[#0A0C12] dark:to-[#050507] dark:text-slate-400 ${className}`}
      >
        <Layers className="h-7 w-7 text-[#2563EB]/70 dark:text-[#38BDF8]/70" />
        <span className="px-4 text-center text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
          {title || alt}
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
