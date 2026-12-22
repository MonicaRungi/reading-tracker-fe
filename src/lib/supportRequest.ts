export type SupportRequestKind = "report" | "account_deletion";
export type SendResult = "sent" | "limit" | "error";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** Invia un modulo alla Edge Function `support-request` (repo reading-tracker). */
export async function sendSupportRequest(
  kind: SupportRequestKind,
  fields: FormData,
): Promise<SendResult> {
  if (!SUPABASE_URL || !SUPABASE_KEY) return "error";
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/support-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY },
      body: JSON.stringify({ ...Object.fromEntries(fields), kind }),
    });
    if (response.ok) return "sent";
    return response.status === 429 ? "limit" : "error";
  } catch {
    return "error";
  }
}
