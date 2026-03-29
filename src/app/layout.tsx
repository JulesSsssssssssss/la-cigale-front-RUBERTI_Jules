import type { Metadata } from "next";
import { Noto_Serif, Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Cigale — Brasserie Art Nouveau, Nantes depuis 1895",
  description:
    "Découvrez La Cigale, joyau de l'Art Nouveau nantais classé Monument Historique depuis 1964. Brasserie gastronomique au cœur de la Place Graslin, Nantes. Réservez votre table.",
  keywords: ["La Cigale", "brasserie Nantes", "Art Nouveau", "restaurant Nantes", "Monument Historique", "fruits de mer"],
  openGraph: {
    title: "La Cigale — Brasserie Art Nouveau, Nantes",
    description:
      "Une institution nantaise au cœur de la place Graslin. Un voyage gastronomique à travers l'histoire de l'Art Nouveau.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${notoSerif.variable} ${notoSans.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="bg-background-light dark:bg-background-dark font-sans text-slate-900 dark:text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
