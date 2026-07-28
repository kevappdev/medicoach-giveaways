import type { Giveaway } from "@/types/database";

type FollowLinksProps = {
  giveaway: Pick<
    Giveaway,
    "whatsapp_url" | "instagram_url" | "website_url"
  >;
};

const links = [
  {
    key: "whatsapp_url" as const,
    label: "WhatsApp Community",
    hint: "Tritt der Community bei",
  },
  {
    key: "instagram_url" as const,
    label: "Instagram",
    hint: "Folge uns auf Instagram",
  },
  {
    key: "website_url" as const,
    label: "Website",
    hint: "Mehr über TMSMediCoach",
  },
];

export function FollowLinks({ giveaway }: FollowLinksProps) {
  const available = links.filter((link) => Boolean(giveaway[link.key]));

  if (available.length === 0) return null;

  return (
    <div className="animate-fade-up animate-delay-1 mt-8 space-y-3">
      <p className="text-sm font-semibold tracking-wide text-muted">
        Bleib verbunden
      </p>
      <ul className="flex flex-col gap-3">
        {available.map((link) => (
          <li key={link.key} className="animate-fade-up">
            <a
              href={giveaway[link.key]!}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3 transition hover:border-accent hover:bg-accent-soft"
            >
              <span>
                <span className="block font-semibold text-foreground">
                  {link.label}
                </span>
                <span className="text-sm text-muted">{link.hint}</span>
              </span>
              <span
                aria-hidden
                className="text-accent-deep transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
