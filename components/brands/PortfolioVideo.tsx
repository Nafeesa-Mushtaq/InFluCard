"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Card footage. All six cards point at the same file, so the browser fetches it
 * once and each card decodes its own copy — and only while it's on screen,
 * which keeps six simultaneous decodes off the main thread.
 */
export function PortfolioVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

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
        /* autoplay blocked — the poster stays visible */
      });
    };

    let onScreen = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) sync();
        else video.pause();
      },
      { threshold: 0.15 },
    );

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

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden
      onLoadedData={() => setReady(true)}
      className={cn(
        "absolute inset-0 size-full object-cover transition-[transform,opacity] duration-700 ease-out",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
