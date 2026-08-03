import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CartDrawer } from "@/components/storefront/CartDrawer";

const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontDisplay = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  title: "Crown & Brim | Luxury Headwear",
  description: "Ultra-premium editorial e-commerce for luxury caps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontDisplay.variable} h-full antialiased bg-obsidian text-gallery`}>
      <body className="min-h-full flex flex-col selection:bg-gold selection:text-obsidian">
        <Providers>
          <CustomCursor />
          <CartDrawer />
          <main className="flex-grow">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
