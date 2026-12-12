import Image from "next/image";
import { gallery } from "@/data/site";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function GallerySection() {
  return <section className="section gallery-section"><div className="shell"><Reveal><div className="section-intro section-intro--row"><SectionHeading eyebrow="Galería" title="Una mirada para saborear." description="Texturas, colores y pequeños detalles que invitan a imaginar la próxima celebración." /><ActionLink href="/galeria" variant="outline">Ver galería</ActionLink></div></Reveal><div className="gallery-grid">{gallery.map((item, index) => <Reveal key={item.src} className={`gallery-item gallery-item--${index + 1}`} delay={index * 0.06}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1800px) 42vw, 48vw" /></Reveal>)}</div><p className="preview-note preview-note--bottom">Fotografías originales de Mary Joe&apos;s Bakery.</p></div></section>;
}
