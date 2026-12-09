import Image from "next/image";
import { featured } from "@/data/site";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturedSection() {
  return <section className="section section--ivory"><div className="shell">
    <Reveal><div className="section-intro section-intro--row"><SectionHeading eyebrow="Selección visual" title="Hechos para inspirarte." description="Una pequeña muestra del estilo y los sabores que imaginamos para tus momentos especiales." /><ActionLink href="/catalogo" variant="outline">Ver catálogo</ActionLink></div></Reveal>
    <div className="featured-grid">{featured.map((product, index) => <Reveal key={product.name} delay={index * 0.08}><article className="product-card"><div className="product-image image-zoom"><Image src={product.image.src} alt={product.image.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></div><div className="product-meta"><span>{product.category}</span><span>0{index + 1}</span></div><h3>{product.name}</h3></article></Reveal>)}</div>
    <p className="preview-note preview-note--bottom">Nombres descriptivos provisionales. Productos y disponibilidad sujetos a confirmación.</p>
  </div></section>;
}
