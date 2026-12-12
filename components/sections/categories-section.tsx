import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function CategoriesSection() {
  return <section id="categorias" className="section section--cream categories-section">
    <div className="shell">
      <Reveal><div className="section-intro"><SectionHeading eyebrow="Descubre nuestra inspiración" title="Un antojo para cada momento." description="Explora las ideas que dan forma al universo dulce de Mary Joe's Bakery." /><p className="preview-note">Consulta el catálogo para conocer las fotografías de la marca.</p></div></Reveal>
      <div className="category-grid">{categories.map((category, index) => <Reveal key={category.name} delay={index * 0.09}><article className="category-card"><div className="category-image image-zoom"><Image src={category.image.src} alt={category.image.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 46vw, 31vw" /></div><div className="category-copy"><span>0{index + 1} / CATEGORÍA</span><h3>{category.name}</h3><p>{category.description}</p><ArrowUpRight className="category-arrow" size={22} aria-hidden="true" /></div></article></Reveal>)}</div>
    </div>
  </section>;
}
