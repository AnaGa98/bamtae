import { notFound, permanentRedirect } from "next/navigation"
import { Header } from "@/components/header-i18n"
import { Footer } from "@/components/footer-i18n"
import { ProductHero } from "@/components/product/product-hero"
import { About, FinalCta, Glance, Highlights, Photos, Related, Steps } from "@/components/product/sections"
import { BeforeYouBuy, Faq, ReviewsBand } from "@/components/product/interactive"
import { getProductCopy } from "@/content/product"
import catalogoData from "@/lib/catalogo.json"
import { toEditorialProduct } from "@/lib/editorial-products"
import { getDictionary } from "@/lib/dictionaries"
import { resolveLocale } from "@/lib/i18n"
import { getAllProducts, getAllProductSlugs, getProductBySlug, getRetiredProductCategory } from "@/lib/products"
import { getPrimaryProductImage, getProductImages } from "@/lib/product-images"
import { JsonLd, getProductJsonLd } from "@/lib/seo/json-ld"
import {
  buildPageAlternates,
  openGraphLocale,
} from "@/lib/seo/locale-metadata"

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: rawLocale, slug } = await params
  const locale = resolveLocale(rawLocale)
  const product = getProductBySlug(slug)

  if (!product) {
    return {
      title: locale === "en" ? "Product not found | BAMTAE" : "Producto no encontrado | BAMTAE",
    }
  }

  const title = `${product.name} | BAMTAE`
  const description = product.description

  return {
    title,
    description,
    alternates: buildPageAlternates(locale, `/producto/${slug}`),
    openGraph: {
      title,
      description,
      locale: openGraphLocale(locale),
      type: "website",
      url: `/${locale}/producto/${slug}`,
    },
  }
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: rawLocale, slug } = await params
  const locale = resolveLocale(rawLocale)
  const dict = getDictionary(locale)
  const product = getProductBySlug(slug)

  if (!product) {
    const retiredCategory = getRetiredProductCategory(slug)
    if (retiredCategory) permanentRedirect(`/${locale}/${retiredCategory}`)
    notFound()
  }

  const { allImages, imagesByColor } = getProductImages(product)
  const primaryImage = getPrimaryProductImage(product)
  // Products without their own reviews get no rating chip or structured rating;
  // the reviews band falls back to the store-wide figures used on the home page.
  const rating = Number(product.rating)
  const reviewCount = Number(product.reviewCount)
  const hasOwnReviews = reviewCount > 0

  const productJsonLd = getProductJsonLd({
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price,
    in_stock: product.in_stock,
    rating,
    reviewCount,
    image: allImages.length > 0 ? allImages : primaryImage,
    locale,
  })

  const copy = getProductCopy(locale)
  const EN_CATEGORY: Record<string, string> = { bodys: "Bodysuits", conjuntos: "Sets", vestidos: "Dresses", blusas: "Blouses" }
  const categoryName =
    locale === "en"
      ? (EN_CATEGORY[product.category] ?? product.category)
      : (catalogoData.categories.find((category) => category.slug === product.category)?.name ?? product.category)

  // Testimonials for this product first, then the rest of the store's.
  const reviews = [
    ...catalogoData.testimonials.filter((t) => t.product === product.name),
    ...catalogoData.testimonials.filter((t) => t.product !== product.name),
  ]

  // Store FAQ sections most relevant before buying.
  const faqSections = ["Compra y tallas", "Envíos", "Cambios y devoluciones", "Pagos"]
  // Two questions per section keeps the block short; the full list lives on /faq.
  const faqItems = catalogoData.faq
    .filter((section) => faqSections.includes(section.section))
    .flatMap((section) => section.items.slice(0, 2))
    .slice(0, 6)

  // Same category first, then best sellers / new arrivals from other categories.
  const others = getAllProducts().filter((p) => p.id !== product.id)
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category && (p.is_best_seller || p.is_new)),
  ]
    .slice(0, 10)
    .map(toEditorialProduct)

  return (
    <>
      <JsonLd id={`product-jsonld-${product.slug}`} data={productJsonLd} />
      <Header dict={dict} locale={locale} />
      <main className="min-h-screen">
        <ProductHero
          copy={copy}
          locale={locale}
          categoryName={categoryName}
          images={allImages}
          imagesByColor={imagesByColor}
          product={{
            id: product.id,
            name: product.name,
            category: product.category,
            description: product.description,
            price: product.price,
            compareAtPrice: product.compare_at_price ?? null,
            colors: product.colors,
            rating,
            reviewCount,
          }}
        />
        <Glance copy={copy.glance} name={product.name} categoryName={categoryName} colors={product.colors} />
        <Highlights
          copy={copy.highlights}
          image={allImages[1] ?? allImages[0] ?? null}
          prev={copy.related.prev}
          next={copy.related.next}
        />
        <Steps copy={copy.steps} prev={copy.related.prev} next={copy.related.next} />
        <BeforeYouBuy copy={copy.before} />
        <ReviewsBand
          copy={copy.reviewsBlock}
          reviews={reviews}
          rating={hasOwnReviews ? rating : 4.8}
          reviewCount={hasOwnReviews ? reviewCount : locale === "en" ? "5,000+" : "+5.000"}
          reviewsLabel={hasOwnReviews ? copy.reviews : locale === "en" ? "happy customers" : "clientas felices"}
        />
        <About copy={copy.about} name={product.name} description={product.description} tags={product.tags} />
        <Photos copy={copy.photos} name={product.name} images={allImages} />
        <Faq copy={copy.faq} items={faqItems} />
        <Related copy={copy.related} askPrice={copy.askPrice} products={related} locale={locale} />
        <FinalCta copy={copy.final} productName={product.name} />
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  )
}
