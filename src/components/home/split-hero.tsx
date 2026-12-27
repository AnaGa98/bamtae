import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"
import { Emph } from "@/components/editorial/emph"
import type { HomeCopy } from "@/content/home"
import type { Locale } from "@/lib/i18n"

/** Main art is a transparent cut-out shown on the sand card; the overlay is a full photo. */
const HERO_MAIN = { src: "/images/home/hero-modelo.png", width: 338, height: 1059 }
const HERO_OVERLAY = "/images/home/moda-mujeres.jpeg"

interface SplitHeroProps {
  copy: HomeCopy["hero"]
  locale: Locale
}

export function SplitHero({ copy, locale }: SplitHeroProps) {
  return (
    <section className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-20 pt-8 md:px-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-16">
      <div className="hero-enter" style={{ ["--hero-delay" as string]: "60ms" }}>
        <p className="eyebrow mb-5 text-[0.6875rem] text-taupe lg:mb-8">{copy.eyebrow}</p>
        <h1 className="display text-[clamp(2.2rem,1.2rem+3.8vw,5rem)] text-ink">
          <Emph text={copy.title} />
        </h1>
        <p className="display mt-3 text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] italic text-terracotta">{copy.subtitle}</p>
        <p className="mt-4 max-w-md text-base font-light leading-relaxed text-taupe lg:mt-6 lg:text-[1.05rem]">{copy.lead}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-9">
          <Link
            href={`/${locale}/novedades`}
            className="group inline-flex h-14 items-center gap-4 rounded-full bg-ink pl-7 pr-2 text-cream transition-colors hover:bg-terracotta"
          >
            <span className="text-[0.95rem] font-medium">{copy.primary}</span>
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 transition-transform group-hover:rotate-45"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href={`/${locale}/mas-vendidos`}
            className="inline-flex h-14 items-center rounded-full border border-ink/20 px-7 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink"
          >
            {copy.secondary}
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-background px-4 py-2 text-sm">
            <span className="font-semibold text-ink">4.8</span>
            <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" aria-hidden="true" />
            <span className="text-taupe">{copy.ratingChip}</span>
          </span>
          <span className="inline-flex items-center rounded-full border border-ink/10 bg-background px-4 py-2 text-sm text-taupe">
            {copy.shippingChip}
          </span>
        </div>
      </div>

      <div className="hero-enter-right" style={{ ["--hero-delay" as string]: "160ms" }}>
        <div className="relative mx-auto max-w-[36rem] pb-10 pr-6 sm:pr-10">
          <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-[2rem] bg-sand shadow-[0_30px_60px_-30px_rgb(26_21_18/0.35)]">
            <span
              className="pointer-events-none absolute left-1/2 top-[18%] h-[70%] w-[80%] -translate-x-1/2 rounded-full bg-background/70 blur-3xl"
              aria-hidden="true"
            />
            <Image
              src={HERO_MAIN.src}
              alt={copy.imageAlt}
              width={HERO_MAIN.width}
              height={HERO_MAIN.height}
              priority
              sizes="(max-width: 1023px) 40vw, 14rem"
              className="hero-model-cutout relative h-[92%] w-auto"
            />
          </div>

          <div className="absolute bottom-0 right-0 w-[38%] overflow-hidden rounded-[1.5rem] border-[6px] border-background shadow-[0_20px_40px_-20px_rgb(26_21_18/0.45)]">
            <div className="relative aspect-[3/4]">
              <Image src={HERO_OVERLAY} alt={copy.overlayAlt} fill sizes="14rem" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
