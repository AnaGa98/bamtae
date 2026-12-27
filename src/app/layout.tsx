import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { headers } from "next/headers"
import { Analytics } from "@vercel/analytics/next"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { CartProvider } from "@/lib/cart-context"
import { JsonLd, getOrganizationJsonLd } from "@/lib/seo/json-ld"
import { SITE_URL } from "@/lib/seo/locale-metadata"
import { defaultLocale, locales, type Locale } from "@/lib/i18n"
import "./globals.css"

/**
 * Fonts are self-hosted (Latin subset, variable woff2 from Google Fonts) so the
 * build never has to download them — Turbopack's Google Fonts fetch fails on Vercel.
 */
/** Body copy — light, airy grotesque. */
const lexend = localFont({
  src: "./fonts/lexend-deca-normal.woff2",
  weight: "300 500",
  style: "normal",
  variable: "--font-lexend",
  display: "swap",
})

/** Editorial display serif with italic accents. */
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
})

/** Uppercase labels, navigation and buttons. */
const syne = localFont({
  src: "./fonts/syne-normal.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-syne",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BAMTAE",
    template: "%s",
  },
  verification: {
    google: "zChZ62TvMHYKl0daxIgn9gDKVUKuUYCt_MxBAmQsfww",
  },
}

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
}

async function resolveHtmlLang(): Promise<Locale> {
  const headerStore = await headers()
  const fromHeader = headerStore.get("x-bamtae-locale")
  if (fromHeader && locales.includes(fromHeader as Locale)) {
    return fromHeader as Locale
  }
  return defaultLocale
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await resolveHtmlLang()

  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`${lexend.variable} ${playfair.variable} ${syne.variable} font-sans antialiased`}
      >
        <JsonLd id="organization-jsonld" data={getOrganizationJsonLd()} />
        <CartProvider>
          {children}
        </CartProvider>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
