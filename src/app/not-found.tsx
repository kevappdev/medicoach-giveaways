import Link from "next/link";
import { Brand } from "@/components/Brand";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-16">
      <Brand />
      <h1 className="font-display mt-10 text-4xl text-foreground sm:text-5xl">
        Gewinnspiel nicht gefunden
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted">
        Dieses Gewinnspiel ist nicht verfügbar oder bereits beendet.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex w-fit rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-foreground transition hover:bg-[#e7c90b]"
      >
        ← Alle Gewinnspiele
      </Link>
    </main>
  );
}
