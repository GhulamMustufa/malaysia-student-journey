import type { Metadata } from "next";
import { Manrope, Noto_Nastaliq_Urdu, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/content";
import { Analytics } from "@vercel/analytics/next";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
});

const title = "Malaysia Student Journey — University to Student Pass, Made Simple";
const description =
  "A free interactive guide for international students: 8-step journey from choosing a university to the Malaysia Student Pass, with checklist, timeline and quiz in English, Urdu and Roman Urdu.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "Malaysia student visa process",
    "EMGS eVAL SEV",
    "Malaysia Student Pass",
    "study in Malaysia",
    "Malaysia student visa Pakistan",
    "MDAC",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Malaysia Student Journey",
    title,
    description,
    locale: "en_MY",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${nastaliq.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
