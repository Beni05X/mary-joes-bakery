import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export default function NotFound() {
  return <main id="contenido" className="not-found-page"><div className="shell not-found-inner"><Breadcrumbs items={[{ label: "Página no encontrada" }]} /><div className="not-found-layout"><span aria-hidden="true" className="not-found-number">404</span><div><span className="eyebrow"><span className="eyebrow-line" />ESTA PÁGINA NO ESTÁ EN EL MENÚ</span><h1>Volvamos a encontrar <em>algo delicioso.</em></h1><p>La dirección que buscas no existe o cambió. Explora el catálogo o vuelve al inicio.</p><div className="not-found-actions"><Link href="/catalogo" className="action-link action-link--solid">Explorar catálogo <ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> Volver al inicio</Link></div></div></div></div></main>;
}
