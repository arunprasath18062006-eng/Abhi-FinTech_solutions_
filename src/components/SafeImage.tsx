import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: "eager" | "lazy";
  onClick?: () => void;
  tabIndex?: number;
  role?: string;
  onKeyDown?: (e: React.KeyboardEvent<HTMLImageElement>) => void;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  loading = "lazy",
  onClick,
  tabIndex,
  role,
  onKeyDown,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-tint via-surface-container-low to-gold-tint/50 text-primary p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-headline-md text-primary/70 mb-1" aria-hidden="true">
          image
        </span>
        <span className="font-label text-label-sm font-bold text-primary/80 line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
      onClick={onClick}
      tabIndex={tabIndex}
      role={role}
      onKeyDown={onKeyDown}
    />
  );
}
