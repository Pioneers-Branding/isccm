import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SwipableEventImageProps {
  images?: string[];
  image: string;
  alt: string;
  className?: string;
  maxHeightClass?: string;
  fitMode?: "contain" | "cover";
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
  showSwipeHint?: boolean;
  compact?: boolean;
}

export const SwipableEventImage: React.FC<SwipableEventImageProps> = ({
  images,
  image,
  alt,
  className = "",
  maxHeightClass = "max-h-[620px]",
  fitMode = "contain",
  currentIndex: externalIndex,
  onIndexChange,
  showSwipeHint = false,
  compact = false,
}) => {
  const imageList = images && images.length > 0 ? images : [image];
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = externalIndex !== undefined ? externalIndex : internalIndex;

  const setActiveIndex = (newIndex: number) => {
    let normalized = newIndex;
    if (normalized < 0) normalized = imageList.length - 1;
    if (normalized >= imageList.length) normalized = 0;

    if (onIndexChange) {
      onIndexChange(normalized);
    } else {
      setInternalIndex(normalized);
    }
  };

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    if (imageList.length <= 1) return;
    e.stopPropagation();
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (imageList.length <= 1 || touchStartXRef.current === null) return;
    e.stopPropagation();
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const deltaX = endX - touchStartXRef.current;
    const deltaY = endY - (touchStartYRef.current ?? endY);

    if (Math.abs(deltaX) > 30 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        setActiveIndex(activeIndex + 1);
      } else {
        setActiveIndex(activeIndex - 1);
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  // Pointer / Mouse drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (imageList.length <= 1) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.stopPropagation();
    pointerStartXRef.current = e.clientX;
    isDraggingRef.current = true;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || pointerStartXRef.current === null) return;
    e.stopPropagation();
    const deltaX = e.clientX - pointerStartXRef.current;
    if (Math.abs(deltaX) > 30) {
      if (deltaX < 0) {
        setActiveIndex(activeIndex + 1);
      } else {
        setActiveIndex(activeIndex - 1);
      }
    }
    isDraggingRef.current = false;
    pointerStartXRef.current = null;
  };

  const handlePointerCancel = () => {
    isDraggingRef.current = false;
    pointerStartXRef.current = null;
  };

  return (
    <div
      className={`relative w-full ${compact ? "h-full" : ""} overflow-hidden select-none group/slider ${className} ${
        imageList.length > 1 ? "cursor-grab active:cursor-grabbing" : ""
      }`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerCancel}
      onPointerCancel={handlePointerCancel}
    >
      {/* Sliding images track */}
      <div
        className={`flex transition-transform duration-500 ease-out w-full ${compact ? "h-full" : ""}`}
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {imageList.map((imgSrc, idx) => (
          <div
            key={idx}
            className={`w-full flex-shrink-0 flex items-center justify-center ${compact ? "h-full" : ""}`}
          >
            <img
              src={imgSrc}
              alt={`${alt} flyer ${idx + 1}`}
              draggable={false}
              className={`w-full ${
                compact
                  ? "h-full object-cover object-top"
                  : `${maxHeightClass} ${
                      fitMode === "contain"
                        ? "h-auto object-contain"
                        : "h-full object-cover object-top"
                    } rounded-xl shadow-md`
              } pointer-events-none transition-all duration-300`}
            />
          </div>
        ))}
      </div>

      {imageList.length > 1 && (
        <>
          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setActiveIndex(activeIndex - 1);
            }}
            className={`absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white ${
              compact
                ? "p-1.5 opacity-0 group-hover/slider:opacity-100"
                : "p-2 sm:p-2.5 opacity-90 group-hover/slider:opacity-100"
            } rounded-full shadow-lg transition-all duration-200 hover:scale-110 focus:outline-none z-20 backdrop-blur-sm`}
            aria-label="Previous flyer"
          >
            <ChevronLeft className={compact ? "w-4 h-4" : "w-4 h-4 sm:w-5 sm:h-5"} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setActiveIndex(activeIndex + 1);
            }}
            className={`absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 text-white ${
              compact
                ? "p-1.5 opacity-0 group-hover/slider:opacity-100"
                : "p-2 sm:p-2.5 opacity-90 group-hover/slider:opacity-100"
            } rounded-full shadow-lg transition-all duration-200 hover:scale-110 focus:outline-none z-20 backdrop-blur-sm`}
            aria-label="Next flyer"
          >
            <ChevronRight className={compact ? "w-4 h-4" : "w-4 h-4 sm:w-5 sm:h-5"} />
          </button>

          {/* Slide Indicator Dots */}
          <div
            className={`absolute ${
              compact ? "bottom-2" : "bottom-3"
            } left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md z-20 shadow-md`}
          >
            {imageList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  setActiveIndex(idx);
                }}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === idx
                    ? "bg-white w-4 h-1.5"
                    : "bg-white/50 hover:bg-white/80 w-1.5 h-1.5"
                }`}
                aria-label={`Go to flyer ${idx + 1}`}
              />
            ))}
            <span className="text-[10px] text-white/90 font-medium ml-0.5">
              {activeIndex + 1}/{imageList.length}
            </span>
          </div>

          {/* Swipe Hint Badge (only if explicitly enabled and not compact) */}
          {showSwipeHint && !compact && (
            <div className="absolute top-3 right-3 bg-black/60 text-white/90 text-[10px] sm:text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-md z-20 pointer-events-none flex items-center gap-1 shadow-sm opacity-80 group-hover/slider:opacity-100 transition-opacity">
              <span>Swipe ↔</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SwipableEventImage;
