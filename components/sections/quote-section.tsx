import { facebookUrl } from "@/data/site";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";

export function QuoteSection() {
  return <section className="quote-section"><div className="shell quote-inner"><Reveal><span className="eyebrow"><span className="eyebrow-line" />HAGAMOS ALGO ESPECIAL</span><h2>Cuéntanos qué tienes <em>en mente.</em></h2><p>Tu próxima celebración comienza con una conversación. Escríbenos para consultar opciones y solicitar una cotización directamente a la marca.</p><ActionLink href={facebookUrl} external variant="light">Solicitar cotización</ActionLink></Reveal><div className="quote-decor" aria-hidden="true">M</div></div></section>;
}
