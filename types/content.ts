/**
 * Shapes for everything held in `lib/data.json`.
 *
 * The JSON file is the single place content is edited. These types exist so a
 * typo in a key is a build error rather than an empty spot on the page.
 */

export type Link = {
  label: string;
  href: string;
};

export type IconName =
  | "rocket"
  | "users"
  | "card"
  | "trending"
  | "instagram"
  | "twitter"
  | "linkedin"
  | "youtube";

export type Site = {
  name: string;
  tagline: string;
  description: string;
  locale: string;
  url: string;
  email: string;
  supportEmail: string;
};

export type Nav = {
  links: Link[];
};

export type Footer = {
  blurb: string;
  columns: { title: string; links: Link[] }[];
  socials: (Link & { icon: IconName })[];
  legal: string;
};

/**
 * The home page is a straight port of the original GSAP scroll story, so the
 * copy keeps the original's shape: one entry per full-viewport spacer, each
 * pinned to the side the card is *not* occupying at that step.
 */
export type Home = {
  hero: {
    chip: string;
    title: string;
    titleAccent: string;
    body: string;
  };
  story: {
    side: "left" | "right";
    chip: string;
    title: string;
    body: string;
  }[];
  cta: {
    chip: string;
    title: string;
    body: string;
    placeholder: string;
    button: string;
    footnote: string;
  };
};

export type PortfolioItem = {
  id: number;
  title: string;
  category: string;
  result: string;
  video: string;
  poster: string;
  size: "large" | "wide" | "small";
};

export type Brands = {
  hero: {
    badge: string;
    /** Rendered as the video-filled wordmark — one SVG line each. */
    titleLines: string[];
    videoSrc: string;
    poster: string;
    description: string;
  };
  logos: { name: string; category: string; src: string }[];
  process: {
    eyebrow: string;
    title: string;
    steps: { step: string; title: string; body: string }[];
  };
  portfolioSection: { title: string; body: string };
  portfolio: PortfolioItem[];
};

export type BlogsCopy = {
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    body: string;
    searchPlaceholder: string;
    allCategoriesLabel: string;
  };
  list: {
    readMore: string;
    readingTimeSuffix: string;
    emptyTitle: string;
    emptyBody: string;
    clearLabel: string;
    countSuffix: string;
    countSuffixSingular: string;
  };
  article: {
    backLabel: string;
    nextLabel: string;
    tocLabel: string;
  };
};

export type Faqs = {
  hero: { title: string; body: string };
  sections: {
    title: string;
    icon: IconName;
    faqs: { question: string; answer: string }[];
  }[];
};

export type SiteContent = {
  site: Site;
  nav: Nav;
  footer: Footer;
  home: Home;
  brands: Brands;
  blogs: BlogsCopy;
  faqs: Faqs;
};
