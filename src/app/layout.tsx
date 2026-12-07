import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/latin-400.css";
import "@fontsource/fraunces/latin-400-italic.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-600-italic.css";
import "@fontsource/fraunces/latin-700.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "./globals.css";
import { SITE_URL, brand, flags, palette } from "@/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { products } from "@/data/products";
import { productImageMap } from "@/lib/images";
import { PreviewRibbon } from "@/components/PreviewRibbon";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { orgLd, websiteLd, ogUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${brand.name}: ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
  robots: flags.noindex ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    siteName: brand.name,
    type: "website",
    locale: "en_GB",
    images: [{ url: ogUrl(brand.tagline), width: 1200, height: 630, alt: `${brand.name}: ${brand.tagline}` }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: palette.teal,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer imageMap={productImageMap(products)} />
        </CartProvider>
        <PreviewRibbon />
        <JsonLd data={orgLd()} />
        <JsonLd data={websiteLd()} />
        <Analytics />
      </body>
    </html>
  );
}
