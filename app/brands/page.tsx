import type { Metadata } from "next";

import { BrandsHero } from "@/components/brands/BrandsHero";
import { PortfolioGrid } from "@/components/brands/PortfolioGrid";
import { Process } from "@/components/brands/Process";
import { brands } from "@/lib/content";

import styles from "@/components/brands/brands.module.css";

export const metadata: Metadata = {
  title: "For brands",
  description: brands.hero.description,
};

export default function BrandsPage() {
  return (
    <div className={styles.page}>
      <BrandsHero />
      <Process />
      <PortfolioGrid />
    </div>
  );
}
