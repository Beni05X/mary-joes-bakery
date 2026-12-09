"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { BakeryProduct, CatalogCategory, CategoryId } from "@/types/catalog";
import { CatalogCard } from "@/components/ui/catalog-card";

const PAGE_SIZE = 12;
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function CatalogExplorer({ products, categories }: { products: BakeryProduct[]; categories: CatalogCategory[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const reducedMotion = useReducedMotion();
  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesQuery = !query.trim() || normalize(`${product.name} ${product.description} ${categories.find(item => item.id === product.category)?.label ?? ""}`).includes(normalize(query));
    return matchesCategory && matchesQuery;
  }), [products, categories, category, query]);
  const visible = filtered.slice(0, limit);
  const hasFilters = category !== "all" || query.trim().length > 0;
  const clear = () => { setQuery(""); setCategory("all"); setLimit(PAGE_SIZE); };

  return <section className="catalog-explorer section" aria-label="Explorar catálogo"><div className="shell">
    <div className="catalog-toolbar"><div className="catalog-toolbar-title"><SlidersHorizontal size={18} aria-hidden="true" /><span>Explora la selección</span></div><label className="catalog-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Buscar productos</span><input type="search" placeholder="Busca por nombre o categoría" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(PAGE_SIZE); }} /></label></div>
    <div className="filter-list" aria-label="Filtrar por categoría"><button type="button" className={category === "all" ? "is-active" : ""} aria-pressed={category === "all"} onClick={() => { setCategory("all"); setLimit(PAGE_SIZE); }}>Todos</button>{categories.map((item) => <button key={item.id} type="button" className={category === item.id ? "is-active" : ""} aria-pressed={category === item.id} onClick={() => { setCategory(item.id); setLimit(PAGE_SIZE); }}>{item.label}</button>)}</div>
    <div className="catalog-results-bar"><p aria-live="polite">{filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}{category !== "all" && <> · {categories.find(item => item.id === category)?.label}</>}</p>{hasFilters && <button type="button" onClick={clear}><X size={15} aria-hidden="true" /> Limpiar filtros</button>}</div>
    {category === "sugar-free" && <p className="catalog-disclaimer">La denominación “sin azúcar” proviene de los nombres de los archivos. Confirma directamente con la marca la formulación y cualquier necesidad alimentaria.</p>}
    {filtered.length ? <><motion.div layout={!reducedMotion} className="catalog-grid"><AnimatePresence mode="popLayout">{visible.map((product, index) => <motion.div key={product.id} layout={!reducedMotion} initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, scale: .97 }} transition={{ duration: reducedMotion ? 0 : .28 }}><CatalogCard product={product} index={index} /></motion.div>)}</AnimatePresence></motion.div>{visible.length < filtered.length && <div className="load-more"><button type="button" className="action-link action-link--outline" onClick={() => setLimit(current => current + PAGE_SIZE)}>Ver más productos <span>{visible.length} / {filtered.length}</span></button></div>}</> : <div className="empty-state"><Search size={28} strokeWidth={1.4} aria-hidden="true" /><h2>No encontramos coincidencias.</h2><p>Prueba otro término o explora todas las categorías.</p><button type="button" className="action-link action-link--outline" onClick={clear}>Ver todos los productos</button></div>}
  </div></section>;
}
