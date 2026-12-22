import { siteConfig } from "@/lib/siteConfig";

/** Link all'email di supporto. */
export function SupportEmail() {
  const email = siteConfig.supportEmail;
  return email ? <a href={`mailto:${email}`}>{email}</a> : <mark>[da completare: email]</mark>;
}
