import Link from "next/link";

import { Wordmark } from "@/components/layout/Wordmark";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Section";
import { fill, footer } from "@/lib/content";

/**
 * The new design's footer, trimmed down: the case-study note is gone and the
 * vertical rhythm is tighter than the original.
 *
 * The brand block and the link columns split at `md` rather than `lg`, so the
 * three link columns never have to squeeze into a narrow track beside the
 * blurb; below that they fall to two columns before stacking.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border bg-background-deep">
      <div
        aria-hidden
        className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
      />

      <Container className="py-10 sm:py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1.7fr] lg:gap-16">
          {/* ------------------------------- BRAND ------------------------------ */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex">
              <Wordmark textClassName="text-2xl" />
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {footer.blurb}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {footer.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:text-foreground"
                >
                  <Icon name={social.icon} className="size-[1.05rem]" />
                </a>
              ))}
            </div>
          </div>

          {/* ------------------------------- LINKS ------------------------------ */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3"
          >
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[0.6875rem] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
                  {column.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-subtle-foreground">
          {fill(footer.legal, { year })}
        </div>
      </Container>
    </footer>
  );
}
