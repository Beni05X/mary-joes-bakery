import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ParallaxPhoto } from "@/components/ui/parallax-photo";
import { Reveal } from "@/components/ui/reveal";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { getProduct } from "@/data/catalog";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Pasteles personalizados",
  description: "Inspírate con diseños reales de pasteles de cumpleaños, baby shower, primera comunión y compromiso de Mary Joe's Bakery.",
};

const occasions = [
  { title: "Cumpleaños", text: "Diseños que reflejan la personalidad de cada celebración.", id: "birthday-cake-monos" },
  { title: "Baby shower", text: "Ideas para dar la bienvenida a una nueva historia.", id: "baby-shower-cake" },
  { title: "Primera comunión", text: "Detalles para una ocasión especial.", id: "primera-comunion" },
  { title: "Compromisos", text: "Una pieza pensada para un momento memorable.", id: "engaged-cake" },
];
const designIds = ["fruit-flower-cake", "heart-birthday-cake", "birthday-cake-green", "birthday-cake-music", "sleeping-beauty-cake", "birthday-cake-flowers", "birthday-cake-perrito", "birthday-cake-pink-brillos"];

export default function CustomCakesPage() {
  const hero = photo("engaged-cake", "Pastel de compromiso creado por Mary Joe's Bakery");
  return <main id="contenido">
    <header className="custom-page-hero"><div className="shell custom-page-hero-grid"><div className="custom-page-hero-copy"><Breadcrumbs items={[{ label: "Pasteles personalizados" }]} light /><span className="eyebrow"><span className="eyebrow-line" />TU CELEBRACIÓN, TU HISTORIA</span><h1>Un pastel que hable <em>de tu momento.</em></h1><p>Explora diseños realizados por Mary Joe&apos;s Bakery y reúne ideas para una propuesta hecha alrededor de tu celebración.</p><a href="#cotizar" className="action-link action-link--light">Preparar mi consulta <ArrowUpRight size={17} aria-hidden="true" /></a></div><div className="custom-page-hero-photo"><ParallaxPhoto image={hero} sizes="(max-width: 850px) 100vw, 50vw" /><span>UN DISEÑO · UNA HISTORIA</span></div></div></header>
    <section className="section custom-intro"><div className="shell custom-intro-grid"><Reveal><span className="eyebrow"><span className="eyebrow-line" />CADA DETALLE CUENTA</span><h2>La inspiración comienza con <em>tu idea.</em></h2></Reveal><Reveal><p>Los pasteles que ves aquí son trabajos fotografiados por la marca. Sirven como inspiración para conversar sobre una propuesta nueva; cada diseño y su disponibilidad deben confirmarse directamente con Mary Joe&apos;s Bakery.</p><Link href="/galeria" className="text-link">Explorar todas las fotografías <ArrowUpRight size={16} aria-hidden="true" /></Link></Reveal></div></section>
    <section className="section occasion-section"><div className="shell"><Reveal><div className="editorial-heading"><span className="eyebrow"><span className="eyebrow-line" />OCASIONES</span><h2>Momentos con nombre propio.</h2><p>Una selección de celebraciones representadas en el portafolio.</p></div></Reveal><div className="occasion-grid">{occasions.map((item, index) => { const image = photo(item.id, `Pastel para ${item.title.toLowerCase()} de Mary Joe's Bakery`); return <Reveal key={item.id} delay={index * .05}><article className="occasion-card"><div className="occasion-image"><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 25vw, 25vw" /></div><div className="occasion-card-copy"><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></div></article></Reveal>; })}</div></div></section>
    <section className="section design-section"><div className="shell"><Reveal><div className="editorial-heading editorial-heading--row"><div><span className="eyebrow"><span className="eyebrow-line" />PORTAFOLIO DE DISEÑOS</span><h2>Ideas que cobran forma.</h2></div><p>Fotografías de diseños anteriores. Cada nueva solicitud se consulta por separado.</p></div></Reveal><div className="design-grid">{designIds.map((id, index) => { const product = getProduct(id)!; return <Reveal key={id} className={`design-item design-item--${index + 1}`} delay={index * .04}><Link href={`/catalogo/${product.slug}`} aria-label={`Ver ${product.name}`}><Image src={product.image.src} alt={product.image.alt} width={product.image.width} height={product.image.height} sizes="(max-width: 600px) 50vw, 25vw" /><span>{product.name} <ArrowUpRight size={16} aria-hidden="true" /></span></Link></Reveal>; })}</div></div></section>
    <section className="section quote-process"><div className="shell"><Reveal><div className="editorial-heading"><span className="eyebrow"><span className="eyebrow-line" />CÓMO CONSULTAR</span><h2>De la inspiración a la conversación.</h2></div></Reveal><div className="process-grid"><Reveal><div><span>01</span><h3>Cuéntanos tu idea</h3><p>Reúne el tipo de evento, la fecha, una estimación de porciones y las referencias que quieras compartir.</p></div></Reveal><Reveal delay={.08}><div><span>02</span><h3>Revisa los detalles</h3><p>Usa el formulario para ordenar tu consulta y comprobar los datos antes de contactar a la marca.</p></div></Reveal><Reveal delay={.16}><div><span>03</span><h3>Conversa con la marca</h3><p>Abre un borrador de correo o comparte el resumen por Facebook. La marca confirmará opciones y cotización.</p></div></Reveal></div></div></section>
    <section id="cotizar" className="section quote-form-section"><div className="shell form-section-grid"><div className="form-section-copy"><span className="eyebrow"><span className="eyebrow-line" />TU PRÓXIMA CELEBRACIÓN</span><h2>Prepara tu <em>consulta.</em></h2><p>Este borrador te ayuda a organizar la información. Al terminar, revisa el resumen y abre un borrador de correo o compártelo tú mismo por Facebook.</p><div className="form-section-image"><Image src={photo("baby-shower-cake", "Pastel de baby shower de Mary Joe's Bakery").src} alt="Pastel de baby shower de Mary Joe's Bakery" fill sizes="(max-width: 850px) 100vw, 35vw" /></div></div><InquiryForm kind="quote" /></div></section>
  </main>;
}
