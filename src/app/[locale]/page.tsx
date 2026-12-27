import { Header } from "@/components/header-i18n"
import { Footer } from "@/components/footer-i18n"
import { SplitHero } from "@/components/home/split-hero"
import { CollectionCards } from "@/components/home/collection-cards"
import { ClubCard } from "@/components/home/club-card"
import { SeoText } from "@/components/home/seo-text"
import { AboutBlock, GlanceCard, Highlights, PhotoBento, Related, Steps } from "@/components/product/sections"
import { Faq, ReviewsBand } from "@/components/product/interactive"
import { getHomeCopy } from "@/content/home"
import { getProductCopy } from "@/content/product"
import catalogoData from "@/lib/catalogo.json"
import { getDictionary } from "@/lib/dictionaries"
import { toEditorialProduct } from "@/lib/editorial-products"
import { resolveLocale } from "@/lib/i18n"
import { getBestSellers, getNewArrivals } from "@/lib/products"

const INSTAGRAM_URL = "https://www.instagram.com/bamtaeforwomen/"
const COMMUNITY_PHOTOS = [
  "/images/home/moda-mujeres.jpeg",
  "/images/home/ig-1.jpg",
  "/images/home/ig-2.jpg",
  "/images/home/ig-3.jpg",
  "/images/home/ig-4.jpg",
]

/** One photo per "Pensado para lo que importa" card, in copy order. */
const HIGHLIGHT_PHOTOS = [
  "/images/home/cortes-que-esculpen.jpg",
  "/images/home/telas-premium-suaves.jpg",
  "/images/home/hecho-en-medellin.jpg",
  "/images/home/pensado-para-moverte.jpg",
]

/** Homepage in the same system as the product page (split hero, glance card, rails, FAQ). */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  const locale = resolveLocale(rawLocale)
  const dict = getDictionary(locale)
  const copy = getHomeCopy(locale)
  const shared = getProductCopy(locale)

  const bestSellers = getBestSellers().map(toEditorialProduct)
  const bestSellerIds = new Set(bestSellers.map((product) => product.id))
  const newArrivals = getNewArrivals()
    .filter((product) => !bestSellerIds.has(product.id))
    .slice(0, 10)
    .map(toEditorialProduct)

  const faqSections = ["Compra y tallas", "Envíos", "Cambios y devoluciones", "Pagos"]
  const faqItems = catalogoData.faq
    .filter((section) => faqSections.includes(section.section))
    .flatMap((section) => section.items.slice(0, 2))
    .slice(0, 6)

  return (
    <main className="min-h-screen">
      <Header dict={dict} locale={locale} />
      <SplitHero copy={copy.hero} locale={locale} />
      <GlanceCard eyebrow={copy.glance.eyebrow} title={copy.glance.title} cells={copy.glance.cells} />
      <Related
        copy={copy.bestSellers}
        askPrice={copy.askPrice}
        products={bestSellers}
        locale={locale}
        tone="light"
      />
      <CollectionCards copy={copy.collections} locale={locale} />
      <Steps copy={shared.steps} prev={shared.related.prev} next={shared.related.next} />
      <Highlights
        copy={shared.highlights}
        images={HIGHLIGHT_PHOTOS}
        prev={shared.related.prev}
        next={shared.related.next}
      />
      <ReviewsBand
        copy={shared.reviewsBlock}
        reviews={catalogoData.testimonials}
        rating={4.8}
        reviewCount={copy.reviews.stats[0].value}
        reviewsLabel={copy.reviews.stats[0].label.toLowerCase()}
      />
      <Related
        copy={{
          eyebrow: copy.newArrivals.eyebrow,
          title: copy.newArrivals.title,
          cta: copy.bestSellers.cta,
          prev: copy.newArrivals.prev,
          next: copy.newArrivals.next,
        }}
        askPrice={copy.askPrice}
        products={newArrivals}
        locale={locale}
        tone="light"
      />
      <AboutBlock
        title={copy.about.title}
        lead={copy.about.lead}
        body={copy.about.body}
        cta={{ href: `/${locale}/sobre-nosotros`, label: copy.about.cta }}
      />
      <PhotoBento
        title={copy.instagram.title}
        alt={copy.instagram.alt}
        images={COMMUNITY_PHOTOS}
        action={{ href: INSTAGRAM_URL, label: copy.instagram.handle }}
      />
      <Faq copy={shared.faq} items={faqItems} />
      <ClubCard copy={copy.club} />
      <SeoText copy={copy.seo} locale={locale} />
      <Footer dict={dict} locale={locale} />
    </main>
  )
}
