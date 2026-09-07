import type { QuoteFormValues } from "@/lib/quote/schema";

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;

export function sanitizeQuoteInput(values: QuoteFormValues): QuoteFormValues {
  return {
    name: values.name.replace(CONTROL_CHARS, "").trim(),
    phone: values.phone.replace(CONTROL_CHARS, "").trim(),
    email: values.email.replace(CONTROL_CHARS, "").trim().toLowerCase(),
    projectType: values.projectType,
    budget: values.budget?.replace(CONTROL_CHARS, "").trim() || undefined,
    message: values.message.replace(CONTROL_CHARS, "").trim(),
    website: "",
  };
}
