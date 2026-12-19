"use client";

import React, { ViewTransition } from "react";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { useRouter } from "next/navigation";

// Must match the <Image> props used on the detail page so the browser cache
// already holds the exact file when the view transition needs it.
const DETAIL_IMAGE_PROPS = {
  alt: "",
  width: 1200,
  height: 900,
  sizes: "(max-width: 768px) 100vw, 736px",
} as const;

const preloadedDetailImages = new Map<string, Promise<void>>();

function preloadDetailImage(src: string): Promise<void> {
  const cached = preloadedDetailImages.get(src);
  if (cached) return cached;
  const promise = new Promise<void>((resolve) => {
    try {
      const { props } = getImageProps({ ...DETAIL_IMAGE_PROPS, src });
      const img = new window.Image();
      img.sizes = props.sizes ?? "";
      if (props.srcSet) img.srcset = props.srcSet;
      img.src = props.src;
      img.decode().then(
        () => resolve(),
        () => resolve(),
      );
    } catch {
      resolve();
    }
  });
  preloadedDetailImages.set(src, promise);
  return promise;
}

interface WorkCardProps {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  technologies: string[];
  priority?: boolean;
}

export const WorkCard: React.FC<WorkCardProps> = ({
  id,
  title,
  category,
  imageUrl,
  technologies,
  priority = false,
}) => {
  const router = useRouter();

  // Make sure the detail image is ready before navigating, otherwise React
  // skips the shared-element transition when the new image is not loaded in time.
  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    await Promise.race([
      preloadDetailImage(imageUrl),
      new Promise<void>((r) => setTimeout(r, 1500)),
    ]);
    router.push(`/works/${id}`);
  };

  const imageElement = (
    <Image
      src={imageUrl}
      alt={title}
      width={800}
      height={600}
      priority={priority}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
      className="w-auto h-auto max-w-full max-h-full object-contain rounded-sm"
    />
  );

  return (
    <Link
      href={`/works/${id}`}
      onClick={handleClick}
      onPointerEnter={() => void preloadDetailImage(imageUrl)}
      onTouchStart={() => void preloadDetailImage(imageUrl)}
      onFocus={() => void preloadDetailImage(imageUrl)}
      className="group relative flex flex-col gap-3 bg-bg-secondary hover:opacity-90 border border-transparent hover:border-border transition-all duration-300 w-full h-full rounded-lg overflow-hidden"
    >
      <div className="relative z-10 w-full p-3 pb-0">
        <div className="relative aspect-[4/3] w-full bg-bg-primary rounded-sm overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {ViewTransition ? (
              <ViewTransition name={`img-${id}`}>{imageElement}</ViewTransition>
            ) : (
              imageElement
            )}
          </div>
        </div>
      </div>
      <div className="relative z-10 flex flex-col gap-1.5 p-4 pt-2">
        <span className="text-fg-secondary text-2xs font-mono tracking-wider">
          {category}
        </span>
        <h3 className="text-fg-primary font-medium truncate">{title}</h3>
        <div className="flex flex-wrap gap-x-2">
          <span className="text-fg-secondary text-xs font-mono">
            {technologies.join(", ")}
          </span>
        </div>
      </div>
    </Link>
  );
};
