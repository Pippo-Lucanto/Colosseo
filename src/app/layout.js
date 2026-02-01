import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Bar Colosseo Rende | Pasticceria, Tavola Calda, Aperitivi",
  description: "Bar Colosseo Rende da 20 anni il punto di riferimento del quartiere universitario per colazione, pranzo e aperitivi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
