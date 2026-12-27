"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { CartDrawer } from "@/components/cart-drawer"
import { LanguageSwitcher } from "@/components/language-switcher"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"

interface HeaderProps {
  dict: Dictionary
  locale: Locale
}

const INSTAGRAM_URL = "https://www.instagram.com/bamtaeforwomen/"
const WHATSAPP_URL = "https://wa.me/573045754727"

function getNav(locale: Locale) {
  const isEn = locale === "en"
  return {
    primary: [
      { label: isEn ? "New in" : "Novedades", href: "novedades" },
      { label: "Bodys", href: "bodys" },
      { label: isEn ? "Sets" : "Conjuntos", href: "conjuntos" },
      { label: isEn ? "Dresses" : "Vestidos", href: "vestidos" },
      { label: isEn ? "Tops" : "Blusas", href: "blusas" },
    ],
    secondary: [
      { label: isEn ? "Best sellers" : "Más vendidos", href: "mas-vendidos" },
      { label: isEn ? "Sale" : "Ofertas", href: "ofertas" },
      { label: isEn ? "About us" : "Sobre nosotros", href: "sobre-nosotros" },
      { label: "Blog", href: "blog" },
      { label: isEn ? "FAQ" : "Preguntas frecuentes", href: "faq" },
    ],
    menu: isEn ? "Menu" : "Menú",
    close: isEn ? "Close" : "Cerrar",
    shop: isEn ? "Shop" : "Tienda",
    contact: isEn ? "Personal advice on WhatsApp" : "Asesoría personalizada por WhatsApp",
  }
}

const ANNOUNCEMENTS: Record<Locale, string[]> = {
  es: [
    "Envío a toda Colombia · se cotiza según tu destino al comprar",
    "Paga contra entrega en Medellín",
    "Envío gratis en pedidos sobre $500.000",
    "Cambios fáciles en 8 días hábiles",
    "Diseñado y hecho en Medellín",
  ],
  en: [
    "Shipping across Colombia · quoted by destination at checkout",
    "Cash on delivery in Medellín",
    "Free shipping on orders over $500,000 COP",
    "Easy exchanges within 8 business days",
    "Designed and made in Medellín",
  ],
}

/**
 * Continuous ticker (like Flashy's top bar): all messages scroll right to left.
 * The list is rendered twice so the -50% loop is seamless; the copy is hidden from
 * screen readers. Pauses on hover; stops under prefers-reduced-motion (globals.css).
 */
export function AnnouncementBar({ locale = "es" }: { locale?: Locale }) {
  const messages = ANNOUNCEMENTS[locale]
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {messages.map((message) => (
        <li key={message} className="eyebrow flex shrink-0 items-center whitespace-nowrap text-[0.6875rem]">
          <span className="px-8">{message}</span>
          <span className="text-terracotta-light" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="marquee overflow-hidden bg-ink py-2.5 text-cream">
      <div className="marquee-track flex w-max" style={{ ["--marquee-duration" as string]: "38s" }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

const WORDMARK =
  "font-label text-[1.75rem] font-bold uppercase leading-none tracking-[-0.06em] md:text-[2rem]"

export function Header({ locale }: HeaderProps) {
  const nav = getNav(locale)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <AnnouncementBar locale={locale} />

      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          scrolled
            ? "bg-background/90 shadow-[0_1px_0_rgb(36_26_20/0.08)] backdrop-blur-md"
            : "bg-background"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between gap-6 px-5 md:px-10">
          <Link href={`/${locale}`} className={`${WORDMARK} text-ink`}>
            Bamtae
          </Link>

          <nav aria-label={nav.shop} className="hidden items-center gap-8 lg:flex">
            {nav.primary.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}/${link.href}`}
                className="eyebrow text-[0.75rem] text-ink transition-colors hover:text-terracotta"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 text-ink sm:gap-2">
            <LanguageSwitcher currentLocale={locale} />
            <CartDrawer />

            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger className="eyebrow ml-2 py-2 text-[0.8125rem] text-ink transition-colors hover:text-terracotta">
                {nav.menu}
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Content className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink text-cream data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-4 data-[state=closed]:animate-out data-[state=closed]:fade-out">
                  <Dialog.Title className="sr-only">{nav.menu}</Dialog.Title>
                  <Dialog.Description className="sr-only">BAMTAE</Dialog.Description>

                  <div className="mx-auto flex h-[4.5rem] w-full max-w-[1600px] shrink-0 items-center justify-between px-5 md:px-10">
                    <Link href={`/${locale}`} onClick={() => setOpen(false)} className={WORDMARK}>
                      Bamtae
                    </Link>
                    <Dialog.Close className="eyebrow inline-flex items-center gap-2 py-2 text-[0.8125rem] transition-colors hover:text-terracotta-light">
                      <X className="h-4 w-4" aria-hidden="true" />
                      {nav.close}
                    </Dialog.Close>
                  </div>

                  <div className="mx-auto grid w-full max-w-[1600px] flex-1 gap-14 px-5 pb-12 pt-8 md:px-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pb-16">
                    <nav aria-label={nav.shop}>
                      <p className="eyebrow mb-6 text-cream/50">{nav.shop}</p>
                      <ul className="space-y-1">
                        {nav.primary.map((link, i) => (
                          <li key={link.href}>
                            <Link
                              href={`/${locale}/${link.href}`}
                              onClick={() => setOpen(false)}
                              className="group flex items-baseline gap-5 py-1"
                            >
                              <span className="eyebrow w-7 text-[0.6875rem] text-cream/40">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="display text-[clamp(2.6rem,1.6rem+4vw,5.5rem)] transition-colors group-hover:italic group-hover:text-terracotta-light">
                                {link.label}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>

                    <div className="space-y-10">
                      <ul className="space-y-3">
                        {nav.secondary.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={`/${locale}/${link.href}`}
                              onClick={() => setOpen(false)}
                              className="eyebrow text-[0.875rem] text-cream/85 transition-colors hover:text-terracotta-light"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="space-y-4 border-t border-cream/15 pt-8">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-line text-terracotta-light"
                        >
                          {nav.contact} →
                        </a>
                        <p>
                          <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-light text-cream/70 transition-colors hover:text-cream"
                          >
                            Instagram · @bamtaeforwomen
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
    </>
  )
}
