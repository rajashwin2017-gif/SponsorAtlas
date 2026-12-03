import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import "./design-pages.css";
import { ToastProvider } from "@/components/ui/toast";
import { AuthSessionProvider } from "@/components/session-provider";
import { DevTierUnlock } from "@/components/dev-tier-unlock";
import { ChunkErrorRecovery } from "@/components/chunk-error-recovery";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
// Montserrat ExtraBold for headings and the wordmark.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sponsoratlas.app"),
  title: {
    default: "The Sponsor Finder · Find UK Employers That Actually Sponsor Visas",
    template: "%s · The Sponsor Finder",
  },
  description:
    "126,000+ UK Skilled Worker sponsors indexed with real hiring signals, CoS activity and salary compatibility. Stop applying blindly to weak sponsors.",
  keywords: [
    "UK visa sponsorship", "Skilled Worker visa", "sponsor licence", "Certificate of Sponsorship",
    "Health and Care visa", "UK jobs visa sponsorship",
  ],
  openGraph: {
    title: "The Sponsor Finder · UK Visa Sponsorship Intelligence",
    description: "Real hiring signals from 126,000+ UK sponsors. No more guessing.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body className={`${inter.variable} ${mono.variable} ${montserrat.variable} font-sans`}>
        {/* Dev-only: auto-unlock Pro+ for local testing. Never runs in production. */}
        {process.env.NODE_ENV !== "production" && <DevTierUnlock />}
        <ChunkErrorRecovery />
        <AuthSessionProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
