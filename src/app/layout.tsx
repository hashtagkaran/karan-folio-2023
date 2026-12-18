import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/fx/Cursor";
import { Reveal } from "@/components/fx/Reveal";
import { profile } from "@/content";
import "./globals.css";

const body = Inter_Tight({ variable: "--font-body", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: "italic" });

export const metadata: Metadata = {
  metadataBase: new URL(`https://${profile.domain}`),
  title: { default: profile.seo.title, template: `%s · ${profile.name}` },
  description: profile.seo.description,
  openGraph: { title: profile.seo.title, description: profile.seo.description, url: "/", siteName: profile.handle },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${serif.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Turn on scroll animations before first paint, unless reduced motion is asked for. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-sans text-[17px] leading-relaxed">
        <Cursor />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
