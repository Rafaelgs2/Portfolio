import type { MetadataRoute } from "next";

import { CASE_PATH } from "@/content/case-portal";
import { SITE_URL as SITE } from "@/lib/site";

// As duas versões do site, cada uma apontando para a outra (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  const pt = `${SITE}/`;
  const en = `${SITE}/en`;
  const languages = { "pt-BR": pt, en, "x-default": pt };
  const casePt = `${SITE}${CASE_PATH}`;
  const caseEn = `${SITE}/en${CASE_PATH}`;
  const caseLanguages = { "pt-BR": casePt, en: caseEn, "x-default": casePt };
  return [
    { url: pt, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: en, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
    { url: casePt, changeFrequency: "monthly", priority: 0.8, alternates: { languages: caseLanguages } },
    { url: caseEn, changeFrequency: "monthly", priority: 0.7, alternates: { languages: caseLanguages } },
  ];
}
