import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
// Fraunces (OFL), latin, soft corners fixed at 50 and weights 500–600: 66 KB instead of 120 KB.
// From fonts.googleapis.com/css2?family=Fraunces:opsz,SOFT,wght@9..144,50,500..600
const fraunces = localFont({
  src: "./fonts/fraunces-soft50.woff2",
  weight: "500 600",
  variable: "--font-display",
  adjustFontFallback: "Times New Roman",
});

export const metadata = {
  title: { default: "Pokédex", template: "%s | Pokédex" },
  description: "Browse the original 151 Pokémon.",
  openGraph: { siteName: "Pokédex", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body
        className={`${inter.className} min-h-screen text-stone-900 antialiased`}
      >
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
          {children}
        </main>
      </body>
    </html>
  );
}
