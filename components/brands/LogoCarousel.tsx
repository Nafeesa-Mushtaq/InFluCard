import Image from "next/image";

import { brands } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Two rows scrolling in opposite directions. The list is duplicated inside each
 * track so `marquee`'s -50% translate wraps without a seam.
 */
function Row({
  items,
  reverse,
}: {
  items: typeof brands.logos;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex w-max items-center gap-4 pr-4",
        reverse
          ? "animate-marquee-slow [animation-direction:reverse]"
          : "animate-marquee",
      )}
    >
      {[...items, ...items].map((logo, index) => (
        <div
          key={`${logo.name}-${index}`}
          className="group flex h-24 w-52 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-raised"
        >
          <Image
            src={logo.src}
            alt={logo.name}
            width={160}
            height={40}
            className="h-8 w-auto opacity-55 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:invert"
          />
          <span className="text-[0.625rem] font-semibold tracking-[0.14em] text-subtle-foreground uppercase">
            {logo.category}
          </span>
        </div>
      ))}
    </div>
  );
}

export function LogoCarousel() {
  const half = Math.ceil(brands.logos.length / 2);

  return (
    <div className="relative w-full overflow-hidden py-2">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent sm:w-36"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent sm:w-36"
      />

      <div className="flex flex-col gap-4">
        <Row items={brands.logos.slice(0, half)} />
        <Row items={brands.logos.slice(half)} reverse />
      </div>
    </div>
  );
}
