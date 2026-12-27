"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MessageCircle, Star } from "lucide-react"
import type { ProductCopy } from "@/content/product"
import { useCart } from "@/lib/cart-context"
import { formatCop } from "@/lib/format"
import { buildWhatsAppProductInquiryUrl } from "@/lib/whatsapp-checkout"

export type HeroProduct = {
  id: string
  name: string
  category: string
  description: string
  price: number
  compareAtPrice: number | null
  colors: string[]
  rating: number
  reviewCount: number
}

interface ProductHeroProps {
  copy: ProductCopy
  locale: string
  product: HeroProduct
  images: string[]
  imagesByColor: Record<string, string[]>
  categoryName: string
}

export function ProductHero({ copy, locale, product, images, imagesByColor, categoryName }: ProductHeroProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "")
  const [active, setActive] = useState(0)
  const { addItem, setIsOpen } = useCart()

  const gallery = useMemo(() => {
    const colorImages = imagesByColor[selectedColor] ?? []
    return colorImages.length > 0 ? colorImages : images
  }, [images, imagesByColor, selectedColor])

  const main = gallery[active] ?? gallery[0] ?? "/placeholder.svg"
  // Secondary photo: next shot of this colour, or any other product photo when the colour has only one.
  const overlay =
    gallery.length > 1 ? gallery[(active + 1) % gallery.length] : (images.find((src) => src !== main) ?? null)
  const hasPrice = product.price > 0
  const onSale = product.compareAtPrice !== null && product.compareAtPrice > product.price
  const inquiryColor = selectedColor || product.colors[0] || "Único"
  const whatsappUrl = buildWhatsAppProductInquiryUrl(product.name, inquiryColor)
  const subtitle = copy.categoryLabel[product.category] ?? categoryName

  const addToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      color: inquiryColor,
      price: product.price,
      image: main,
    })
    setIsOpen(true)
  }

  const pillPrimary =
    "group inline-flex h-14 items-center gap-4 rounded-full bg-ink pl-7 pr-2 text-cream transition-colors hover:bg-terracotta"
  const pillIcon =
    "inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 transition-transform group-hover:rotate-45"

  return (
    <section className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-20 pt-10 md:px-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:pb-28 lg:pt-16">
      {/* Copy column */}
      <div className="order-2 lg:order-1">
        <nav aria-label="Breadcrumb" className="eyebrow mb-8 flex flex-wrap items-center gap-2 text-[0.6875rem] text-taupe">
          <Link href={`/${locale}`} className="hover:text-ink">
            {copy.breadcrumbHome}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/${product.category}`} className="hover:text-ink">
            {categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <h1 className="display text-[clamp(3.2rem,1.6rem+5.5vw,7rem)] text-ink">{product.name}</h1>
        <p className="display mt-2 text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] italic text-terracotta">{subtitle}</p>

        <p className="mt-6 max-w-md text-[1.05rem] font-light leading-relaxed text-taupe">{product.description}</p>

        <p className="mt-6 flex items-baseline gap-3">
          {hasPrice ? (
            <>
              <span className="display text-[2rem] text-ink">${formatCop(product.price)}</span>
              {onSale ? (
                <span className="text-base font-light text-taupe line-through">
                  ${formatCop(product.compareAtPrice ?? 0)}
                </span>
              ) : null}
            </>
          ) : (
            <span className="eyebrow text-terracotta">{copy.askPrice}</span>
          )}
        </p>

        {/* Colour */}
        {product.colors.length > 0 ? (
          <fieldset className="mt-8">
            <legend className="eyebrow mb-3 text-[0.6875rem] text-taupe">
              {copy.color}: <span className="text-ink">{selectedColor}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => {
                const selected = color === selectedColor
                return (
                  <button
                    key={color}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSelectedColor(color)
                      setActive(0)
                    }}
                    className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${
                      selected
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/20 text-ink hover:border-ink"
                    }`}
                  >
                    {color}
                  </button>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-sm">
          <span className="font-medium text-ink">{copy.size}</span>
          <span className="text-taupe" aria-hidden="true">
            ·
          </span>
          <span className="text-taupe">{copy.sizeHint}</span>
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          {hasPrice ? (
            <button type="button" onClick={addToCart} className={pillPrimary}>
              <span className="text-[0.95rem] font-medium">{copy.addToCart}</span>
              <span className={pillIcon} aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ) : (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={pillPrimary}>
              <span className="text-[0.95rem] font-medium">{copy.askPrice}</span>
              <span className={pillIcon} aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          )}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-2 rounded-full border border-ink/20 px-7 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {copy.askWhatsApp}
          </a>
        </div>

        {/* Trust chips */}
        <div className="mt-8 flex flex-wrap gap-3">
          {product.reviewCount > 0 && (
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-background px-4 py-2 text-sm">
              <span className="font-semibold text-ink">{product.rating.toFixed(1)}</span>
              <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" aria-hidden="true" />
              <span className="text-taupe">
                {product.reviewCount} {copy.reviews}
              </span>
            </span>
          )}
          <span className="inline-flex items-center rounded-full border border-ink/10 bg-background px-4 py-2 text-sm text-taupe">
            {copy.shippingChip}
          </span>
        </div>
      </div>

      {/* Image column */}
      <div className="order-1 lg:order-2">
        <div className="relative mx-auto max-w-[36rem] pb-10 pr-6 sm:pr-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-[0_30px_60px_-30px_rgb(26_21_18/0.35)]">
            <Image
              key={main}
              src={main}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1023px) 92vw, 36rem"
              className="animate-in fade-in object-cover duration-500"
            />
          </div>

          {overlay ? (
            <button
              type="button"
              onClick={() => gallery.length > 1 && setActive((active + 1) % gallery.length)}
              className="absolute bottom-0 right-0 w-[38%] overflow-hidden rounded-[1.5rem] border-[6px] border-background shadow-[0_20px_40px_-20px_rgb(26_21_18/0.45)] transition-transform hover:-translate-y-1"
              aria-label={`${copy.imageOf} 2`}
            >
              <span className="relative block aspect-[3/4]">
                <Image src={overlay} alt="" fill sizes="14rem" className="object-cover" />
              </span>
            </button>
          ) : null}
        </div>

        {gallery.length > 1 ? (
          <div className="mx-auto mt-4 flex max-w-[36rem] gap-2 overflow-x-auto no-scrollbar">
            {gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${copy.imageOf} ${i + 1}`}
                aria-current={i === active}
                className={`relative h-16 w-12 shrink-0 overflow-hidden rounded-lg transition-opacity ${
                  i === active ? "ring-2 ring-ink ring-offset-2 ring-offset-background" : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="48px" className="object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
