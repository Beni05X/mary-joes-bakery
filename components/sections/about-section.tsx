import Image from "next/image";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import { photo } from "@/data/photos";

export function AboutSection() {
  return <section className="section about-section"><div className="shell about-grid"><Reveal className="about-image-wrap"><div className="about-image"><Image src={photo("brownies-mini-pies", "Surtido de brownies y mini pies de Mary Joe's Bakery").src} alt="Surtido de brownies y mini pies de Mary Joe's Bakery" fill sizes="(max-width: 850px) 100vw, 45vw" /></div><span className="about-image-caption">EL PLACER DE LOS PEQUEÑOS DETALLES</span></Reveal><Reveal className="about-copy"><span className="eyebrow"><span className="eyebrow-line" />CONOCE LA MARCA</span><h2>Bienvenido al universo de <em>Mary Joe&apos;s Bakery.</em></h2><p>Un espacio dedicado a imaginar celebraciones con sabor, textura y belleza. En esta primera mirada reunimos inspiración para mostrar lo que una pieza de repostería puede aportar a un momento especial.</p><p>Conoce más sobre su propuesta a través de los pasteles y postres fotografiados por la marca.</p><ActionLink href="/nosotros" variant="outline">Conoce más</ActionLink></Reveal></div></section>;
}
