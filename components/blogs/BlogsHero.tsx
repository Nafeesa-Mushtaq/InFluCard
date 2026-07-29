import { GlowField } from "@/components/ui/GlowField";
import { Container, Eyebrow } from "@/components/ui/Section";
import { articleCount, blogsCopy } from "@/lib/content";

/** Small journal header — deliberately short so the cards start above the fold. */
export function BlogsHero({ count }: { count: number }) {
  const { hero } = blogsCopy;

  return (
    <section className="noise relative overflow-hidden pt-[calc(3rem+var(--nav-offset))] pb-12 sm:pt-[calc(4.5rem+var(--nav-offset))] sm:pb-16">
      <GlowField variant="corner" />

      <Container className="flex flex-col items-start">
        <Eyebrow>{hero.eyebrow}</Eyebrow>

        <h1 className="mt-6 max-w-3xl text-[clamp(2.25rem,6vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-balance">
          {hero.title}{" "}
          <span className="text-gradient animate-gradient">
            {hero.titleAccent}
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {hero.body}
        </p>

        <p className="mt-6 text-[0.6875rem] font-semibold tracking-[0.16em] text-subtle-foreground uppercase">
          {articleCount(count)}
        </p>
      </Container>
    </section>
  );
}
