import { cn } from "@/lib/utils";

/**
 * The wordmark: "InFlu" in the foreground colour (white in dark mode) and
 * "Card" carrying the brand gradient. Size comes from the caller via
 * `textClassName`.
 */
export function Wordmark({
  className,
  textClassName,
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "font-extrabold tracking-[-0.01em] whitespace-nowrap text-foreground",
          textClassName,
        )}
      >
        InFlu<span className="text-gradient">Card</span>
      </span>
    </span>
  );
}
