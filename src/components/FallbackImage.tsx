"use client";

import { useEffect, useRef, useState } from "react";

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Text shown inside the placeholder when the image file is missing */
  fallbackLabel: string;
  /** "portrait" renders a monogram, "preview" renders an abstract document motif */
  variant: "portrait" | "preview";
}

/**
 * Plain <img> with graceful degradation: if the local image file does not
 * exist (yet), an elegant styled placeholder is rendered instead, so the
 * page never shows a broken-image icon.
 */
export default function FallbackImage({
  src,
  alt,
  className,
  fallbackLabel,
  variant,
}: FallbackImageProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // If the image already failed before hydration, onError never fires —
  // detect that case on mount via the element's natural size.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  if (!failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={className}
        onError={() => setFailed(true)}
      />
    );
  }

  if (variant === "portrait") {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-navy to-ink ${className ?? ""}`}
      >
        <span className="font-serif text-6xl text-gold-soft">
          {fallbackLabel}
        </span>
        <span className="text-xs uppercase tracking-caps text-ivory/60">
          Portrait placeholder
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex flex-col items-center justify-center gap-2 bg-mist ${className ?? ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 48"
        className="h-10 w-14 text-gold-soft"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="2" y="2" width="60" height="44" rx="3" />
        <path d="M10 36 L22 26 L32 31 L44 18 L54 24" strokeLinecap="round" />
        <line x1="10" y1="10" x2="34" y2="10" strokeLinecap="round" />
      </svg>
      <span className="px-4 text-center text-xs uppercase tracking-caps text-slate">
        {fallbackLabel}
      </span>
    </div>
  );
}
