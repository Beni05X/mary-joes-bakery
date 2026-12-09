import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";
import { GalleryExplorer } from "@/components/sections/gallery-explorer";
import { catalogCategories, galleryPhotos } from "@/data/catalog";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Galería",
  description: "Explora 45 fotografías originales de pasteles y repostería de Mary Joe's Bakery en una galería editorial.",
};

export default function GalleryPage() {
  const lead = photo("fruit-flower-cake", "Pastel decorado con frutas y flores");
  const second = photo("brownies-mini-pies", "Surtido de brownies y mini pies");
  const third = photo("heart-birthday-cake", "Pastel de cumpleaños en forma de corazón");
  return <main id="contenido"><header className="gallery-page-hero"><div className="shell"><Breadcrumbs items={[{ label: "Galería" }]} light /><div className="gallery-page-title"><div><span className="eyebrow"><span className="eyebrow-line" />UNA MIRADA A MARY JOE&apos;S BAKERY</span><h1>El arte está <em>en los detalles.</em></h1></div><p>Colores, texturas y celebraciones capturados en 45 fotografías originales de la marca.</p></div><div className="gallery-hero-collage"><div><Image src={lead.src} alt={lead.alt} width={lead.width} height={lead.height} sizes="(max-width: 700px) 65vw, 35vw" priority /></div><div><Image src={second.src} alt={second.alt} width={second.width} height={second.height} sizes="(max-width: 700px) 35vw, 30vw" priority /></div><div><Image src={third.src} alt={third.alt} width={third.width} height={third.height} sizes="(max-width: 700px) 35vw, 30vw" priority /></div></div></div></header><Reveal><div className="gallery-statement shell"><span>01 — 45</span><p>Un archivo visual para inspirar ideas, descubrir estilos y mirar cada pieza de cerca.</p></div></Reveal><GalleryExplorer photos={galleryPhotos} categories={catalogCategories} /></main>;
}
