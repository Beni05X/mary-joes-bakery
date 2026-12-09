import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, PencilLine } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { business } from "@/data/business";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta a Mary Joe's Bakery por su página oficial de Facebook o prepara tu consulta desde el sitio.",
};

export default function ContactPage() {
  const hero = photo("chocolate-berries", "Pastel de chocolate y frutos rojos de Mary Joe's Bakery");
  return <main id="contenido"><header className="contact-page-hero"><div className="shell contact-hero-grid"><div><Breadcrumbs items={[{ label: "Contacto" }]} light /><span className="eyebrow"><span className="eyebrow-line" />CONVERSEMOS</span><h1>Las mejores ideas empiezan <em>con una conversación.</em></h1><p>Consulta por un producto, comparte una ocasión especial o cuéntanos qué tienes en mente.</p></div><div className="contact-hero-photo"><Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(max-width: 800px) 100vw, 45vw" priority /></div></div></header>
    <section className="section contact-methods"><div className="shell"><div className="contact-methods-head"><span className="eyebrow"><span className="eyebrow-line" />CANALES DISPONIBLES</span><h2>Elige cómo empezar.</h2><p>Por ahora, Facebook es el único canal de contacto confirmado por la marca.</p></div><div className="contact-method-grid"><a className="contact-method-card" href={business.facebookUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={26} strokeWidth={1.4} aria-hidden="true" /><span>CANAL OFICIAL</span><h3>Facebook</h3><p>Escribe directamente a la página oficial de Mary Joe&apos;s Bakery para consultar detalles y disponibilidad.</p><strong>Abrir Facebook <ArrowUpRight size={16} aria-hidden="true" /></strong></a><a className="contact-method-card" href="#mensaje"><PencilLine size={26} strokeWidth={1.4} aria-hidden="true" /><span>PREPARA TU MENSAJE</span><h3>Borrador de consulta</h3><p>Ordena tu pregunta, revisa los datos y copia el resumen antes de abrir Facebook.</p><strong>Ir al formulario <ArrowUpRight size={16} aria-hidden="true" /></strong></a></div></div></section>
    <section id="mensaje" className="section contact-form-section"><div className="shell form-section-grid"><div className="form-section-copy"><span className="eyebrow"><span className="eyebrow-line" />DÉJANOS TU IDEA</span><h2>Prepara tu <em>mensaje.</em></h2><p>El formulario no realiza envíos. Te permitirá revisar y copiar la consulta para compartirla por el canal oficial.</p><div className="contact-side-note"><span>¿Buscas un diseño para tu celebración?</span><Link href="/pasteles-personalizados">Ver pasteles personalizados <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div><InquiryForm kind="contact" /></div></section>
  </main>;
}
