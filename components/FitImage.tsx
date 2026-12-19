"use client";

import Image, { ImageProps } from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

/**
 * Image that is scaled (up or down) to fill the largest area available in
 * its container, regardless of its natural pixel size. The parent must be a
 * size container (see `.fit-image-box` in globals.css).
 */
export function FitImage({ style, onLoad, className, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  const measure = useCallback(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setRatio(el.naturalWidth / el.naturalHeight);
    }
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure, props.src]);

  return (
    <Image
      {...props}
      ref={ref}
      onLoad={(e) => {
        measure();
        onLoad?.(e);
      }}
      className={className}
      style={{
        ...style,
        height: "auto",
        width: ratio ? `min(100cqw, calc(100cqh * ${ratio}))` : undefined,
        maxWidth: "100%",
        maxHeight: "100%",
      }}
    />
  );
}
