import type { Metadata, Viewport } from "next"
import { Lexend_Deca, Playfair_Display, Syne } from "next/font/google"
import { headers } from "next/headers"
import { Analytics } from "@vercel/analytics/next"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { CartProvider } from "@/lib/cart-context"
import { JsonLd, getOrganizationJsonLd } from "@/lib/seo/json-ld"
import { SITE_URL } from "@/lib/seo/locale-metadata"
import { defaultLocale, locales, type Locale } from "@/lib/i18n"
import "./globals.css"

/** Body copy — light, airy grotesque. */
const lexend = Lexend_Deca({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-lexend",
})

/** Editorial display serif with italic accents. */
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
})

/** Uppercase labels, navigation and buttons. */
const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-syne",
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
