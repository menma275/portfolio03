"use client";

import { useState } from "react";
import { FitImage } from "./FitImage";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { ViewTransition } from "react";

interface CarouselProps {
  images: string[];
  title: string;
  id: string;
  onImageClick?: (index: number) => void;
  isModalOpen?: boolean;
  currentIndex?: number;
  onChangeIndex?: (index: number) => void;
}

export function Carousel({
  images,
  title,
  id,
  onImageClick,
  isModalOpen,
  currentIndex: propCurrentIndex,
  onChangeIndex,
}: CarouselProps) {
  const [localCurrentIndex, setLocalCurrentIndex] = useState(0);

  const isControlled =
    propCurrentIndex !== undefined && onChangeIndex !== undefined;
  const currentIndex = isControlled ? propCurrentIndex : localCurrentIndex;

  const setCurrentIndexState = (next: number) => {
    if (next !== currentIndex) {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("carousel-navigate"));
      }
    }
    if (isControlled) {
      onChangeIndex(next);
    } else {
      setLocalCurrentIndex(next);
    }
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Minimum swipe distance in pixels
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
  };

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndexState(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndexState(newIndex);
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentIndexState(slideIndex);
  };

  return (
    <div
      className="relative w-full h-full group overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="w-full h-full flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="w-full h-full shrink-0 flex items-center justify-center p-4 md:p-12 fit-image-box"
          >
            {index === currentIndex &&
            typeof ViewTransition !== "undefined" &&
            !isModalOpen ? (
              <ViewTransition name={`img-${id}`}>
                <FitImage
                  src={image}
                  alt={`${title} - image ${index + 1}`}
                  width={1200}
                  height={900}
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 736px"
                  className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg border-2 md:border-[3px] border-border/50 cursor-zoom-in hover:scale-[1.01] transition-transform duration-300"
                  onClick={() => onImageClick?.(index)}
                />
              </ViewTransition>
            ) : (
              <FitImage
                src={image}
                alt={`${title} - image ${index + 1}`}
                width={1200}
                height={900}
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 736px"
                className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg border-2 md:border-[3px] border-border/50 cursor-zoom-in hover:scale-[1.01] transition-transform duration-300"
                onClick={() => onImageClick?.(index)}
              />
            )}
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={goToPrevious}
        className="absolute top-1/2 -translate-y-1/2 left-1 text-2xl rounded-full p-2 text-white cursor-pointer hover:bg-black/20 transition-colors duration-300 z-20"
        aria-label="Previous slide"
      >
        <HiChevronLeft size={24} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={goToNext}
        className="absolute top-1/2 -translate-y-1/2 right-1 text-2xl rounded-full p-2 text-white cursor-pointer hover:bg-black/20 transition-colors duration-300 z-20"
        aria-label="Next slide"
      >
        <HiChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 py-4">
        {images.map((_, slideIndex) => (
          <button
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              currentIndex === slideIndex ? "bg-white w-3" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${slideIndex + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
