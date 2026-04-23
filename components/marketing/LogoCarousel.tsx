export type LogoCarouselItem = {
  src: string;
  alt: string;
};

export function LogoCarousel({ items }: { items: LogoCarouselItem[] }) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[--jamii-cream,oklch(0.96_0.025_85)] via-[--jamii-cream,oklch(0.96_0.025_85)]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[--jamii-cream,oklch(0.96_0.025_85)] via-[--jamii-cream,oklch(0.96_0.025_85)]/80 to-transparent" />

      <div className="flex min-w-max items-center gap-10 px-6 [animation:jamii-marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
        {repeatedItems.map((item, index) => (
          <div
            key={`${item.alt}-${index}`}
            className="flex h-24 w-[10rem] shrink-0 items-center justify-center px-4 sm:w-[11rem] md:w-[12rem]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.alt}
              className="max-h-14 w-full object-contain opacity-100 transition duration-300 hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
