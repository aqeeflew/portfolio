import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/portfolio";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

const title = `${site.fullName} — Cybersecurity & Web`;

export const metadata: Metadata = {
  metadataBase: new URL("https://aqeef-portfolio.vercel.app"),
  title,
  description: site.tagline,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: site.tagline,
    siteName: `${site.name} — Portfolio`,
    locale: "en_MY",
  },
  twitter: { card: "summary_large_image", title, description: site.tagline },
};

export const viewport: Viewport = { themeColor: "#0b1020", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        {/* Hide the boot intro before first paint if it was already seen this session */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("boot-intro-seen")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.booted="1"}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`.boot-overlay{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
