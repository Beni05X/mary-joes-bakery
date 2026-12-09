import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items, light = false }: { items: Array<{ label: string; href?: string }>; light?: boolean }) {
  return <nav className={`breadcrumbs${light ? " breadcrumbs--light" : ""}`} aria-label="Ruta de navegación"><ol><li><Link href="/">Inicio</Link></li>{items.map((item) => <li key={item.label}><ChevronRight size={14} aria-hidden="true" />{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol></nav>;
}
