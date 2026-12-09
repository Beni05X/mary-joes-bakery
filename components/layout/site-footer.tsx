import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { facebookUrl, navigation } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <Link href="/" className="wordmark wordmark--footer" aria-label="Mary Joe's Bakery, ir al inicio"><Image src="/images/bakery/logo-original.png" alt="" width={140} height={95} className="brand-logo" /></Link>
          <p>Una celebración comienza con una buena idea. Inspírate y cuéntanos la tuya.</p>
        </div>
        <div className="footer-column"><h2>Explora</h2>{navigation.slice(0, 3).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
        <div className="footer-column"><h2>Descubre</h2>{navigation.slice(3).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
        <div className="footer-column"><h2>Conversemos</h2><a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="footer-social">Facebook <ArrowUpRight size={15} aria-hidden="true" /></a><p className="footer-note">Pedidos y detalles sujetos a confirmación directa con la marca.</p></div>
      </div>
      <div className="shell footer-bottom"><span>© Mary Joe&apos;s Bakery</span><span>Fotografías originales · Consulta disponibilidad con la marca</span></div>
    </footer>
  );
}
