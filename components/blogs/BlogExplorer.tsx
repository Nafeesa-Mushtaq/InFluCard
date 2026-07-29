"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";

import { BlogCard } from "@/components/blogs/BlogCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import type { BlogMeta } from "@/lib/blogs";
import { articleCount, blogsCopy } from "@/lib/content";
import { cn } from "@/lib/utils";

import styles from "./blog.module.css";

export function BlogExplorer({
  blogs,
  categories,
}: {
  blogs: BlogMeta[];
  categories: string[];
}) {
  const { hero, list } = blogsCopy;
  const allLabel = hero.allCategoriesLabel;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(allLabel);

  // Keeps typing responsive — filtering runs against the settled value.
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();

    return blogs.filter((blog) => {
      if (category !== allLabel && blog.category !== category) return false;
      if (!needle) return true;

      return [
        blog.title,
        blog.excerpt,
        blog.description,
        blog.category,
        ...blog.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [blogs, category, deferredQuery, allLabel]);

  const dirty = query.trim() !== "" || category !== allLabel;

  const reset = () => {
    setQuery("");
    setCategory(allLabel);
  };

  return (
    <Container className="pb-16 sm:pb-24">
      {/* ------------------------------- CONTROLS ------------------------------ */}
      <div className="my-6">
        {/* Search on its own row, categories on the next. Stays put as the
            page scrolls rather than following the reader down. */}
        <div className="glass flex flex-col gap-4 rounded-3xl border border-border p-4 backdrop-blur-2xl backdrop-saturate-150">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle-foreground" />
            <label className="sr-only" htmlFor="blog-search">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={hero.searchPlaceholder}
              className="h-11 w-full rounded-full border border-border bg-background pr-10 pl-11 text-sm text-foreground placeholder:text-subtle-foreground focus:border-primary/60 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full text-subtle-foreground transition-colors hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap gap-1.5 border-t border-border pt-4"
          >
            {[allLabel, ...categories].map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-200",
                    active
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="blog-category-pill"
                      className="bg-brand-gradient absolute inset-0 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* -------------------------------- RESULTS ------------------------------ */}
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
          {articleCount(filtered.length)}
        </p>
        {dirty ? (
          <Button variant="ghost" size="sm" onClick={reset}>
            {list.clearLabel}
          </Button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <div className={styles.blogContainer}>
          <AnimatePresence mode="popLayout">
            {filtered.map((blog, index) => (
              <motion.div
                key={blog.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                viewport={{ amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <BlogCard blog={blog} reversed={index % 2 === 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-border-strong px-6 py-20 text-center">
          <span className="bg-brand-gradient grid size-12 place-items-center rounded-2xl text-white">
            <Search className="size-5" />
          </span>
          <h2 className="mt-6 text-xl font-bold">{list.emptyTitle}</h2>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {list.emptyBody}
          </p>
          <Button variant="secondary" size="sm" className="mt-7" onClick={reset}>
            {list.clearLabel}
          </Button>
        </div>
      )}
    </Container>
  );
}
