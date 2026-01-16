import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import { Providers } from "@/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "ShopHub - Your One-Stop Shop", template: "%s | ShopHub" },
  description: "Discover your perfect style with our curated collection of premium products.",
  keywords: ["ecommerce", "shopping", "fashion", "electronics", "accessories"],
  authors: [{ name: "ShopHub" }],
  creator: "ShopHub",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shophub.com",
    siteName: "ShopHub",
    title: "ShopHub - Your One-Stop Shop",
    description: "Discover your perfect style with our curated collection of premium products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShopHub - Your One-Stop Shop",
    description: "Discover your perfect style with our curated collection of premium products.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${hindSiliguri.variable}`}>
      <body className={plusJakartaSans.className}>
        <Providers>
          <Header />
          <main className="main-content">
            <div className="content-wrapper">{children}</div>
          </main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}