"use client";

import { useState } from "react";
import Image from "next/image";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function SafeImage({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFECE6] text-[#8E887E] ${className}`}
        aria-label={alt}
      >
        <span className="font-serif tracking-widest text-xs uppercase px-4 text-center">
          {alt || "ATELIER NOIR"}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={900}
      height={1200}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
