"use client";

import { useCallback, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Expand } from "lucide-react";
import type { CatalogCategory, CategoryId } from "@/types/catalog";
import type { BakeryImage } from "@/types/content";
import { PhotoLightbox } from "@/components/ui/photo-lightbox";

interface GalleryPhoto extends BakeryImage { id: string; category: CategoryId; title: string }

export function GalleryExplorer({ photos, categories }: { photos: GalleryPhoto[]; categories: CatalogCategory[] }) {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [active, setActive] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const filtered = useMemo(() => category === "all" ? photos : photos.filter(photo => photo.category === category), [photos, category]);
  const onClose = useCallback(() => setActive(null), []);
  const onChange = useCallback((index: number) => setActive(index), []);

  return <section className="gallery-explorer section"><div className="shell">
    <div className="gallery-filter-top"><div><span className="eyebrow"><span className="eyebrow-line" />EL PORTAFOLIO</span><h2>Detalles para mirar de cerca.</h2></div><span className="gallery-total" aria-live="polite">{String(filtered.length).padStart(2, "0")} fotografías</span></div>
    <div className="filter-list gallery-filters" aria-label="Filtrar fotografías"><button type="button" aria-pressed={category === "all"} className={category === "all" ? "is-active" : ""} onClick={() => setCategory("all")}>Todas</button>{categories.map(item => <button key={item.id} type="button" aria-pressed={category === item.id} className={category === item.id ? "is-active" : ""} onClick={() => setCategory(item.id)}>{item.label}</button>)}</div>
    <AnimatePresence mode="wait"><motion.div key={category} className="masonry-gallery" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .35 }}>{filtered.map((item, index) => <button type="button" className="masonry-item" key={item.id} onClick={() => setActive(index)} aria-label={`Ampliar ${item.title}`}><Image src={item.src} alt={item.alt} width={item.width ?? 900} height={item.height ?? 900} sizes="(max-width: 400px) 90vw, (max-width: 999px) 46vw, (max-width: 1299px) 30vw, (max-width: 1599px) 23vw, (max-width: 2249px) 18vw, 15vw" loading="lazy" /><span className="masonry-overlay"><span>{item.title}</span><Expand size={19} aria-hidden="true" /></span></button>)}</motion.div></AnimatePresence>
  </div><PhotoLightbox images={filtered} active={active} onChange={onChange} onClose={onClose} /></section>;
}
