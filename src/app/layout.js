import { Analytics } from "@vercel/analytics/next";
import { Inter, Lilita_One } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
// Chunky printed lettering for names and headings (DESIGN.md: Lilita One for print, Inter for reading).
const lilita = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export const metadata = {
  title: { default: "Pokédex", template: "%s | Pokédex" },
  description:
    "A Pokédex that adapts to the game you’re playing: matchups, where to catch, and moves.",
  openGraph: { siteName: "Pokédex", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={lilita.variable}>
      <body
        className={`${inter.className} min-h-screen text-board-deep antialiased`}
      >
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
          {children}
        </main>
        {/* Vercel's cookieless page views and Core Web Vitals; they only send on Vercel */}
        <Analytics />
      </body>
    </html>
  );
}
