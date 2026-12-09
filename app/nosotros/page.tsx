import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ActionLink } from "@/components/ui/action-link";
import { ParallaxPhoto } from "@/components/ui/parallax-photo";
import { Reveal } from "@/components/ui/reveal";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce la expresión visual y la atención a los detalles presentes en la repostería de Mary Joe's Bakery.",
};

export default function AboutPage() {
  const hero = photo("fruit-flower-cake", "Pastel con flores y frutas de Mary Joe's Bakery");
  const detail = photo("brownies-mini-pies", "Detalle de brownies y mini pies de Mary Joe's Bakery");
  const celebration = photo("engaged-cake", "Pastel de compromiso de Mary Joe's Bakery");
  return <main id="contenido"><header className="about-page-hero"><div className="shell"><Breadcrumbs items={[{ label: "Nosotros" }]} /><div className="about-page-hero-grid"><div><span className="eyebrow"><span className="eyebrow-line" />MARY JOE&apos;S BAKERY</span><h1>Una forma de celebrar <em>con todos los sentidos.</em></h1><p>Una mirada a la repostería de la marca a través de aquello que mejor la representa hoy: sus creaciones.</p></div><div className="about-page-hero-image"><ParallaxPhoto image={hero} sizes="(max-width: 850px) 100vw, 50vw" /></div></div></div></header>
    <section className="section about-manifesto"><div className="shell about-manifesto-grid"><Reveal><span className="eyebrow"><span className="eyebrow-line" />NUESTRA MIRADA</span><span className="manifesto-number">01 / 03</span></Reveal><Reveal><h2>Hay momentos que merecen una pieza <em>hecha para recordarse.</em></h2><p>En las fotografías de Mary Joe&apos;s Bakery aparecen pasteles de celebración, postres para compartir y pequeños detalles decorativos. Cada imagen muestra una manera distinta de dar presencia a una ocasión.</p><p>Esta página reúne esa expresión visual mientras la historia institucional de la marca se confirma con sus responsables.</p></Reveal></div></section>
    <section className="about-editorial"><div className="about-editorial-photo"><Image src={detail.src} alt={detail.alt} width={detail.width} height={detail.height} sizes="(max-width: 850px) 100vw, 50vw" /></div><div className="about-editorial-copy"><Reveal><span className="eyebrow"><span className="eyebrow-line" />LA IMPORTANCIA DEL DETALLE</span><h2>El placer de mirar <em>un poco más cerca.</em></h2><p>Una textura, una decoración o la combinación de colores puede convertir un postre en el centro de la mesa. El portafolio de la marca invita a observar cada pieza con calma.</p><ActionLink href="/galeria" variant="light">Explorar la galería</ActionLink></Reveal></div></section>
    <section className="section about-celebration"><div className="shell about-celebration-grid"><Reveal><div><span className="eyebrow"><span className="eyebrow-line" />CELEBRACIONES</span><h2>Una idea distinta para <em>cada historia.</em></h2><p>Desde cumpleaños hasta compromisos y primeras comuniones, las fotografías muestran diseños creados para ocasiones muy diferentes. Si tienes una celebración en mente, la conversación empieza con tu idea.</p><Link href="/pasteles-personalizados" className="text-link">Descubre los pasteles personalizados <ArrowUpRight size={16} aria-hidden="true" /></Link></div></Reveal><Reveal className="about-celebration-photo"><Image src={celebration.src} alt={celebration.alt} width={celebration.width} height={celebration.height} sizes="(max-width: 850px) 100vw, 45vw" /></Reveal></div></section>
    <section className="about-page-cta"><div className="shell"><span className="eyebrow"><span className="eyebrow-line" />CONTINÚA EL RECORRIDO</span><h2>Descubre las fotografías detrás de cada antojo.</h2><ActionLink href="/catalogo" variant="light">Explorar catálogo</ActionLink></div></section>
  </main>;
}
