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
      <body className={inter.className}>
        <div className="bg-gradient-to-r from-orange-300 to-rose-300">
          {children}
        </div>
      </body>
    </html>
  );
}
