"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Headline letterforms with video running inside them.
 *
 * The video is a plain HTML element clipped by an inline SVG `<clipPath>`
 * containing the headline text, so everything outside the glyphs stays
 * genuinely transparent and the hero's blurred colour blobs still show through
 * behind the words. (A knockout mask — painting the page background around the
 * letters — would flatten those blobs into a visible rectangle.)
 *
 * The clip has to be `userSpaceOnUse`: Blink renders nothing for `<text>` in an
 * `objectBoundingBox` clip path, so the type is laid out in real pixels against
 * the measured width. Anything wider than that box is simply cut off, so the
 * size isn't guessed from average glyph widths — the rendered lines are
 * measured with `getComputedTextLength()` and scaled to fit, remeasured once
 * the display face has actually loaded.
 */

/** Reference proportions the block is laid out against. */
const REF_WIDTH = 1200;
const REF_LINE_HEIGHT = 150;

/** Share of the width the longest line should occupy. */
const FILL = 0.94;

/** Starting guess only — measurement takes over on the first layout pass. */
const AVG_ADVANCE = 0.62;

export function VideoText({
  lines,
  videoSrc,
  poster,
  className,
}: {
  lines: string[];
  videoSrc: string;
  poster: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRefs = useRef<(SVGTextElement | null)[]>([]);

  const [width, setWidth] = useState(0);
  const [ready, setReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  // Multiplier correcting the initial font-size guess to the measured truth.
  const [fit, setFit] = useState(1);

  const clipId = "brands-hero-videotext";

  // getBoundingClientRect is synchronous, so the first correct value lands
  // before paint; the observer only handles later resizes.
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    setWidth(wrap.getBoundingClientRect().width);

    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width);
    });

    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  // A webfont landing after first paint changes every glyph advance, so the
  // fit has to be recomputed once it arrives.
  useEffect(() => {
    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (!cancelled) setFontsReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const lineCount = lines.length;
  const longest = Math.max(...lines.map((line) => line.length));

  const height = (width * (lineCount * REF_LINE_HEIGHT)) / REF_WIDTH;
  const fontSize = ((width * FILL) / (longest * AVG_ADVANCE)) * fit;

  // Centre the block vertically for whatever size the text settled at.
  const capHeight = fontSize * 0.72;
  const lineGap = fontSize * 1.05;
  const blockHeight = (lineCount - 1) * lineGap + capHeight;
  const firstBaseline = (height - blockHeight) / 2 + capHeight;

  // Scale the type so the longest rendered line lands on the target width.
  // The relationship is linear, so this converges in a single pass; the
  // tolerance stops it oscillating on sub-pixel differences.
  useLayoutEffect(() => {
    if (width <= 0) return;

    const nodes = textRefs.current.filter(
      (node): node is SVGTextElement => node !== null,
    );
    if (nodes.length === 0) return;

    const measured = Math.max(...nodes.map((node) => node.getComputedTextLength()));
    if (measured <= 0) return;

    const next = fit * ((width * FILL) / measured);
    if (Math.abs(next - fit) / fit > 0.005) setFit(next);
  }, [width, fit, fontsReady, lines]);

  // Only decode video while the hero is actually on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      if (reduced.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        /* autoplay blocked — the poster still shows through the letters */
      });
    };

    let onScreen = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) sync();
        else video.pause();
      },
      { threshold: 0.05 },
    );

    // Browsers pause media in a hidden document, and the observer won't fire
    // again on return because the intersection state never changed — so the
    // video needs an explicit nudge when the tab comes back.
    const onVisibility = () => {
      if (document.visibilityState === "visible" && onScreen) sync();
    };

    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const clip = `url(#${clipId})`;

  return (
    <div
      ref={wrapRef}
      className={cn("relative w-full select-none", className)}
      style={{ aspectRatio: `${REF_WIDTH} / ${lineCount * REF_LINE_HEIGHT}` }}
      aria-label={lines.join(" ")}
      role="img"
    >
      <video
        ref={videoRef}
        className={cn(
          "absolute inset-0 size-full object-cover transition-opacity duration-1000",
          ready ? "opacity-100" : "opacity-0",
        )}
        style={{ clipPath: clip, WebkitClipPath: clip }}
        src={videoSrc}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        onLoadedData={() => setReady(true)}
        aria-hidden
      />

      {/* Poster stand-in while the video decodes, so the letters are never
          empty on first paint. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-cover bg-center transition-opacity duration-1000",
          ready ? "opacity-0" : "opacity-100",
        )}
        style={{
          clipPath: clip,
          WebkitClipPath: clip,
          backgroundImage: `url(${poster})`,
        }}
      />

      {width > 0 ? (
        <svg width="0" height="0" className="absolute" aria-hidden>
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              {lines.map((line, index) => (
                <text
                  key={line}
                  ref={(node) => {
                    textRefs.current[index] = node;
                  }}
                  x={width / 2}
                  y={firstBaseline + index * lineGap}
                  textAnchor="middle"
                  // `font-family` has to come through CSS, not the SVG
                  // presentation attribute — `var()` doesn't resolve in XML.
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: `${fontSize}px`,
                    fontWeight: 900,
                  }}
                >
                  {line}
                </text>
              ))}
            </clipPath>
          </defs>
        </svg>
      ) : null}
    </div>
  );
}
