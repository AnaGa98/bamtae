import type { Metadata } from "next"
import catalogoData from "@/lib/catalogo.json"
import { CatalogoPage } from "@/components/catalogo-page"
import { getProductImageMap } from "@/lib/catalogo-page-data"
import { getProductsByCategory } from "@/lib/products"
import { resolveLocale, type Locale } from "@/lib/i18n"
import { buildCatalogMetadata } from "@/lib/seo/catalog-metadata"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale = resolveLocale(rawLocale)
  const esDescription =
    catalogoData.categories.find((category) => category.slug === "bodys")?.description ??
    "Coleccion de Bodys BAMTAE."

  return buildCatalogMetadata(locale, "bodys", {
    es: { title: "Bodys | BAMTAE", description: esDescription },
    en: {
      title: "Bodys | BAMTAE",
      description:
        "BAMTAE sculpting bodys with premium fabrics, designed for confidence and all-day comfort.",
    },
  })
}

export default async function BodysPage({ 
  params 
}: { 
  params: Promise<{ locale: string }> 
}) {
  const { locale: rawLocale } = await params
  const locale = resolveLocale(rawLocale)
  const products = getProductsByCategory("bodys")
  const productImages = getProductImageMap(products)
  const description =
    catalogoData.categories.find((category) => category.slug === "bodys")?.description ??
    "Coleccion de Bodys BAMTAE."

  return <CatalogoPage locale={locale} title="Bodys" description={description} products={products} productImages={productImages} />
}
