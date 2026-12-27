import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--font-display" });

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
