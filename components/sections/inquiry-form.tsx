"use client";

import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ClipboardCopy } from "lucide-react";
import { business } from "@/data/business";
import { createEmailDraft } from "@/lib/contact";

type FormKind = "quote" | "contact";
type Field = { id: string; label: string; type?: string; placeholder?: string; required?: boolean; minLength?: number; pattern?: string; options?: string[]; wide?: boolean };

const common: Field[] = [
  { id: "name", label: "Nombre", placeholder: "Tu nombre", required: true, minLength: 2 },
  { id: "email", label: "Correo electrónico", type: "email", placeholder: "tu@correo.com", required: true },
];

const quoteFields: Field[] = [
  common[0],
  { id: "phone", label: "Teléfono de contacto", type: "tel", placeholder: "Tu número", required: true, pattern: "[0-9+().\\s-]{8,20}" },
  common[1],
  { id: "event", label: "Tipo de evento", type: "select", required: true, options: ["Cumpleaños", "Baby shower", "Primera comunión", "Compromiso", "Otra celebración"] },
  { id: "date", label: "Fecha del evento", type: "date", required: true },
  { id: "portions", label: "Número estimado de porciones", type: "number", placeholder: "Ej. 20", required: true },
  { id: "design", label: "Cuéntanos tu idea", type: "textarea", placeholder: "Describe el diseño que tienes en mente, colores o referencias importantes.", required: true, minLength: 15, wide: true },
];

const contactFields: Field[] = [
  ...common,
  { id: "subject", label: "Motivo de tu consulta", type: "select", required: true, options: ["Información de productos", "Pastel personalizado", "Otra consulta"] },
  { id: "message", label: "Mensaje", type: "textarea", placeholder: "Cuéntanos en qué podemos ayudarte.", required: true, minLength: 15, wide: true },
];

export function InquiryForm({ kind }: { kind: FormKind }) {
  const fields = kind === "quote" ? quoteFields : contactFields;
  const [values, setValues] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const setValue = (id: string, value: string) => { setValues(current => ({ ...current, [id]: value })); setError(""); };
  const summary = fields.map(field => `${field.label}: ${values[field.id] ?? ""}`).join("\n");
  const emailSubject = kind === "quote" ? "Solicitud de cotización de pastel personalizado" : "Consulta para Mary Joe's Bakery";
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitted = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>;
    if (kind === "quote" && submitted.date) {
      const selected = new Date(`${submitted.date}T23:59:59`);
      if (selected.getTime() < Date.now()) { setError("Selecciona una fecha actual o futura para el evento."); return; }
    }
    setError("");
    setCopied(false);
    setValues(submitted);
    setReview(true);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(`Consulta para Mary Joe's Bakery\n\n${summary}`); setCopied(true); }
    catch { setError("No se pudo copiar automáticamente. Selecciona el resumen y cópialo manualmente."); }
  };

  return <div className="inquiry-form-wrap">
    {!review ? <form className="inquiry-form" onSubmit={onSubmit} noValidate={false}>
      <div className="inquiry-grid">{fields.map(field => <div key={field.id} className={`field${field.wide ? " field--wide" : ""}`}><label htmlFor={`${kind}-${field.id}`}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>{field.type === "textarea" ? <textarea id={`${kind}-${field.id}`} name={field.id} value={values[field.id] ?? ""} onChange={event => setValue(field.id, event.target.value)} placeholder={field.placeholder} required={field.required} minLength={field.minLength} rows={5} /> : field.type === "select" ? <select id={`${kind}-${field.id}`} name={field.id} value={values[field.id] ?? ""} onChange={event => setValue(field.id, event.target.value)} required={field.required}><option value="">Selecciona una opción</option>{field.options?.map(option => <option key={option} value={option}>{option}</option>)}</select> : <input id={`${kind}-${field.id}`} name={field.id} type={field.type ?? "text"} value={values[field.id] ?? ""} onChange={event => setValue(field.id, event.target.value)} placeholder={field.placeholder} required={field.required} minLength={field.minLength} pattern={field.pattern} min={field.type === "number" ? 1 : undefined} inputMode={field.type === "number" ? "numeric" : undefined} />}</div>)}</div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="form-privacy">Este formulario funciona solo como borrador local. No envía ni guarda tus datos. Podrás revisarlos y abrir un borrador de correo o copiar el resumen.</p>
      <button className="action-link action-link--solid" type="submit">Revisar mis datos <ArrowUpRight size={17} aria-hidden="true" /></button>
    </form> : <div className="review-panel" aria-live="polite"><span className="eyebrow"><span className="eyebrow-line" />REVISA TU MENSAJE</span><h3>Tu consulta está lista para revisar.</h3><p>Comprueba los datos antes de contactar a Mary Joe&apos;s Bakery. No se ha enviado ni almacenado nada.</p><dl>{fields.map(field => <div key={field.id}><dt>{field.label}</dt><dd>{values[field.id]}</dd></div>)}</dl>{error && <p className="form-error" role="alert">{error}</p>}<div className="review-actions"><button type="button" className="action-link action-link--outline" onClick={() => setReview(false)}><ArrowLeft size={17} aria-hidden="true" /> Editar datos</button><button type="button" className="action-link action-link--outline" onClick={copy}>{copied ? <Check size={17} aria-hidden="true" /> : <ClipboardCopy size={17} aria-hidden="true" />}{copied ? "Resumen copiado" : "Copiar resumen"}</button></div><a className="review-email action-link action-link--solid" href={createEmailDraft(emailSubject, summary)}>Abrir borrador en correo <ArrowUpRight size={17} aria-hidden="true" /></a><a className="review-facebook" href={business.facebookUrl} target="_blank" rel="noopener noreferrer">O visitar Facebook oficial <ArrowUpRight size={17} aria-hidden="true" /></a><p className="review-note">El borrador no envía el mensaje automáticamente. Tú decides si lo envías desde tu correo o compartes el resumen por Facebook.</p></div>}
  </div>;
}
