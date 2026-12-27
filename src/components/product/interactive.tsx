"use client"

import { useState } from "react"
import * as Tabs from "@radix-ui/react-tabs"
import * as Accordion from "@radix-ui/react-accordion"
import { ArrowLeft, ArrowRight, Check, Plus, Star } from "lucide-react"
import { Emph } from "@/components/editorial/emph"
import type { ProductCopy } from "@/content/product"

const SHELL = "mx-auto max-w-[1400px] px-5 md:px-10"

function Kicker({ children }: { children: string }) {
  return (
    <p className="eyebrow mb-4 flex items-center gap-3 text-[0.6875rem] text-terracotta">
      <span className="h-px w-6 bg-terracotta" aria-hidden="true" />
      {children}
    </p>
  )
}

/* ------------------------------------------------------------------ */

export function BeforeYouBuy({ copy }: { copy: ProductCopy["before"] }) {
  const tabs = [
    { id: "details", label: copy.tabs.details, items: copy.details },
    { id: "shipping", label: copy.tabs.shipping, items: copy.shipping },
    { id: "exchanges", label: copy.tabs.exchanges, items: copy.exchanges },
    { id: "care", label: copy.tabs.care, items: copy.care },
  ]
  return (
    <section className="py-20 lg:py-28">
      <div className={SHELL}>
        <Kicker>{copy.eyebrow}</Kicker>
        <h2 className="display text-[clamp(2.2rem,1.4rem+3vw,4rem)] text-ink">
          <Emph text={copy.title} />
        </h2>

        <Tabs.Root defaultValue="details" className="mt-10 max-w-3xl">
          <Tabs.List className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-sand p-1.5">
            {tabs.map((tab) => (
              <Tabs.Trigger
                key={tab.id}
                value={tab.id}
                className="shrink-0 rounded-full px-5 py-2.5 text-sm text-taupe transition-colors hover:text-ink data-[state=active]:bg-background data-[state=active]:text-ink data-[state=active]:shadow-sm"
              >
                {tab.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {tabs.map((tab) => (
            <Tabs.Content key={tab.id} value={tab.id} className="mt-8 focus-visible:outline-none">
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {tab.items.map((item) => (
                  <li key={item} className="flex items-start gap-4 py-5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                    <span className="text-[1.05rem] text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

type Review = { name: string; city: string; product: string; rating: number; text: string }

export function ReviewsBand({
  copy,
  reviews,
  rating,
  reviewCount,
  reviewsLabel,
}: {
  copy: ProductCopy["reviewsBlock"]
  reviews: Review[]
  rating: number
  reviewCount: number | string
  reviewsLabel: string
}) {
  const [index, setIndex] = useState(0)
  if (reviews.length === 0) return null
  const review = reviews[index]
  const go = (dir: 1 | -1) => setIndex((index + dir + reviews.length) % reviews.length)

  return (
    <section className="bg-sand py-20 text-ink lg:py-28">
      <div className={`${SHELL} grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20`}>
        <div>
          <p className="eyebrow mb-4 flex items-center gap-3 text-[0.6875rem] text-terracotta">
            <span className="h-px w-6 bg-terracotta" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="display text-[clamp(2.2rem,1.4rem+3vw,4rem)]">
            <Emph text={copy.title} />
          </h2>
          <p className="mt-8 flex items-baseline gap-3">
            <span className="display text-[3.5rem] leading-none">{rating.toFixed(1)}</span>
            <span className="text-sm font-light text-taupe">
              {copy.summary} · {reviewCount} {reviewsLabel}
            </span>
          </p>
        </div>

        <figure aria-live="polite">
          <div className="flex gap-1 text-terracotta" aria-label={`${review.rating}/5`}>
            {Array.from({ length: review.rating }, (_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote key={index} className="display mt-6 animate-in fade-in text-[clamp(1.5rem,1.1rem+1.4vw,2.4rem)] italic leading-snug duration-500">
            “{review.text}”
          </blockquote>
          <figcaption className="mt-6 text-sm font-light text-taupe">
            {review.name} · {review.city} · {review.product}
          </figcaption>

          {reviews.length > 1 ? (
            <div className="mt-10 flex items-center gap-5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={copy.prev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-background transition-colors hover:bg-ink hover:text-cream"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="flex gap-2" aria-hidden="true">
                {reviews.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-terracotta" : "w-1.5 bg-ink/20"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={copy.next}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-background transition-colors hover:bg-ink hover:text-cream"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </figure>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

type FaqItem = { q: string; a: string }

export function Faq({ copy, items }: { copy: ProductCopy["faq"]; items: FaqItem[] }) {
  if (items.length === 0) return null
  return (
    <section className="py-20 lg:py-28">
      <div className={`${SHELL} grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
        <div>
          <Kicker>{copy.eyebrow}</Kicker>
          <h2 className="display text-[clamp(2.2rem,1.4rem+3vw,4rem)] text-ink">
            <Emph text={copy.title} />
          </h2>
        </div>
        <Accordion.Root type="single" collapsible className="border-t border-ink/10">
          {items.map((item, i) => (
            <Accordion.Item key={item.q} value={`q${i}`} className="border-b border-ink/10">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[1.05rem] font-medium text-ink">
                  {item.q}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand transition-transform group-data-[state=open]:rotate-45">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="max-w-2xl pb-6 text-[0.95rem] font-light leading-relaxed text-taupe">{item.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
