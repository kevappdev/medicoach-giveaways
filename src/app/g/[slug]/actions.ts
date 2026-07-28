"use server";

import { createClient } from "@/lib/supabase/server";

export type RegisterState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "already_registered" }
  | { status: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function registerEntry(
  _prev: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const giveawayId = String(formData.get("giveawayId") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const newsletterConsent = formData.get("newsletterConsent") === "on";

  if (!giveawayId) {
    return { status: "error", message: "Gewinnspiel nicht gefunden." };
  }

  if (!EMAIL_RE.test(email)) {
    return {
      status: "error",
      message: "Bitte gib eine gültige E-Mail-Adresse ein.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("entries").insert({
    giveaway_id: giveawayId,
    email,
    newsletter_consent: newsletterConsent,
  });

  if (error) {
    if (error.code === "23505") {
      return { status: "already_registered" };
    }

    console.error("Entry insert failed:", error.message);
    return {
      status: "error",
      message:
        "Anmeldung fehlgeschlagen. Das Gewinnspiel ist möglicherweise nicht mehr aktiv.",
    };
  }

  return { status: "success" };
}
