import type { Metadata } from "next";
import { Open_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TMSMediCoach Gewinnspiele",
    template: "%s · TMSMediCoach",
  },
  description:
    "Melde dich für aktuelle TMSMediCoach Gewinnspiele an und sichere dir deinen Platz im Lostopf.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${openSans.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
