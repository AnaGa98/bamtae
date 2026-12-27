import Image from "next/image"
import Link from "next/link"
import { formatCop } from "@/lib/format"
import type { EditorialProduct } from "@/lib/editorial-products"

interface ProductTileProps {
  product: EditorialProduct
  href: string
  ctaLabel: string
  askPriceLabel: string
  /** Image box ratio; tall tiles anchor the staggered grid. */
  ratio?: "portrait" | "tall"
  sizes: string
  priority?: boolean
}

export function ProductTile({
  product,
  href,
  ctaLabel,
  askPriceLabel,
  ratio = "portrait",
  sizes,
  priority = false,
}: ProductTileProps) {
  const onSale = product.compareAtPrice !== null && product.compareAtPrice > product.price

  return (
    <article className="group">
      <Link
        href={href}
        className={`relative block overflow-hidden bg-sand ${
          ratio === "tall" ? "aspect-[3/4]" : "aspect-[4/5]"
        }`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="zoom-img object-cover"
        />
        {product.hoverImage ? (
          <Image
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        ) : null}
      </Link>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <h3 className="eyebrow text-[0.8125rem] text-ink">{product.name}</h3>
          <p className="mt-2 text-sm font-light text-taupe">
            {product.price > 0 ? (
              <>
                ${formatCop(product.price)}
                {onSale ? (
                  <span className="ml-2 text-taupe/70 line-through">
                    ${formatCop(product.compareAtPrice ?? 0)}
                  </span>
                ) : null}
              </>
            ) : (
              askPriceLabel
            )}
          </p>
        </div>
        {/* Duplicate of the image link for pointer users; hidden from keyboard/AT. */}
        <Link href={href} className="link-line shrink-0 text-terracotta" tabIndex={-1} aria-hidden="true">
          {ctaLabel}
        </Link>
      </div>
    </article>
  )
}
