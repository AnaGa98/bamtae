import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Emph } from "@/components/editorial/emph"
import { ProductTile } from "@/components/editorial/product-tile"
import { Rail } from "@/components/product/rail"
import { ScrollReveal } from "@/components/scroll-reveal"
import { withName, type ProductCopy } from "@/content/product"
import type { EditorialProduct } from "@/lib/editorial-products"

const WHATSAPP_URL = "https://wa.me/573045754727"

/** Eyebrow with a short leading rule, as in the reference. */
function Kicker({ children }: { children: string }) {
  return (
    <p className="eyebrow mb-4 flex items-center gap-3 text-[0.6875rem] text-terracotta">
      <span className="h-px w-6 bg-terracotta" aria-hidden="true" />
      {children}
    </p>
  )
}

function Heading({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`display text-[clamp(2.2rem,1.4rem+3vw,4rem)] text-ink ${className}`.trim()}>
      <Emph text={text} />
    </h2>
  )
}

const SHELL = "mx-auto max-w-[1400px] px-5 md:px-10"

/* ------------------------------------------------------------------ */

export type GlanceCell = { label: string; value: string }

/** Sand band with a rounded fact card (the reference's "at a glance"). */
export function GlanceCard({ eyebrow, title, cells }: { eyebrow: string; title: string; cells: GlanceCell[] }) {
  return (
    <section className="bg-sand py-20 lg:py-24">
      <div className={SHELL}>
        <ScrollReveal>
          <Kicker>{eyebrow}</Kicker>
          <Heading text={title} />
        </ScrollReveal>
        <ScrollReveal delay={120}>
          <dl className="mt-10 grid overflow-hidden rounded-[1.75rem] bg-background shadow-[0_24px_50px_-30px_rgb(26_21_18/0.25)] sm:grid-cols-2 lg:grid-cols-5">
            {cells.map((cell) => (
              <div key={cell.label} className="border-b border-ink/10 p-7 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <dt className="eyebrow text-[0.625rem] text-taupe">{cell.label}</dt>
                <dd className="display mt-4 text-[1.35rem] leading-snug text-ink">{cell.value}</dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function Glance({
  copy,
  name,
  categoryName,
  colors,
}: {
  copy: ProductCopy["glance"]
  name: string
  categoryName: string
  colors: string[]
}) {
  return (
    <GlanceCard
      eyebrow={copy.eyebrow}
      title={withName(copy.title, name)}
      cells={[
        { label: copy.category, value: categoryName },
        { label: copy.colors, value: colors.length > 0 ? colors.join(", ") : "—" },
        { label: copy.size, value: copy.sizeValue },
        { label: copy.shipping, value: copy.shippingValue },
        { label: copy.exchanges, value: copy.exchangesValue },
      ]}
    />
  )
}

/* ------------------------------------------------------------------ */

export function Highlights({
  copy,
  image,
  images,
  prev,
  next,
}: {
  copy: ProductCopy["highlights"]
  /** Single photo shown on the third card. */
  image?: string | null
  /** One photo per card (by index); overrides `image`. */
  images?: (string | null)[]
  prev: string
  next: string
}) {
  return (
    <section className="py-20 lg:py-28">
      <div className={SHELL}>
        <ScrollReveal className="mb-12">
          <Kicker>{copy.eyebrow}</Kicker>
          <Heading text={copy.title} className="max-w-xl" />
        </ScrollReveal>
        <Rail itemClassName="w-[78vw] sm:w-[22rem]" prevLabel={prev} nextLabel={next}>
          {copy.items.map((item, i) => {
            const number = String(i + 1).padStart(2, "0")
            const photo = images ? images[i] : i === 2 ? image : null
            if (photo) {
              return (
                <article key={item.title} className="relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 text-cream">
                  <Image src={photo} alt="" fill sizes="(max-width: 639px) 78vw, 22rem" className="-z-10 object-cover" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                  <span className="eyebrow absolute left-7 top-7 text-[0.6875rem]">{number}</span>
                  <h3 className="display text-[1.75rem] leading-tight">{item.title}</h3>
                  <p className="mt-2 text-sm font-light text-cream/85">{item.text}</p>
                </article>
              )
            }
            const accent = i === 0
            return (
              <article
                key={item.title}
                className={`flex aspect-[4/5] flex-col justify-between rounded-[1.75rem] p-7 ${
                  accent ? "bg-terracotta text-cream" : "border border-ink/10 bg-sand text-ink"
                }`}
              >
                <span className={`eyebrow text-[0.6875rem] ${accent ? "text-cream/80" : "text-terracotta"}`}>{number}</span>
                <div>
                  <h3 className="display text-[1.75rem] leading-tight">{item.title}</h3>
                  <p className={`mt-2 text-sm font-light ${accent ? "text-cream/85" : "text-taupe"}`}>{item.text}</p>
                </div>
              </article>
            )
          })}
        </Rail>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function Steps({ copy, prev, next }: { copy: ProductCopy["steps"]; prev: string; next: string }) {
  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className={SHELL}>
        <ScrollReveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>{copy.eyebrow}</Kicker>
            <Heading text={copy.title} />
          </div>
          <p className="text-sm font-light text-taupe">{copy.aside}</p>
        </ScrollReveal>
        <Rail itemClassName="w-[78vw] sm:w-[20rem]" prevLabel={prev} nextLabel={next} showCounter>
          {copy.items.map((item, i) => (
            <article key={item.title} className="h-full overflow-hidden rounded-[1.75rem] bg-background">
              <div className="relative h-28 overflow-hidden bg-terracotta px-7 pt-6">
                <span className="display relative z-10 text-[3rem] leading-none text-cream">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-cream/15"
                  aria-hidden="true"
                />
              </div>
              <div className="p-7">
                <h3 className="display text-[1.4rem] text-ink">{item.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-taupe">{item.text}</p>
              </div>
            </article>
          ))}
        </Rail>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

/** Two-column long-form block: heading left, text right, then numbered tips. */
export function AboutBlock({
  title,
  lead,
  body,
  tags = [],
  tipsTitle,
  tips = [],
  cta,
}: {
  title: string
  lead: string
  body: string[]
  tags?: string[]
  tipsTitle?: string
  tips?: string[]
  cta?: { href: string; label: string }
}) {
  return (
    <section className="py-20 lg:py-28">
      <div className={`${SHELL} divide-y divide-ink/10`}>
        <div className="grid gap-8 pb-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <ScrollReveal>
            <Heading text={title} />
          </ScrollReveal>
          <ScrollReveal delay={120} className="space-y-5 text-[1.05rem] font-light leading-relaxed text-taupe">
            <p className="text-ink">{lead}</p>
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {cta ? (
              <a href={cta.href} className="link-line text-terracotta">
                {cta.label} →
              </a>
            ) : null}
            {tags.length > 0 ? (
              <ul className="flex flex-wrap gap-2 pt-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-ink/15 px-4 py-1.5 text-xs capitalize text-ink">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </ScrollReveal>
        </div>

        {tipsTitle && tips.length > 0 ? (
        <div className="grid gap-8 pt-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <ScrollReveal>
            <Heading text={tipsTitle} />
          </ScrollReveal>
          <ol className="space-y-3">
            {tips.map((tip, i) => (
              <li key={tip}>
                <ScrollReveal
                  delay={i * 100}
                  className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-background p-5"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terracotta text-xs font-semibold text-cream">
                    {i + 1}
                  </span>
                  <p className="text-[0.95rem] font-light leading-relaxed text-ink">{tip}</p>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
        ) : null}
      </div>
    </section>
  )
}

export function About({
  copy,
  name,
  description,
  tags,
}: {
  copy: ProductCopy["about"]
  name: string
  description: string
  tags: string[]
}) {
  return (
    <AboutBlock
      title={withName(copy.title, name)}
      lead={description}
      body={[copy.brand]}
      tags={tags}
      tipsTitle={copy.tipsTitle}
      tips={copy.tips}
    />
  )
}

/* ------------------------------------------------------------------ */

/** Rounded bento grid: one large tile plus four small ones. */
export function PhotoBento({ title, alt, images, action }: { title: string; alt: string; images: string[]; action?: { href: string; label: string } }) {
  if (images.length < 2) return null
  const shown = images.slice(0, 5)
  return (
    <section className="pb-20 lg:pb-28">
      <div className={SHELL}>
        <ScrollReveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Heading text={title} />
          {action ? (
            <a href={action.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-ink px-6 text-sm font-medium text-cream transition-colors hover:bg-terracotta md:self-auto">
              {action.label} →
            </a>
          ) : null}
        </ScrollReveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {shown.map((src, i) => (
            <ScrollReveal
              key={src}
              delay={i * 80}
              className={i === 0 ? "col-span-2 row-span-2" : ""}
            >
              <div className={`relative overflow-hidden rounded-[1.5rem] bg-sand ${i === 0 ? "aspect-[4/5] md:h-full md:aspect-auto" : "aspect-[4/5]"}`}>
                <Image
                  src={src}
                  alt={`${alt} ${i + 1}`}
                  fill
                  sizes={i === 0 ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 50vw, 25vw"}
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Photos({ copy, name, images }: { copy: ProductCopy["photos"]; name: string; images: string[] }) {
  return <PhotoBento title={withName(copy.title, name)} alt={name} images={images} />
}

/* ------------------------------------------------------------------ */

export function Related({
  copy,
  askPrice,
  products,
  locale,
  tone = "sand",
}: {
  copy: Pick<ProductCopy["related"], "eyebrow" | "title" | "cta" | "prev" | "next">
  askPrice: string
  products: EditorialProduct[]
  locale: string
  /** Background: sand band (default) or plain ivory. */
  tone?: "sand" | "light"
}) {
  if (products.length === 0) return null
  return (
    <section className={`${tone === "sand" ? "bg-sand " : ""}py-20 lg:py-28`}>
      <div className={SHELL}>
        <ScrollReveal className="mb-12">
          <Kicker>{copy.eyebrow}</Kicker>
          <Heading text={copy.title} />
        </ScrollReveal>
        <Rail itemClassName="w-[70vw] sm:w-[18rem]" prevLabel={copy.prev} nextLabel={copy.next}>
          {products.map((product) => (
            <div key={product.id} className="[&_a:first-child]:rounded-[1.5rem]">
              <ProductTile
                product={product}
                href={`/${locale}/producto/${product.slug}`}
                ctaLabel={copy.cta}
                askPriceLabel={askPrice}
                sizes="(max-width: 639px) 70vw, 18rem"
              />
            </div>
          ))}
        </Rail>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function FinalCta({ copy, productName }: { copy: ProductCopy["final"]; productName: string }) {
  const url = `${WHATSAPP_URL}?text=${encodeURIComponent(`Hola BAMTAE ✨ Quiero asesoría sobre ${productName}`)}`
  return (
    <section className="px-5 py-10 md:px-10">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-sand px-7 py-20 md:px-16 lg:py-28">
        <span
          className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-terracotta/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <Kicker>{copy.eyebrow}</Kicker>
          <h2 className="display text-[clamp(2.6rem,1.4rem+4.4vw,5.6rem)] text-ink">
            <Emph text={copy.title} />
          </h2>
          <p className="mt-6 max-w-md text-[1.05rem] font-light leading-relaxed text-taupe">{copy.text}</p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex h-14 items-center gap-4 rounded-full bg-ink pl-7 pr-2 text-cream transition-colors hover:bg-terracotta"
          >
            <span className="text-[0.95rem] font-medium">{copy.cta}</span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 transition-transform group-hover:rotate-45" aria-hidden="true">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <p className="mt-4 text-xs font-light text-taupe">{copy.note}</p>
        </div>
      </div>
    </section>
  )
}

