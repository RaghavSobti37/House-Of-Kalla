import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CarouselPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

type PhotoCarouselProps = {
  photos: readonly CarouselPhoto[];
  /** Tailwind aspect class for the frame, e.g. "aspect-[16/9]". */
  aspectClassName?: string;
  /** Autoplay interval in ms. Pauses on hover/focus and after manual navigation. */
  autoplayMs?: number;
  /** Load the first photo eagerly (for above-the-fold carousels). */
  eager?: boolean;
  className?: string;
  label: string;
  /** Called with the index of the photo now showing. */
  onSelectedChange?: (index: number) => void;
};

export function PhotoCarousel({
  photos,
  aspectClassName = "aspect-[16/9]",
  autoplayMs = 5000,
  eager = false,
  className,
  label,
  onSelectedChange,
}: PhotoCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: photos.length > 1 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onPointerDown = () => setInteracted(true);
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("pointerDown", onPointerDown);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("pointerDown", onPointerDown);
    };
  }, [emblaApi]);

  useEffect(() => {
    onSelectedChange?.(selected);
  }, [selected, onSelectedChange]);

  useEffect(() => {
    if (!emblaApi || paused || interacted || photos.length < 2) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => emblaApi.scrollNext(), autoplayMs);
    return () => window.clearInterval(id);
  }, [emblaApi, paused, interacted, autoplayMs, photos.length]);

  const go = useCallback(
    (action: "prev" | "next" | number) => {
      if (!emblaApi) return;
      setInteracted(true);
      if (action === "prev") emblaApi.scrollPrev();
      else if (action === "next") emblaApi.scrollNext();
      else emblaApi.scrollTo(action);
    },
    [emblaApi],
  );

  const current = photos[selected];

  return (
    <div
      className={cn("w-full", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go("prev");
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          go("next");
        }
      }}
    >
      <div className={cn("relative overflow-hidden bg-ink", aspectClassName)}>
        <div ref={emblaRef} className="h-full overflow-hidden">
          <div className="flex h-full">
            {photos.map((photo, index) => (
              <div
                key={`${photo.src}-${index}`}
                className="relative h-full min-w-0 shrink-0 grow-0 basis-full"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${photos.length}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                  loading={eager && index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        {photos.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go("prev")}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/85 text-navy shadow transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:left-4 md:h-12 md:w-12"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go("next")}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white/85 text-navy shadow transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold md:right-4 md:h-12 md:w-12"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}
      </div>

      <div className="mt-3 flex flex-col items-center gap-3">
        {current?.caption ? (
          <p
            className="text-center text-sm tracking-[0.04em] text-foreground/75"
            aria-live="polite"
          >
            {current.caption}
          </p>
        ) : null}
        {photos.length > 1 ? (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {photos.map((photo, index) => (
              <button
                key={`dot-${photo.src}-${index}`}
                type="button"
                onClick={() => go(index)}
                aria-label={`Show photo ${index + 1} of ${photos.length}`}
                aria-current={index === selected ? "true" : undefined}
                className={cn(
                  "h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                  index === selected
                    ? "w-6 bg-gold"
                    : "w-2 bg-foreground/25 hover:bg-foreground/50",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
