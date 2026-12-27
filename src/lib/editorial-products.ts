import "server-only"

import { getProductImages } from "@/lib/product-images"
import type { Product } from "@/lib/products"

export type EditorialProduct = {
  id: string
  slug: string
  name: string
  category: string
  price: number
  compareAtPrice: number | null
  colors: string[]
  image: string
  hoverImage: string | null
}

export function toEditorialProduct(product: Product): EditorialProduct {
  const { allImages } = getProductImages(product)
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    compareAtPrice: product.compare_at_price ?? null,
    colors: product.colors,
    image: allImages[0] ?? "/placeholder.svg",
    hoverImage: allImages[1] ?? null,
  }
}
