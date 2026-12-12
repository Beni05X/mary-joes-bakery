import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFloatingButton } from "@/components/layout/whatsapp-floating-button";
import "./globals.css";
import "./inner-pages.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Mary Joe's Bakery | Repostería artesanal", template: "%s | Mary Joe's Bakery" },
  description:
    "Descubre la propuesta de repostería artesanal de Mary Joe's Bakery. Inspírate con nuestros pasteles y consulta opciones para tus celebraciones.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Mary Joe's Bakery | Repostería artesanal",
    description: "Repostería artesanal para momentos que merecen recordarse.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
