import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BakeryProduct } from "@/types/catalog";
import { getCategoryLabel } from "@/data/catalog";

export function CatalogCard({ product, index }: { product: BakeryProduct; index?: number }) {
  return <article className="catalog-card">
    <Link href={`/catalogo/${product.slug}`} className="catalog-card-image" aria-label={`Ver ${product.name}`}>
      <Image src={product.image.src} alt={product.image.alt} width={product.image.width ?? 1200} height={product.image.height ?? 1200} sizes="(max-width: 700px) 90vw, (max-width: 999px) 46vw, (max-width: 1599px) 30vw, (max-width: 2249px) 23vw, (max-width: 2999px) 18vw, 15vw" loading="lazy" />
      <span className="catalog-card-zoom"><ArrowUpRight size={18} aria-hidden="true" /></span>
    </Link>
    <div className="catalog-card-meta"><span>{getCategoryLabel(product.category)}</span>{index !== undefined && <span>{String(index + 1).padStart(2, "0")}</span>}</div>
    <h3><Link href={`/catalogo/${product.slug}`}>{product.name}</Link></h3>
    <p className="catalog-card-description">{product.description}</p>
    <Link href={`/catalogo/${product.slug}`} className="catalog-card-link">Conocer más <ArrowUpRight size={16} aria-hidden="true" /></Link>
  </article>;
}
