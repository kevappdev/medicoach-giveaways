import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Brand } from "@/components/Brand";
import { GiveawayForm } from "@/components/GiveawayForm";
import { getGiveawayBySlug } from "@/lib/giveaways";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const giveaway = await getGiveawayBySlug(slug);

  if (!giveaway) {
    return { title: "Gewinnspiel nicht gefunden" };
  }

  return {
    title: giveaway.title,
    description: giveaway.description ?? undefined,
  };
}

export default async function GiveawayPage({ params }: PageProps) {
  const { slug } = await params;
  const giveaway = await getGiveawayBySlug(slug);

  if (!giveaway) {
    notFound();
  }

  const hasHero = Boolean(giveaway.hero_image_url);

  return (
    <main className="relative flex min-h-screen flex-1 flex-col overflow-hidden">
      {hasHero ? (
        <div
          aria-hidden
          className="animate-fade-in absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(105deg, rgba(255,255,255,0.94) 0%, rgba(253,240,236,0.88) 45%, rgba(3,1,13,0.28) 100%), url(${giveaway.hero_image_url})`,
          }}
        />
      ) : null}

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-12 sm:px-10 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <section className="animate-fade-up max-w-xl">
            <Brand />
            <h1 className="font-display mt-8 text-4xl leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              {giveaway.title}
            </h1>
            {giveaway.description ? (
              <p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-muted sm:text-xl">
                {giveaway.description}
              </p>
            ) : null}
            {giveaway.prize_description ? (
              <p className="mt-6 inline-flex whitespace-pre-line rounded-full bg-surface px-4 py-2 text-sm font-semibold text-foreground">
                Zu gewinnen: {giveaway.prize_description}
              </p>
            ) : null}
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <GiveawayForm giveaway={giveaway} />
          </section>
        </div>
      </div>
    </main>
  );
}
