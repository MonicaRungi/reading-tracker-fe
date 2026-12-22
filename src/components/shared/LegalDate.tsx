import { siteConfig } from "@/lib/siteConfig";

/** Data di entrata in vigore di privacy e termini. */
export function LegalDate() {
  return siteConfig.legalDate ?? <mark>[da completare: data]</mark>;
}
