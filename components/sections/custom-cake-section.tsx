import Image from "next/image";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import { photo } from "@/data/photos";

export function CustomCakeSection() {
  return <section className="custom-section"><div className="custom-photo"><Image src={photo("engaged-cake", "Pastel de compromiso de Mary Joe's Bakery").src} alt="Pastel de compromiso de Mary Joe's Bakery" fill sizes="(max-width: 850px) 100vw, 50vw" /></div><div className="custom-content"><Reveal><span className="eyebrow"><span className="eyebrow-line" />PARA TUS MOMENTOS ESPECIALES</span><h2>Tu idea merece un pastel <em>tan único como la ocasión.</em></h2><p>Desde el primer detalle hasta el último toque, cada celebración tiene su propia historia. Comparte tu inspiración directamente con Mary Joe&apos;s Bakery y pregunta por las opciones disponibles.</p><ActionLink href="/pasteles-personalizados" variant="light">Pasteles personalizados</ActionLink></Reveal><span className="custom-ornament" aria-hidden="true">MJ</span></div></section>;
}
