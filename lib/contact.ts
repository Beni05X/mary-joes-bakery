import { business } from "@/data/business";

export function createWhatsAppLink(message: string = business.whatsappMessage) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createEmailDraft(subject: string, body?: string) {
  const subjectParam = `subject=${encodeURIComponent(subject)}`;
  const bodyParam = body ? `&body=${encodeURIComponent(body)}` : "";
  return `${business.emailHref}?${subjectParam}${bodyParam}`;
}
