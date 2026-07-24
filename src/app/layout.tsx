import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { AppProviders } from "./app-providers";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://urbaterra.ec",
  ),
  title: {
    default: "Urbaterra | Propiedades, crédito y construcción en Ecuador",
    template: "%s | Urbaterra",
  },
  description:
    "Explorá propiedades, oportunidades de inversión y soluciones de crédito y construcción en Ecuador con Urbaterra.",
  applicationName: "Urbaterra",
  authors: [{ name: "Grupo Urbaterra" }],
  creator: "Grupo Urbaterra",
  publisher: "Grupo Urbaterra",
  category: "real estate",
  keywords: [
    "propiedades en Ecuador",
    "casas en venta",
    "departamentos en venta",
    "inversión inmobiliaria",
    "crédito inmobiliario",
    "construcción en Ecuador",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "Urbaterra",
    title: "Urbaterra | Propiedades, crédito y construcción en Ecuador",
    description:
      "Un ecosistema para explorar vivienda, inversión y desarrollo inmobiliario en Ecuador.",
    url: "/",
    images: [
      {
        url: "/img/mountains.jpg",
        alt: "Paisaje ecuatoriano que representa el territorio Urbaterra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Urbaterra | Propiedades, crédito y construcción en Ecuador",
    description:
      "Explorá oportunidades inmobiliarias y soluciones para comprar, invertir o construir en Ecuador.",
    images: ["/img/mountains.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/img/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${manrope.variable} h-full`}>
      <body className="min-h-full bg-[var(--color-surface-base)] text-[var(--color-ink-primary)] antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
