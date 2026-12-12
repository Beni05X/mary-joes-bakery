import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CakeSlice } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CatalogCard } from "@/components/ui/catalog-card";
import { ProductPhotoViewer } from "@/components/sections/product-photo-viewer";
import { business } from "@/data/business";
import { getCategoryLabel, getProduct, getRelatedProducts, products } from "@/data/catalog";
import { createEmailDraft, createWhatsAppLink } from "@/lib/contact";

export function generateStaticParams() {
  return products.map(product => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? { title: product.name, description: product.description, openGraph: { images: [product.image.src] } }
    : { title: "Producto no encontrado", robots: { index: false } };
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const flavorNote = product.flavor.source === "filename"
    ? "Sugerencia tomada del nombre original de la fotografía. Confirma los sabores disponibles con la marca."
    : product.flavor.source === "visual"
      ? "Referencia visual pendiente de confirmar con la marca."
      : "Pregunta directamente por las opciones de sabor para este diseño.";

  return <>
    <div className="shell detail-breadcrumb"><Breadcrumbs items={[{ label: "Catálogo", href: "/catalogo" }, { label: product.name }]} /></div>
    <section className="shell product-detail">
      <ProductPhotoViewer name={product.name} image={product.image} additionalImages={product.additionalImages} />
      <div className="product-detail-copy">
        <span className="eyebrow"><span className="eyebrow-line" />{getCategoryLabel(product.category)}</span>
        <h1>{product.name}</h1>
        <div className="product-detail-rule" />
        <p>{product.description}</p>
        <div className="product-flavor">
          <CakeSlice size={23} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <span>{product.flavor.source === "unconfirmed" ? "SABOR" : "SABOR SUGERIDO"}</span>
            <strong>{product.flavor.label}</strong>
            <p>{flavorNote}</p>
          </div>
        </div>
        <p className="product-detail-note">{product.kind === "custom-design"
          ? "Fotografía de un diseño realizado. Es referencia para cotizar un proyecto nuevo; no indica disponibilidad inmediata."
          : "La fotografía muestra una referencia del producto. Confirma detalles y disponibilidad directamente con la marca."}</p>
        {product.category === "sugar-free" && <p className="product-detail-note">La identificación “sin azúcar” procede del nombre del archivo. Confirma la formulación directamente con la marca.</p>}
        <a className="action-link action-link--solid" href={createEmailDraft("Consulta sobre " + product.name)}>Solicitar información por correo <ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="detail-secondary-contact" href={createWhatsAppLink(`Hola, Mary Joe's Bakery. Me gustaría recibir información sobre ${product.name}.`)} target="_blank" rel="noopener noreferrer">O consultar por WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a className="detail-secondary-contact" href={business.facebookUrl} target="_blank" rel="noopener noreferrer">O escribir por Facebook <ArrowUpRight size={15} aria-hidden="true" /></a>
        <Link className="detail-back" href="/catalogo"><ArrowLeft size={16} aria-hidden="true" /> Regresar al catálogo</Link>
      </div>
    </section>
    {related.length > 0 && <section className="section related-section"><div className="shell"><div className="related-heading"><div><span className="eyebrow"><span className="eyebrow-line" />SIGUE EXPLORANDO</span><h2>También podría inspirarte.</h2></div><Link href="/catalogo" className="text-link">Ver todo el catálogo <ArrowUpRight size={16} aria-hidden="true" /></Link></div><div className="catalog-grid">{related.map((item, index) => <CatalogCard key={item.id} product={item} index={index} />)}</div></div></section>}
  </>;
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return <main id="contenido"><Suspense fallback={<div className="shell detail-loading" role="status">Cargando fotografía y detalles…</div>}><ProductContent params={params} /></Suspense></main>;
}
