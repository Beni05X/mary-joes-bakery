import { business } from "@/data/business";

export function createEmailDraft(subject: string, body?: string) {
  const subjectParam = `subject=${encodeURIComponent(subject)}`;
  const bodyParam = body ? `&body=${encodeURIComponent(body)}` : "";
  return `${business.emailHref}?${subjectParam}${bodyParam}`;
}
