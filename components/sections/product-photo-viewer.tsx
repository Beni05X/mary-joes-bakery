"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import type { BakeryImage } from "@/types/content";
import { PhotoLightbox } from "@/components/ui/photo-lightbox";

export function ProductPhotoViewer({ name, image, additionalImages }: { name: string; image: BakeryImage; additionalImages: BakeryImage[] }) {
  const images = [{ ...image, title: name }, ...additionalImages.map(item => ({ ...item, title: name }))];
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const onClose = useCallback(() => setLightbox(null), []);
  const onChange = useCallback((index: number) => { setLightbox(index); setSelected(index); }, []);

  return <div className="product-viewer"><button type="button" className="product-viewer-main" onClick={() => setLightbox(selected)} aria-label={`Ampliar fotografía de ${name}`}><Image src={images[selected].src} alt={images[selected].alt} width={images[selected].width ?? 1200} height={images[selected].height ?? 1200} sizes="(max-width: 700px) 90vw, (max-width: 900px) 80vw, 43vw" priority /><span><Expand size={17} aria-hidden="true" /> Ampliar fotografía</span></button>{images.length > 1 && <div className="product-thumbs">{images.map((item, index) => <button type="button" key={item.src} onClick={() => setSelected(index)} className={selected === index ? "is-selected" : ""} aria-label={`Ver fotografía ${index + 1} de ${name}`}><Image src={item.src} alt="" width={120} height={120} sizes="120px" /></button>)}</div>}<PhotoLightbox images={images} active={lightbox} onChange={onChange} onClose={onClose} /></div>;
}
