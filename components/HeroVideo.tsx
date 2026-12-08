"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface HeroVideoProps {
  videoSrc: string;
  webmSrc?: string;
  imageSrc: string;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({
  videoSrc,
  webmSrc,
  imageSrc,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible =
          entry.isIntersecting &&
          entry.boundingClientRect.width > 0 &&
          entry.boundingClientRect.height > 0;
        setIsVisible(visible);
        if (visible) {
          setShouldLoad(true);
        }
      },
      { rootMargin: "100px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible, shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-h-48 aspect-video overflow-hidden"
    >
      {shouldLoad ? (
        <video
          ref={videoRef}
          poster={imageSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={videoSrc} type="video/mp4" />
          <img
            src={imageSrc}
            alt="Hero background fallback"
            className="w-full h-full object-cover"
          />
        </video>
      ) : (
        <Image
          src={imageSrc}
          alt="Hero background"
          fill
          sizes="(max-width: 1024px) 100vw, 256px"
          className="object-cover"
        />
      )}
    </div>
  );
};
