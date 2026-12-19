import type { Metadata } from "next";
import { Montserrat, Oswald, Tenor_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Newsletter from "./components/Newsletter";
import { WhatsAppIcon } from "./components/Icons";
import { site, waLink } from "./lib/content";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const tenor = Tenor_Sans({
  variable: "--font-tenor",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mariangisaavedra.com"),
  title: {
    default: `${site.name} — Host, Locutora, Imagen de Marcas y Coach de Oratoria`,
    template: `%s · ${site.name}`,
  },
  description:
    `Publicidad para marcas, formación en oratoria y conferencias en ${site.activeCountries.join(", ")}. Proyectos internacionales y formación online.`,
  keywords: [
    "Mariangi Saavedra",
    "host de eventos Venezuela",
    "locutora Barinas",
    "imagen de marca",
    "coach de oratoria",
    "conferencista Venezuela",
    "maestra de ceremonias",
    "capacitación empresarial oratoria",
    ...site.activeCountries,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_VE",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description:
      `Publicidad para tu marca y formación en comunicación en ${site.activeCountries.join(", ")} y online.`,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-VE"
      className={`${montserrat.variable} ${oswald.variable} ${tenor.variable} h-full antialiased`}
    >
      <body className="bg-paper text-ink flex min-h-full flex-col overflow-x-hidden">
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag() { dataLayer.push(arguments); }
            gtag('js', new Date());`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5S5GRKNZ"
          strategy="afterInteractive"
          async
        />
        <Nav />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Newsletter />
        <Footer />
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbeme por WhatsApp"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand-deep text-white shadow-lg ring-1 ring-white/30 transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </body>
    </html>
  );
}
