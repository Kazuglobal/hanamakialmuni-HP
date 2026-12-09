import React, { useState } from 'react';

interface AutoFlowSliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number, isDuplicate: boolean) => React.ReactNode;
  durationSec?: number;
  ariaLabel: string;
  gapClassName?: string;
  padRightClassName?: string;
}

/**
 * Seamless GPU-accelerated horizontal continuous auto-flowing card slider.
 * Duplicates the track so translate3d(0 -> -50%) loops with zero jump,
 * pauses gracefully on hover/focus/touch-hold, and keeps all cards interactive.
 */
export function AutoFlowSlider<T>({
  items,
  renderItem,
  durationSec = 30,
  ariaLabel,
  gapClassName = 'gap-3 sm:gap-4',
  padRightClassName = 'pr-3 sm:pr-4',
}: AutoFlowSliderProps<T>) {
  const [touchPaused, setTouchPaused] = useState(false);

  return (
    <div
      className="hananou-marquee-viewport relative -mx-3.5 sm:mx-0 overflow-hidden py-1"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      data-paused={touchPaused ? 'true' : 'false'}
      onTouchStart={() => setTouchPaused(true)}
      onTouchEnd={() => setTouchPaused(false)}
      onTouchCancel={() => setTouchPaused(false)}
    >
      {/* Subtle cream edge gradients for refined editorial fade on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-6 z-10 bg-gradient-to-r from-[#F8F6E9] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-8 z-10 bg-gradient-to-l from-[#F8F6E9] to-transparent"
      />

      <div
        className="hananou-marquee-track"
        style={{ '--marquee-duration': `${durationSec}s` } as React.CSSProperties}
      >
        {/* Primary set */}
        <div className={`flex items-stretch ${gapClassName} ${padRightClassName}`}>
          {items.map((item, idx) => renderItem(item, idx, false))}
        </div>

        {/* Seamless loop duplicate set */}
        <div
          aria-hidden="true"
          className={`flex items-stretch ${gapClassName} ${padRightClassName}`}
        >
          {items.map((item, idx) => renderItem(item, idx, true))}
        </div>
      </div>
    </div>
  );
}
