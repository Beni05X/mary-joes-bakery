"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site";

export function Hero() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const slide = heroSlides[active];

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => setActive(current => (current + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const changeSlide = (direction: number) => setActive(current => (current + direction + heroSlides.length) % heroSlides.length);

  return (
    <section className="hero" aria-roledescription="carrusel" aria-label="Presentación de Mary Joe's Bakery">
      <div className="hero-media">
        <AnimatePresence mode="wait">
          <motion.div key={slide.image.src} className="hero-image-wrap" initial={reducedMotion ? false : { opacity: 0, scale: 1.045 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.9 }}>
            <Image src={slide.image.src} alt={slide.image.alt} fill priority={active === 0} sizes="100vw" className="hero-image" />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero-shade" />
      <div className="shell hero-content" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reducedMotion ? 0 : 0.55 }}>
            <span className="hero-kicker"><span />{slide.eyebrow}</span>
            <h1>{slide.title}<br /><em>{slide.accent}</em></h1>
            <p>{slide.description}</p>
            <div className="hero-actions"><Link className="action-link action-link--light" href="/catalogo">Explorar catálogo <ArrowUpRight size={17} aria-hidden="true" /></Link><Link className="text-link text-link--light" href="/pasteles-personalizados">Pasteles personalizados <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="shell hero-bottom">
        <a href="#categorias" className="hero-scroll">DESLIZA PARA DESCUBRIR <ArrowDown size={17} aria-hidden="true" /></a>
        <div className="hero-controls"><span className="hero-count">0{active + 1} <span>/ 0{heroSlides.length}</span></span><button type="button" onClick={() => changeSlide(-1)} aria-label="Imagen anterior"><ChevronLeft size={19} /></button><button type="button" onClick={() => changeSlide(1)} aria-label="Imagen siguiente"><ChevronRight size={19} /></button></div>
      </div>
    </section>
  );
}
