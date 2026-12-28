import type { Lang } from "@/lib/i18n";
import { privacy } from "@/legal/en/privacy";
import { terms } from "@/legal/en/terms";
import type { LegalDoc, LegalId } from "@/legal/types";

/** To add a translation, write src/legal/ru/*.ts or src/legal/uz/*.ts and list it here. English fills in until then. */
const documents: { en: Record<LegalId, LegalDoc> } & Partial<Record<Lang, Record<LegalId, LegalDoc>>> = {
  en: { privacy, terms },
};

export function legalDoc(id: LegalId, lang: Lang): { doc: LegalDoc; docLang: Lang } {
  const translated = documents[lang];
  return translated ? { doc: translated[id], docLang: lang } : { doc: documents.en[id], docLang: "en" };
}
