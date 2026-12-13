import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { cn } from "@/lib/utils";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = (process.env.NEXT_PUBLIC_APP_URL ?? "https://nailsyurany.com").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nails Yurany — Manicure, Uñas en Gel, Acrílico y Nail Art en Santiago Centro",
    template: "%s · Nails Yurany",
  },
  description:
    "Estudio de manicure, pedicure, uñas en gel, acrílico y nail art en Santiago Centro, a pasos de Metro U. de Chile. Revisa precios y reserva tu hora online 24/7.",
  keywords: [
    "manicure Santiago Centro",
    "uñas Santiago Centro",
    "manicure Metro U de Chile",
    "uñas en gel Santiago Centro",
    "uñas acrílicas Santiago Centro",
    "nail art Santiago Centro",
    "pedicure Santiago Centro",
    "esmaltado semipermanente Santiago",
    "Nails Yurany",
  ],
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
  verification: {
    google: "TfAeHcNxMtb36To4cLCTaOVawUfHA1aoQB25vEMSgEA",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: "Nails Yurany",
    title: "Nails Yurany — Manicure y Nail Art en Santiago Centro (Metro U. de Chile)",
    description:
      "Reserva tu cita de manicure, pedicure, gel, acrílico y nail art en Santiago Centro, a pasos de Metro U. de Chile. Agenda online 24/7.",
    // Sin esto, compartir el enlace no mostraba ninguna imagen.
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Nails Yurany — Estudio de uñas en Santiago Centro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nails Yurany — Manicure y Nail Art en Santiago Centro",
    description:
      "Reserva tu cita de manicure, pedicure, gel, acrílico y nail art en Santiago Centro (Metro U. de Chile). Agenda online 24/7.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#EDAAB5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  // Sin esto, env(safe-area-inset-*) devuelve 0 y la navegación inferior del
  // panel se mete debajo de la barra de inicio del iPhone.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-CL"
      className={cn("h-full", "antialiased", playfair.variable, inter.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="top-right" richColors closeButton duration={3500} />
      </body>
    </html>
  );
}
