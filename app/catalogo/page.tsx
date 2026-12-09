import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CatalogExplorer } from "@/components/sections/catalog-explorer";
import { catalogCategories, products } from "@/data/catalog";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Catálogo de repostería",
  description: "Explora las fotografías originales de pasteles, cupcakes, pies, cheesecakes, brownies y postres de Mary Joe's Bakery.",
};

export default function CatalogPage() {
  const hero = photo("fruit-flower-cake", "Pastel con frutas y flores de Mary Joe's Bakery");
  return <main id="contenido">
    <header className="inner-hero catalog-hero"><div className="shell inner-hero-grid"><div className="inner-hero-copy"><Breadcrumbs items={[{ label: "Catálogo" }]} light /><span className="eyebrow"><span className="eyebrow-line" />EL UNIVERSO DULCE</span><h1>Una selección para <em>inspirar cada ocasión.</em></h1><p>Explora las fotografías reales de Mary Joe&apos;s Bakery. Cada imagen abre una historia distinta; consulta los detalles de la que te guste.</p><span className="hero-index">01 / CATÁLOGO</span></div><div className="inner-hero-photo"><Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(max-width: 800px) 100vw, 50vw" priority /></div></div></header>
    <CatalogExplorer products={products} categories={catalogCategories} />
  </main>;
}
