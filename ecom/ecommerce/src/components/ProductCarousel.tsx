import { useCallback, useEffect, useRef, useState } from 'react';

interface ProductCarouselProps {
  images: string[];
  title: string;
}

export function ProductCarousel({ images, title }: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const settledIndexRef = useRef(0);
  const scrollRafRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const slideCount = images.length;

  const computeNearestSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return 0;
    const rawIndex = Math.round(track.scrollLeft / track.clientWidth);
    return Math.max(0, Math.min(slideCount - 1, rawIndex));
  }, [slideCount]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || slideCount === 0) return;
      const wrapped = ((index % slideCount) + slideCount) % slideCount;
      setActiveIndex(wrapped);
      track.scrollTo({
        left: wrapped * track.clientWidth,
      });
    },
    [slideCount]
  );

  const handleSettled = useCallback(() => {
    const nearest = computeNearestSlide();
    setActiveIndex(nearest);
    if (nearest !== settledIndexRef.current) {
      settledIndexRef.current = nearest;
      setAnnouncement(`Slide ${nearest + 1} of ${slideCount}`);
    }
  }, [computeNearestSlide, slideCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const supportsScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (scrollRafRef.current === null) {
        scrollRafRef.current = window.requestAnimationFrame(() => {
          scrollRafRef.current = null;
          const nearest = computeNearestSlide();
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }

      if (!supportsScrollEnd) {
        if (fallbackTimerRef.current !== null) {
          globalThis.clearTimeout(fallbackTimerRef.current);
        }
        fallbackTimerRef.current = globalThis.setTimeout(handleSettled, 120);
      }
    };

    const onScrollEnd = () => {
      handleSettled();
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onScrollEnd, { passive: true });
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', onScrollEnd);
      }
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (fallbackTimerRef.current !== null) {
        globalThis.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, [computeNearestSlide, handleSettled]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${title} gallery`}
      className="space-y-4"
    >
      <div className="relative overflow-hidden rounded-3xl border border-stone-200/80 bg-stone-100">
        {slideCount > 1 && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous image"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-stone-200/80 bg-white/90 text-stone-900 shadow-sm backdrop-blur-sm transition hover:bg-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next image"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-stone-200/80 bg-white/90 text-stone-900 shadow-sm backdrop-blur-sm transition hover:bg-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Product images"
          className="carousel-track focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900"
        >
          {images.map((src, index) => (
            <div
              key={`${src}-${index}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slideCount}`}
              className="carousel-slide aspect-[4/5] w-full bg-stone-100"
            >
              <img
                src={src}
                alt={`${title} — view ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {slideCount > 1 && (
          <div className="pointer-events-none absolute bottom-3.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-stone-900/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm tabular-nums">
            {activeIndex + 1} / {slideCount}
          </div>
        )}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {slideCount > 1 && (
        <nav
          aria-label="Choose a product image"
          className="flex flex-wrap items-center gap-3"
        >
          {images.map((src, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${src}-thumb-${index}`}
                type="button"
                onClick={() => scrollToSlide(index)}
                aria-label={`View image ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative h-16 w-16 overflow-hidden rounded-xl border-2 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                  isActive
                    ? 'border-stone-900 ring-2 ring-stone-900/15 scale-[1.03]'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </nav>
      )}
    </section>
  );
}
