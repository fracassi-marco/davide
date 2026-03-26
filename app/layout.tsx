import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Davide Bresciani — Guida, Facilitatore, Viaggiatore",
  description:
    "Accompagno uomini e donne in viaggi trasformativi in bicicletta, cerchi di uomini e percorsi di crescita personale. Esplora il tuo potenziale attraverso il movimento, la natura e l'incontro autentico.",
  keywords: [
    "guida bicicletta",
    "cerchi di uomini",
    "crescita personale",
    "viaggi trasformativi",
    "maturità maschile",
    "facilitatore",
    "coaching",
    "Italia",
    "bici",
    "natura",
  ],
  authors: [{ name: "Davide Bresciani" }],
  creator: "Davide Bresciani",
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://davidebresciani.it",
    siteName: "Davide Bresciani",
    title: "Davide Bresciani — Guida, Facilitatore, Viaggiatore",
    description:
      "Viaggi in bicicletta, cerchi di uomini e percorsi di crescita personale. Trasforma il cammino in consapevolezza.",
    images: [
      {
        url: "https://picsum.photos/seed/davide-hero/1200/630",
        width: 1200,
        height: 630,
        alt: "Davide Bresciani - Guida e Facilitatore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Davide Bresciani — Guida, Facilitatore, Viaggiatore",
    description:
      "Viaggi in bicicletta, cerchi di uomini e percorsi di crescita personale.",
    images: ["https://picsum.photos/seed/davide-hero/1200/630"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://davidebresciani.it",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${lora.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
