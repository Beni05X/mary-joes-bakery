"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/site";

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const loaded = useRef(heroSlides.map(() => false));
  const requested = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const slide = heroSlides[active];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const interval = window.setInterval(() => setActive(current => {
      const next = (current + 1) % heroSlides.length;
      return loaded.current[next] ? next : current;
    }), 6500);
    return () => window.clearInterval(interval);
  }, [reducedMotion, paused]);

  const changeSlide = (direction: number) => {
    setPaused(true);
    const next = (active + direction + heroSlides.length) % heroSlides.length;
    if (loaded.current[next]) setActive(next);
    else requested.current = next;
  };

  return (
    <section className="hero" aria-roledescription="carrusel" aria-label="Presentación de Mary Joe's Bakery">
      <div className="hero-media">
        <motion.div className="hero-image-wrap" aria-hidden={active !== 0} initial={false} animate={{ scale: active === 0 && !reducedMotion ? 1.035 : 1 }} transition={{ duration: reducedMotion ? 0 : 7.2, ease: "linear" }}>
          <Image src={heroSlides[0].image.src} alt={heroSlides[0].image.alt} fill priority sizes="100vw" className="hero-image hero-image--1" onLoad={() => { loaded.current[0] = true; if (requested.current === 0) { setActive(0); requested.current = null; } }} />
        </motion.div>
        {heroSlides.slice(1).map((item, offset) => {
          const index = offset + 1;
          return <motion.div key={item.image.src} className="hero-image-wrap" aria-hidden={index !== active} initial={false} animate={{ opacity: index === active ? 1 : 0, scale: index === active && !reducedMotion ? 1.035 : 1 }} transition={{ opacity: { duration: reducedMotion ? 0 : .85 }, scale: { duration: reducedMotion ? 0 : 7.2, ease: "linear" } }} style={{ zIndex: 1 }}>
            <Image src={item.image.src} alt={item.image.alt} fill loading="eager" sizes="100vw" className={`hero-image hero-image--${index + 1}`} onLoad={() => { loaded.current[index] = true; if (requested.current === index) { setActive(index); requested.current = null; } }} />
          </motion.div>;
        })}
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
