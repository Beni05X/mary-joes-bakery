"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { BakeryImage } from "@/types/content";

export function ParallaxPhoto({ image, className = "", sizes = "100vw" }: { image: BakeryImage; className?: string; sizes?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  return <div ref={ref} className={`parallax-photo ${className}`}><motion.div className="parallax-photo-inner" style={{ y: reducedMotion ? 0 : y }}><Image src={image.src} alt={image.alt} fill sizes={sizes} /></motion.div></div>;
}
