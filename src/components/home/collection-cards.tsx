import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Emph } from "@/components/editorial/emph"
import { ScrollReveal, REVEAL_STAGGER_MS } from "@/components/scroll-reveal"
import type { HomeCopy } from "@/content/home"
import type { Locale } from "@/lib/i18n"

const COVERS: Record<string, string> = {
  bodys: "/products/elite-vinotinto-1.jpg",
  conjuntos: "/products/conjunto-de-manga-beige-1.jpg",
  vestidos: "/products/luxe-rojo-1.jpg",
  blusas: "/products/olive-azul-1.jpg",
}

/** Rounded image cards with an arrow pill, as in the reference's "more tours" row. */
export function CollectionCards({ copy, locale }: { copy: HomeCopy["collections"]; locale: Locale }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <ScrollReveal className="mb-12">
          <p className="eyebrow mb-4 flex items-center gap-3 text-[0.6875rem] text-terracotta">
            <span className="h-px w-6 bg-terracotta" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="display text-[clamp(2.2rem,1.4rem+3vw,4rem)] text-ink">
            <Emph text={copy.title} />
          </h2>
        </ScrollReveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item, index) => (
            <li key={item.key}>
              <ScrollReveal delay={index * REVEAL_STAGGER_MS}>
                <Link
                  href={`/${locale}/${item.key}`}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 text-cream"
                >
                  <Image
                    src={COVERS[item.key] ?? "/placeholder.svg"}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="zoom-img -z-10 object-cover"
                  />
                  <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" aria-hidden="true" />
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="display text-[2rem] leading-none">{item.title}</h3>
                      <p className="mt-3 max-w-[16rem] text-sm font-light text-cream/85">{item.text}</p>
                    </div>
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracotta transition-transform group-hover:rotate-45"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
