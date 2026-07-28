import Image from "next/image";
import Link from "next/link";

type BrandProps = {
  href?: string;
  className?: string;
};

export function Brand({ href = "/", className = "" }: BrandProps) {
  const content = (
    <Image
      src="/logo.png"
      alt="TMSMediCoach"
      width={194}
      height={67}
      priority
      className={`h-10 w-auto sm:h-12 ${className}`}
    />
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-block transition-opacity hover:opacity-80"
      aria-label="TMSMediCoach Startseite"
    >
      {content}
    </Link>
  );
}
