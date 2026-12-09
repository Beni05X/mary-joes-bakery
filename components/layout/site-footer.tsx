import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/data/business";
import { navigation } from "@/data/site";

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="shell footer-main">
      <div className="footer-brand">
        <Link href="/" className="wordmark wordmark--footer" aria-label="Mary Joe's Bakery, ir al inicio"><Image src="/images/bakery/logo-original.png" alt="" width={140} height={95} className="brand-logo" /></Link>
        <p>Repostería para celebrar momentos especiales. Descubre el portafolio y comparte tu idea con Mary Joe&apos;s Bakery.</p>
      </div>
      <div className="footer-column"><h2>Explora</h2>{navigation.slice(0, 3).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
      <div className="footer-column"><h2>Descubre</h2>{navigation.slice(3).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
      <div className="footer-column footer-contact">
        <h2>Contacto</h2>
        <address><a href={business.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">{business.address}</a></address>
        <a href={business.phoneHref}>{business.phone}</a>
        <a href={business.emailHref}>{business.email}</a>
        <a href={business.facebookUrl} target="_blank" rel="noopener noreferrer" className="footer-social">Facebook <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
    <div className="shell footer-bottom"><span>© {currentYear} Mary Joe&apos;s Bakery · Todos los derechos reservados</span><span>Fotografías originales · Consulta disponibilidad con la marca</span></div>
  </footer>;
}
