import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { brands } from "@/lib/content";

export function Process() {
  const { process } = brands;

  return (
    <Section className="border-t border-border bg-surface-sunken">
      <SectionHeading
        eyebrow={process.eyebrow}
        title={process.title}
        align="left"
      />

      <ol className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {/* The rail the step markers sit on. */}
        <span
          aria-hidden
          className="bg-brand-gradient absolute top-6 right-0 left-0 hidden h-px opacity-40 lg:block"
        />

        {process.steps.map((step, index) => (
          <Reveal as="li" key={step.step} delay={index * 0.09}>
            <div className="group relative h-full">
              <span className="relative z-10 grid size-12 place-items-center rounded-2xl border border-border bg-background font-mono text-sm font-bold text-primary transition-all duration-500 group-hover:border-transparent group-hover:bg-brand-gradient group-hover:text-white">
                {step.step}
              </span>

              <h3 className="mt-6 text-lg font-bold tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
