import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atelier Noir — Minimalist Luxury Apparel",
    template: "%s | Atelier Noir",
  },
  description:
    "Thoughtfully tailored essentials crafted from natural fibers in restrained, enduring silhouettes.",
  openGraph: {
    title: "Atelier Noir — Minimalist Luxury Apparel",
    description:
      "A restrained wardrobe of virgin wool outerwear, fine merino knitwear, and everyday cotton essentials.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
