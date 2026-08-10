"use client";

import { useActionState } from "react";
import {
  registerEntry,
  type RegisterState,
} from "@/app/g/[slug]/actions";
import { FollowLinks } from "@/components/FollowLinks";
import type { Giveaway } from "@/types/database";

type GiveawayFormProps = {
  giveaway: Giveaway;
};

const initialState: RegisterState = { status: "idle" };

export function GiveawayForm({ giveaway }: GiveawayFormProps) {
  const [state, formAction, pending] = useActionState(
    registerEntry,
    initialState,
  );

  const showSuccess =
    state.status === "success" || state.status === "already_registered";

  if (showSuccess) {
    return (
      <div className="animate-fade-up w-full max-w-md">
        <p className="text-sm font-semibold tracking-wide text-success">
          {state.status === "already_registered"
            ? "Bereits angemeldet"
            : "Erfolgreich angemeldet"}
        </p>
        <h2 className="font-display mt-3 text-3xl leading-tight text-foreground sm:text-4xl">
          {state.status === "already_registered"
            ? "Du bist schon im Lostopf."
            : "Du bist im Lostopf."}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {state.status === "already_registered"
            ? "Mit dieser E-Mail bist du für dieses Gewinnspiel bereits registriert. Schau gerne bei unseren Kanälen vorbei."
            : "Vielen Dank für deine Teilnahme. Wir melden uns bei dem Gewinner oder der Gewinnerin per E-Mail."}
        </p>
        <FollowLinks giveaway={giveaway} />
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="animate-fade-up animate-delay-1 w-full max-w-md space-y-5"
      noValidate
    >
      <input type="hidden" name="giveawayId" value={giveaway.id} />

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          E-Mail-Adresse
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@beispiel.de"
          className="w-full rounded-xl border border-line bg-white px-4 py-3.5 text-base text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
        <input
          type="checkbox"
          name="newsletterConsent"
          className="mt-1 size-4 accent-accent"
        />
        <span>
          Ja, ich möchte den TMSMediCoach-Newsletter erhalten und über Tipps,
          Angebote und Aktionen informiert werden. Die Einwilligung kann ich
          jederzeit widerrufen.
        </span>
      </label>

      {state.status === "error" ? (
        <p className="animate-fade-in text-sm text-danger" role="alert">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-foreground transition hover:bg-[#e7c90b] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Wird angemeldet…" : "Am Gewinnspiel teilnehmen"}
      </button>

      <p className="text-xs leading-relaxed text-muted">
        Mit der Teilnahme akzeptierst du die Teilnahmebedingungen. Deine Daten
        werden ausschließlich für dieses Gewinnspiel verarbeitet. Der Newsletter
        ist optional und unabhängig von der Teilnahme.
      </p>
    </form>
  );
}
