"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { BakeryImage } from "@/types/content";

export interface LightboxImage extends BakeryImage { title?: string }

export function PhotoLightbox({ images, active, onChange, onClose }: { images: LightboxImage[]; active: number | null; onChange: (index: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const reducedMotion = useReducedMotion();
  const isOpen = active !== null;

  useEffect(() => { activeRef.current = active; }, [active]);

  useEffect(() => {
    if (!isOpen) return;
    const prior = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange(((activeRef.current ?? 0) - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") onChange(((activeRef.current ?? 0) + 1) % images.length);
      if (event.key === "Tab") {
        const buttons = Array.from(dialogRef.current?.querySelectorAll("button") ?? []);
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", onKey); prior?.focus(); };
  }, [isOpen, images.length, onChange, onClose]);

  const current = active === null ? null : images[active];
  return <AnimatePresence>{current && <motion.div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label={current.title ? `Fotografía de ${current.title}` : "Fotografía ampliada"} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .25 }} onClick={onClose}>
    <button ref={closeRef} className="lightbox-close" type="button" aria-label="Cerrar fotografía" onClick={onClose}><X size={23} /></button>
    {images.length > 1 && <button className="lightbox-arrow lightbox-arrow--prev" type="button" aria-label="Fotografía anterior" onClick={(event) => { event.stopPropagation(); onChange(((active ?? 0) - 1 + images.length) % images.length); }}><ChevronLeft size={26} /></button>}
    <motion.div key={current.src} className="lightbox-image" initial={reducedMotion ? false : { opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reducedMotion ? 0 : .3 }} onClick={(event) => event.stopPropagation()}><Image src={current.src} alt={current.alt} fill sizes="100vw" /></motion.div>
    {images.length > 1 && <button className="lightbox-arrow lightbox-arrow--next" type="button" aria-label="Fotografía siguiente" onClick={(event) => { event.stopPropagation(); onChange(((active ?? 0) + 1) % images.length); }}><ChevronRight size={26} /></button>}
    <div className="lightbox-caption"><span>{current.title ?? "Mary Joe's Bakery"}</span><span>{String((active ?? 0) + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span></div>
  </motion.div>}</AnimatePresence>;
}
