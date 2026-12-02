import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CartProvider } from "@/lib/cart-context";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollAnimations } from "@/components/scroll-animations";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Bride’s Pride | Bridal Dresses on Rent",
  description:
    "Find the bridal look for your celebration at The Bride’s Pride. Explore bridal rental styles and plan a visit in Karachi.",
  applicationName: "The Bride’s Pride",
  openGraph: {
    title: "The Bride’s Pride | Bridal Dresses on Rent",
    description: "A considered edit of bridal looks for your wedding celebrations.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <ScrollAnimations>
            <SiteHeader />
            {children}
            <SiteFooter />
          </ScrollAnimations>
        </CartProvider>
      </body>
    </html>
  );
}
