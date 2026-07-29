import raw from "./data.json";
import type { SiteContent } from "@/types/content";

/**
 * Every piece of copy on the site comes through here. Edit `lib/data.json`,
 * never the components.
 */
export const content = raw as unknown as SiteContent;

export const site = content.site;
export const nav = content.nav;
export const footer = content.footer;
export const home = content.home;
export const brands = content.brands;
export const blogsCopy = content.blogs;
export const faqs = content.faqs;

/** "1 article" / "9 articles". */
export function articleCount(count: number): string {
  const { countSuffix, countSuffixSingular } = content.blogs.list;
  return `${count} ${count === 1 ? countSuffixSingular : countSuffix}`;
}

/** Replaces `{year}` style tokens in copy strings. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
