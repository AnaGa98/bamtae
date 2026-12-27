import Link from "next/link"
import type { HomeCopy } from "@/content/home"
import type { Locale } from "@/lib/i18n"

/** Plain-text store description with category links, placed above the footer (SEO). */
export function SeoText({ copy, locale }: { copy: HomeCopy["seo"]; locale: Locale }) {
  return (
    <section aria-labelledby="home-seo-title" className="border-t border-ink/10">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-16 md:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 id="home-seo-title" className="display text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)] text-ink">
          {copy.title}
        </h2>
        <div className="grid gap-4 text-[0.95rem] font-light leading-relaxed text-taupe">
          {copy.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
          <nav aria-label={copy.linksLabel} className="mt-2">
            <ul className="flex flex-wrap gap-2">
              {copy.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${locale}/${link.href}`}
                    className="inline-flex rounded-full border border-ink/15 px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  )
}
