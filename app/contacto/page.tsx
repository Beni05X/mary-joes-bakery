import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { business } from "@/data/business";
import { photo } from "@/data/photos";
import { createWhatsAppLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta a Mary Joe's Bakery en San Pedro Garza García por WhatsApp, teléfono, correo o Facebook. Consulta la dirección y prepara tu mensaje.",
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
          <a className="contact-method-card" href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer"><svg className="contact-whatsapp-icon" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 2.667A13.33 13.33 0 0 0 4.44 22.64L2.67 29.33l6.84-1.79A13.33 13.33 0 1 0 16 2.667Zm0 24.27a11.1 11.1 0 0 1-5.65-1.55l-.4-.24-4.19 1.1 1.12-4.08-.27-.42A11.08 11.08 0 1 1 16 27.07Zm6.08-8.3c-.33-.17-1.97-.97-2.28-1.08-.3-.11-.53-.17-.75.17-.22.33-.86 1.08-1.05 1.3-.2.22-.39.25-.72.08-.34-.16-1.41-.52-2.68-1.65-.99-.88-1.66-1.97-1.85-2.3-.2-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.16-.2.22-.34.33-.56.11-.22.06-.41-.03-.58-.08-.17-.75-1.8-1.02-2.47-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.3.33-1.16 1.14-1.16 2.77s1.19 3.22 1.36 3.44c.16.22 2.35 3.59 5.69 5.03.79.34 1.41.55 1.9.7.79.25 1.52.22 2.09.13.64-.09 1.97-.8 2.25-1.58.28-.78.28-1.44.19-1.58-.08-.14-.3-.22-.63-.39Z" /></svg><span>MENSAJE DIRECTO</span><h3>WhatsApp</h3><p>Cuéntanos qué producto o pastel tienes en mente.</p><strong>Escribir por WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></strong></a>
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
