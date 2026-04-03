"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { createProductPlaceholder } from "@/lib/utils";

type ProductImageProps = {
  src?: string | null;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function ProductImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  priority = false,
}: ProductImageProps) {
  const fallbackSrc = useMemo(() => createProductPlaceholder(alt), [alt]);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const currentSrc = src && failedSrc !== src ? src : fallbackSrc;

  return (
    <Image
      src={currentSrc}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setFailedSrc(src ?? fallbackSrc)}
    />
  );
}
