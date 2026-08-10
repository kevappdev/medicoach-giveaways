import Link from "next/link";
import { Brand } from "@/components/Brand";
import { getActiveGiveaways } from "@/lib/giveaways";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const giveaways = await getActiveGiveaways();

  return (
    <main className="relative flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-10 sm:px-10 sm:py-16">
        <header className="animate-fade-up">
          <Brand />
          <h1 className="font-display mt-8 max-w-2xl text-4xl leading-[1.08] text-foreground sm:text-5xl">
            Aktuelle Gewinnspiele
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Sichere dir deinen Platz im Lostopf und bleib mit TMSMediCoach auf
            dem Weg ins Medizinstudium verbunden.
          </p>
        </header>

        <section className="mt-12 flex-1 sm:mt-16">
          {giveaways.length === 0 ? (
            <p className="animate-fade-up rounded-2xl bg-surface px-6 py-8 text-muted">
              Gerade läuft kein Gewinnspiel. Schau bald wieder vorbei.
            </p>
          ) : (
            <ul className="grid gap-4">
              {giveaways.map((giveaway) => (
                <li key={giveaway.id} className="animate-fade-up">
                  <Link
                    href={`/g/${giveaway.slug}`}
                    className="group flex flex-col gap-4 rounded-2xl border border-line bg-white px-6 py-7 transition hover:border-accent hover:bg-accent-soft sm:flex-row sm:items-end sm:justify-between sm:px-8"
                  >
                    <div className="max-w-2xl">
                      <h2 className="font-display text-2xl leading-tight text-foreground sm:text-3xl">
                        {giveaway.title}
                      </h2>
                      {giveaway.description ? (
                        <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-muted">
                          {giveaway.description}
                        </p>
                      ) : null}
                      {giveaway.prize_description ? (
                        <p className="mt-3 inline-flex whitespace-pre-line rounded-full bg-surface px-3 py-1 text-sm font-semibold text-foreground">
                          Gewinn: {giveaway.prize_description}
                        </p>
                      ) : null}
                    </div>
                    <span className="inline-flex shrink-0 items-center rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-foreground transition group-hover:bg-[#e7c90b]">
                      Teilnehmen →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} TMSMediCoach</span>
          <a
            href="https://tmsmedicoach.de"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground transition hover:text-accent-deep"
          >
            tmsmedicoach.de
          </a>
        </footer>
      </div>
    </main>
  );
}
