import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AutoSlideCarouselProps {
  children: React.ReactNode[];
  intervalMs?: number;
  ariaLabel: string;
  gapClassName?: string;
  trackClassName?: string;
  showArrows?: boolean;
  showDots?: boolean;
  dotColorClass?: string;
}

export function AutoSlideCarousel({
  children,
  intervalMs = 3800,
  ariaLabel,
  gapClassName = 'gap-2.5 sm:gap-4',
  trackClassName = '',
  showArrows = true,
  showDots = true,
  dotColorClass = 'bg-[#195E2F]',
}: AutoSlideCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const count = React.Children.count(children);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const getItems = useCallback((): HTMLElement[] => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement
    );
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const items = getItems();
      if (!track || items.length === 0) return;

      const safeIdx = ((index % items.length) + items.length) % items.length;
      const target = items[safeIdx];
      const trackStyle = window.getComputedStyle(track);
      const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(maxScroll, Math.max(0, target.offsetLeft - padLeft));

      track.scrollTo({
        left: targetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(safeIdx);
    },
    [getItems]
  );

  const advanceNext = useCallback(() => {
    const track = trackRef.current;
    const items = getItems();
    if (!track || items.length <= 1) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    // If all cards already fit without horizontal overflow, cycle highlight softly
    if (maxScroll <= 4) {
      setActiveIndex((prev) => (prev + 1) % items.length);
      return;
    }

    const atEnd = track.scrollLeft >= maxScroll - 10;
    if (atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      setActiveIndex(0);
      return;
    }

    const nextIdx = activeIndex + 1;
    if (nextIdx >= items.length) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      setActiveIndex(0);
      return;
    }

    const trackStyle = window.getComputedStyle(track);
    const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
    const targetLeft = Math.min(maxScroll, Math.max(0, items[nextIdx].offsetLeft - padLeft));

    // If next card wouldn't visibly move the track, loop smoothly back to start
    if (Math.abs(targetLeft - track.scrollLeft) < 6) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      setActiveIndex(0);
    } else {
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveIndex(nextIdx);
    }
  }, [activeIndex, getItems]);

  const advancePrev = useCallback(() => {
    const items = getItems();
    if (items.length <= 1) return;
    scrollToIndex(activeIndex - 1);
  }, [activeIndex, getItems, scrollToIndex]);

  // Auto-slide interval
  useEffect(() => {
    if (isPaused || isReducedMotion || count <= 1) return;
    const id = window.setInterval(() => {
      advanceNext();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [advanceNext, count, intervalMs, isPaused, isReducedMotion]);

  // Temporary pause after manual touch/interaction so auto-slide never fights user gestures
  const pauseTemporarily = useCallback((ms = 5000) => {
    setIsPaused(true);
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
    }
    pauseTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, ms);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const track = trackRef.current;
      const items = getItems();
      if (!track || items.length === 0) return;

      const trackStyle = window.getComputedStyle(track);
      const padLeft = parseFloat(trackStyle.paddingLeft) || 0;
      const currentLeft = track.scrollLeft + padLeft;

      let closestIdx = 0;
      let minDist = Infinity;
      items.forEach((el, idx) => {
        const dist = Math.abs(el.offsetLeft - currentLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    });
  }, [getItems]);

  return (
    <div
      className="relative group/carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onTouchStart={() => pauseTemporarily(6000)}
        onPointerDown={() => pauseTemporarily(6000)}
        className={`relative flex ${gapClassName} overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth scroll-pl-3.5 sm:scroll-pl-0 pb-1.5 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 ${trackClassName}`}
      >
        {children}
      </div>

      {/* Subtle Desktop Prev/Next Controls on Hover */}
      {showArrows && count > 1 && (
        <>
          <button
            type="button"
            onClick={() => {
              pauseTemporarily(6000);
              advancePrev();
            }}
            aria-label="前のカードへ"
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/95 border border-[#1F2A22]/12 text-[#195E2F] shadow-sm hover:bg-white hover:scale-105 active:scale-95 transition-all cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover/carousel:opacity-100 focus:opacity-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              pauseTemporarily(6000);
              advanceNext();
            }}
            aria-label="次のカードへ"
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-white/95 border border-[#1F2A22]/12 text-[#195E2F] shadow-sm hover:bg-white hover:scale-105 active:scale-95 transition-all cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover/carousel:opacity-100 focus:opacity-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Clean Minimal Pagination Indicators */}
      {showDots && count > 1 && (
        <div
          className="mt-2.5 flex items-center justify-center gap-1.5"
          aria-label="スライド切り替え"
        >
          {Array.from({ length: count }).map((_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  pauseTemporarily(6000);
                  scrollToIndex(idx);
                }}
                aria-label={`${idx + 1}番目のカードを表示`}
                aria-current={active ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? `w-5 ${dotColorClass}`
                    : 'w-1.5 bg-[#1F2A22]/18 hover:bg-[#1F2A22]/35'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
