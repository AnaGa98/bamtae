import Link from "next/link"
import type { Dictionary } from "@/lib/dictionaries"
import type { Locale } from "@/lib/i18n"

interface FooterProps {
  dict: Dictionary
  locale: Locale
}

const INSTAGRAM_URL = "https://www.instagram.com/bamtaeforwomen/"
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61588707071252"
const WHATSAPP_URL = "https://wa.me/573045754727"

export function Footer({ dict, locale }: FooterProps) {
  const isEn = locale === "en"
  const links = [
    { label: isEn ? "New in" : "Novedades", href: "novedades" },
    { label: "Bodys", href: "bodys" },
    { label: isEn ? "Sets" : "Conjuntos", href: "conjuntos" },
    { label: isEn ? "Dresses" : "Vestidos", href: "vestidos" },
    { label: isEn ? "Best sellers" : "Más vendidos", href: "mas-vendidos" },
    { label: dict.footer.about.ourStory, href: "sobre-nosotros" },
    { label: "Blog", href: "blog" },
    { label: dict.footer.help.faq, href: "faq" },
    { label: dict.footer.about.careers, href: "careers" },
  ]

  return (
    <footer className="bg-background text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-24 md:px-10 lg:pt-32">
        <Link
          href={`/${locale}`}
          className="block font-label text-[clamp(4.5rem,1rem+17vw,17rem)] font-bold uppercase leading-[0.8] tracking-[-0.07em]"
        >
          Bamtae
        </Link>
        <p className="eyebrow mt-4 text-terracotta">
          {isEn ? "Made in Medellín · Colombia" : "Hecho en Medellín · Colombia"}
        </p>

        <nav aria-label={isEn ? "Footer" : "Pie de página"} className="mt-14">
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${locale}/${link.href}`}
                  className="eyebrow text-[0.8125rem] transition-colors hover:text-terracotta"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-end">
          <div className="space-y-6">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line text-[0.95rem] text-terracotta"
            >
              {isEn ? "Write to us on WhatsApp" : "Escríbenos por WhatsApp"} →
            </a>
            <p className="max-w-md text-sm font-light leading-relaxed text-taupe">
              {dict.footer.tagline}
            </p>
          </div>
          <div className="flex gap-6 md:justify-end">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow text-[0.75rem] transition-colors hover:text-terracotta"
            >
              Instagram
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow text-[0.75rem] transition-colors hover:text-terracotta"
            >
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-ink/10 pt-6 text-xs font-light text-taupe">
          © {new Date().getFullYear()} BAMTAE. {dict.footer.copyright}
        </div>
      </div>
    </footer>
  )
}
