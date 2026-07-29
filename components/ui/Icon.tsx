import {
  CreditCard,
  Rocket,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/types/content";

/**
 * Lucide v1 dropped brand marks, so the social icons are inlined here.
 * They share the same 24x24 stroke geometry as the Lucide set.
 */
type SvgIcon = (props: { className?: string }) => React.ReactElement;

const Instagram: SvgIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
    <rect
      x="2.5"
      y="2.5"
      width="19"
      height="19"
      rx="5.5"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="17.6" cy="6.4" r="1.15" fill="currentColor" />
  </svg>
);

const Twitter: SvgIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
    <path
      d="M3 3h4.2l5.05 6.66L17.9 3H21l-7.06 8.06L21.4 21h-4.2l-5.4-7.12L6.1 21H3l7.45-8.5L3 3Z"
      fill="currentColor"
    />
  </svg>
);

const Linkedin: SvgIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
    <rect
      x="2.5"
      y="2.5"
      width="19"
      height="19"
      rx="4"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path
      d="M7.2 10.2v7M7.2 7.1v.1M11.4 17v-7m0 2.4c0-1.4 1.1-2.4 2.5-2.4s2.5 1 2.5 2.6V17"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

const Youtube: SvgIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
    <rect
      x="2"
      y="5"
      width="20"
      height="14"
      rx="4.5"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <path d="m10.3 9.3 4.6 2.7-4.6 2.7V9.3Z" fill="currentColor" />
  </svg>
);

const registry: Record<IconName, LucideIcon | SvgIcon> = {
  rocket: Rocket,
  users: Users,
  card: CreditCard,
  trending: TrendingUp,
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Component = registry[name] ?? Sparkles;
  return <Component className={className} />;
}
