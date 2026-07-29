import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const button = cva(
  [
    "relative inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-full font-semibold transition-all duration-300",
    "disabled:pointer-events-none disabled:opacity-55",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-brand-gradient text-white shadow-lg shadow-violet-brand/25",
          "hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-brand/35",
          "active:translate-y-0",
        ],
        secondary: [
          "border border-border-strong bg-surface text-foreground backdrop-blur-sm",
          "hover:-translate-y-0.5 hover:border-primary/60 hover:bg-surface-raised",
          "active:translate-y-0",
        ],
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
      },
      size: {
        sm: "h-9 px-4 text-[0.8125rem]",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-[0.9375rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariants = VariantProps<typeof button>;

export function Button({
  className,
  variant,
  size,
  ...props
}: ComponentProps<"button"> & ButtonVariants) {
  return <button className={cn(button({ variant, size }), className)} {...props} />;
}

export function ButtonLink({
  href,
  className,
  variant,
  size,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> &
  ButtonVariants & { href: string; children: ReactNode }) {
  const external = /^(https?:|mailto:|tel:)/.test(href);

  if (external) {
    return (
      <a
        href={href}
        className={cn(button({ variant, size }), className)}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(button({ variant, size }), className)} {...props}>
      {children}
    </Link>
  );
}
