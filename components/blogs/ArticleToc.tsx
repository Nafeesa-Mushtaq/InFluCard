"use client";

import { useEffect, useState } from "react";

import { slugify } from "@/components/blogs/Markdown";
import { blogsCopy } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Pulls `##` headings straight out of the raw markdown, then highlights
 * whichever one the reader is currently inside.
 */
export function ArticleToc({ markdown }: { markdown: string }) {
  const headings = markdown
    .split("\n")
    .filter((line) => /^##\s+/.test(line))
    .map((line) => line.replace(/^##\s+/, "").trim());

  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (headings.length < 2) return;

    const ids = headings.map(slugify);
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // The topmost heading currently in the upper band of the viewport wins.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
    // `headings` is derived from a prop that doesn't change within a page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markdown]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label={blogsCopy.article.tocLabel}
      className="sticky top-28 hidden max-h-[calc(100svh-9rem)] overflow-y-auto lg:block"
    >
      <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
        {blogsCopy.article.tocLabel}
      </p>
      <ul className="mt-4 flex flex-col gap-2.5 border-l border-border pl-4">
        {headings.map((heading) => {
          const id = slugify(heading);
          const current = active === id;

          return (
            <li key={heading} className="relative">
              {current ? (
                <span
                  aria-hidden
                  className="bg-brand-gradient absolute top-0 bottom-0 -left-4 w-0.5 rounded-full"
                />
              ) : null}
              <a
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "block text-[0.8125rem] leading-snug transition-colors duration-200",
                  current
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {heading}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
