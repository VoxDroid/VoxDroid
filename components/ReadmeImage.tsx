"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

/**
 * An image from a repository README. They come from many hosts with unknown sizes, so they cannot go
 * through next/image; when a host refuses one, its description is shown instead of a broken icon.
 */
export function ReadmeImage({
  alt,
  ...props
}: Pick<ComponentProps<"img">, "src" | "width" | "height"> & { alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // The error event may have fired before hydration.
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return alt ? <span>{alt}</span> : null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      {...props}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
