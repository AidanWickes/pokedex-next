import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: { default: "Pokédex", template: "%s | Pokédex" },
  description: "Browse the original 151 Pokémon.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-gradient-to-r from-orange-300 to-rose-300 text-stone-900 antialiased`}
      >
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
          {children}
        </main>
      </body>
    </html>
  );
}
