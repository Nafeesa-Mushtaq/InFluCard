import { PortfolioVideo } from "@/components/brands/PortfolioVideo";
import { Container } from "@/components/ui/Section";
import { brands } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * The portfolio grid both designs share — same 12-column layout and the same
 * large / wide / small spans. Each tile plays video instead of holding a still,
 * with the original image kept as the poster frame.
 */
export function PortfolioGrid() {
  const { portfolioSection, portfolio } = brands;

  return (
    <section id="portfolio" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
            {portfolioSection.title}
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            {portfolioSection.body}
          </p>
        </div>

        <div className="grid auto-rows-[260px] grid-cols-12 gap-5">
          {portfolio.map((project) => (
            <div
              key={project.id}
              className={cn(
                "group relative overflow-hidden rounded-3xl border border-border bg-background-deep",
                project.size === "large"
                  ? "col-span-12 row-span-2 lg:col-span-8"
                  : project.size === "wide"
                    ? "col-span-12 lg:col-span-8"
                    : "col-span-12 sm:col-span-6 lg:col-span-4",
              )}
            >
              {/* Poster sits underneath so the tile is never empty while the
                  video decodes, and stays visible if autoplay is blocked. */}
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${project.poster})` }}
              />

              <PortfolioVideo
                src={project.video}
                poster={project.poster}
                className="group-hover:scale-110"
              />

              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />

              <div className="absolute bottom-6 left-6 pr-6">
                <span className="bg-brand-gradient rounded-full px-3 py-1 text-xs font-semibold text-white">
                  {project.category}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-[0.8125rem] font-medium text-white/65">
                  {project.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
