import type { Metadata } from "next";

import { FaqAccordion } from "@/components/faqs/FaqAccordion";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQs",
  description: faqs.hero.body,
};

export default function FaqsPage() {
  return <FaqAccordion />;
}
