import { cn } from "@/lib/utils";

/**
 * Ambient brand-coloured blobs sitting behind a section. Intensity is driven by
 * `--glow-opacity`, which is dialled down in the light theme so the pastel
 * surfaces don't turn muddy.
 */
export function GlowField({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "wide" | "corner";
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div
        className="animate-drift absolute rounded-full blur-[120px]"
        style={{
          opacity: "var(--glow-opacity)",
          background:
            "radial-gradient(circle, var(--brand-violet) 0%, transparent 70%)",
          width: variant === "wide" ? "70vw" : "48vw",
          height: variant === "wide" ? "70vw" : "48vw",
          top: variant === "corner" ? "-20%" : "-15%",
          left: variant === "corner" ? "-15%" : "8%",
        }}
      />
      <div
        className="animate-drift absolute rounded-full blur-[130px] [animation-delay:-6s]"
        style={{
          opacity: "calc(var(--glow-opacity) * 0.85)",
          background:
            "radial-gradient(circle, var(--brand-indigo) 0%, transparent 70%)",
          width: "42vw",
          height: "42vw",
          bottom: "-18%",
          right: "-8%",
        }}
      />
      <div
        className="animate-drift absolute rounded-full blur-[110px] [animation-delay:-12s]"
        style={{
          opacity: "calc(var(--glow-opacity) * 0.6)",
          background:
            "radial-gradient(circle, var(--brand-pink) 0%, transparent 70%)",
          width: "34vw",
          height: "34vw",
          top: "35%",
          right: "22%",
        }}
      />
    </div>
  );
}

/** Faint grid used under hero sections to give the gradients some structure. */
export function GridField({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 opacity-[0.35]",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 75%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 75%)",
      }}
    />
  );
}
