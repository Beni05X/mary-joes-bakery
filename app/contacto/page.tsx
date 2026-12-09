import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { business } from "@/data/business";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta a Mary Joe's Bakery en San Pedro Garza García por teléfono, correo o Facebook. Consulta la dirección y prepara tu mensaje.",
};

export default function ContactPage() {
  const hero = photo("chocolate-berries", "Pastel de chocolate y frutos rojos de Mary Joe's Bakery");

  return <main id="contenido">
    <header className="contact-page-hero">
      <div className="shell contact-hero-grid">
        <div>
          <Breadcrumbs items={[{ label: "Contacto" }]} light />
          <span className="eyebrow"><span className="eyebrow-line" />CONVERSEMOS</span>
          <h1>Las mejores ideas empiezan <em>con una conversación.</em></h1>
          <p>Consulta por un producto, comparte una ocasión especial o cuéntanos qué tienes en mente.</p>
        </div>
        <div className="contact-hero-photo"><Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} sizes="(max-width: 800px) 100vw, 45vw" priority /></div>
      </div>
    </header>
    <section className="section contact-methods">
      <div className="shell">
        <div className="contact-methods-head"><span className="eyebrow"><span className="eyebrow-line" />CANALES DISPONIBLES</span><h2>Elige cómo empezar.</h2><p>Estamos a una llamada, un correo o un mensaje de distancia.</p></div>
        <div className="contact-method-grid">
          <a className="contact-method-card" href={business.phoneHref}><Phone size={26} strokeWidth={1.4} aria-hidden="true" /><span>CELULAR</span><h3>{business.phone}</h3><p>Consulta directamente con Mary Joe&apos;s Bakery por teléfono.</p><strong>Llamar <ArrowUpRight size={16} aria-hidden="true" /></strong></a>
          <a className="contact-method-card" href={business.emailHref}><Mail size={26} strokeWidth={1.4} aria-hidden="true" /><span>CORREO ELECTRÓNICO</span><h3>{business.email}</h3><p>Escríbenos para solicitar información sobre productos o celebraciones.</p><strong>Enviar correo <ArrowUpRight size={16} aria-hidden="true" /></strong></a>
          <a className="contact-method-card" href={business.facebookUrl} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={26} strokeWidth={1.4} aria-hidden="true" /><span>RED SOCIAL OFICIAL</span><h3>Facebook</h3><p>Visita la página oficial para conversar con la marca.</p><strong>Visitar Facebook <ArrowUpRight size={16} aria-hidden="true" /></strong></a>
        </div>
      </div>
    </section>
    <section className="contact-location-section">
      <div className="shell contact-location-grid">
        <div><span className="eyebrow"><span className="eyebrow-line" />DÓNDE ENCONTRARNOS</span><h2>Encuéntranos en <em>San Pedro.</em></h2><p>{business.address}</p></div>
        <div className="contact-location-aside"><MapPin size={32} strokeWidth={1.3} aria-hidden="true" /><span>ÁREA DE SERVICIO</span><p>{business.serviceArea}</p><a className="action-link action-link--light" href={business.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar <ArrowUpRight size={17} aria-hidden="true" /></a><small>Google Maps buscará la dirección proporcionada por la marca.</small></div>
      </div>
    </section>
    <section id="mensaje" className="section contact-form-section">
      <div className="shell form-section-grid">
        <div className="form-section-copy"><span className="eyebrow"><span className="eyebrow-line" />DÉJANOS TU IDEA</span><h2>Prepara tu <em>mensaje.</em></h2><p>Revisa tu consulta y abre un borrador de correo. El formulario no envía ni guarda tus datos.</p><div className="contact-side-note"><span>¿Buscas un diseño para tu celebración?</span><Link href="/pasteles-personalizados">Ver pasteles personalizados <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div>
        <InquiryForm kind="contact" />
      </div>
    </section>
  </main>;
}
