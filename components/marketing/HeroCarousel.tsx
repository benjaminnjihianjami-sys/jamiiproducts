"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type CarouselSlide = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  href: string;
  cta: string;
  accent: string;
  stats: [string, string];
};

export function HeroCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const goTo = (index: number) => {
    setActiveIndex((index + slides.length) % slides.length);
  };

  const goToNext = useEffectEvent(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  });

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused || slides.length < 2) return;

    const timer = window.setInterval(() => {
      goToNext();
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  return (
    <div className="w-full">
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-[0_18px_60px_rgba(115,72,36,0.14)] outline-none"
        aria-label="Jamii featured highlights"
        aria-roledescription="carousel"
        tabIndex={0}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(activeIndex + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(activeIndex - 1);
          }
          if (event.key === "Home") {
            event.preventDefault();
            goTo(0);
          }
          if (event.key === "End") {
            event.preventDefault();
            goTo(slides.length - 1);
          }
        }}
        onPointerDown={(event) => setTouchStartX(event.clientX)}
        onPointerUp={(event) => {
          if (touchStartX === null) return;
          const delta = event.clientX - touchStartX;
          if (Math.abs(delta) > 40) {
            if (delta < 0) goTo(activeIndex + 1);
            if (delta > 0) goTo(activeIndex - 1);
          }
          setTouchStartX(null);
        }}
        onPointerCancel={() => setTouchStartX(null)}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={cn(
              "absolute inset-0 transition-all duration-700 ease-out",
              index === activeIndex
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-[1.03] opacity-0",
            )}
            aria-hidden={index !== activeIndex}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(53,35,21,0.1)] via-[rgba(59,37,18,0.25)] to-[rgba(35,24,14,0.72)]" />
            <div className="absolute inset-x-0 top-0 flex items-start justify-end p-5 md:p-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={isPaused ? "Resume autoplay" : "Pause autoplay"}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  onClick={() => setIsPaused((current) => !current)}
                >
                  {isPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Previous slide"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  onClick={goToPrevious}
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  onClick={() => goTo(activeIndex + 1)}
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(24,16,10,0.72)] via-[rgba(24,16,10,0.28)] to-transparent p-5 md:p-6">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] md:text-[2rem]">
                  {slide.title}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={slide.title}
              type="button"
              className={cn(
                "rounded-[1.5rem] border bg-card p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "border-primary/40 shadow-[0_10px_30px_rgba(115,72,36,0.12)]"
                  : "border-border/80 hover:border-primary/30 hover:bg-muted/40",
              )}
              aria-label={`Show slide: ${slide.title}`}
              aria-pressed={isActive}
              onClick={() => goTo(index)}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex rounded-full px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white"
                  style={{ backgroundColor: slide.accent }}
                >
                  {slide.eyebrow}
                </span>
                <span className="text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-3 text-sm font-semibold leading-6 text-foreground">
                {slide.title}
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    isActive ? "w-full" : "w-0",
                  )}
                  style={{ backgroundColor: slide.accent }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
