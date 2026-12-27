"use client"

import { useState } from "react"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { Emph } from "@/components/editorial/emph"
import type { HomeCopy } from "@/content/home"

const WHATSAPP_URL =
  "https://wa.me/573045754727?text=" + encodeURIComponent("Hola BAMTAE ✨ Tengo una duda sobre mi talla")

/**
 * Newsletter in the rounded sand card used by the product page's final CTA.
 * NOTE: not connected to an email provider yet — it only shows a confirmation.
 */
export function ClubCard({ copy }: { copy: HomeCopy["club"] }) {
  const [email, setEmail] = useState("")
  const [done, setDone] = useState(false)

  return (
    <section className="px-5 py-10 md:px-10">
      <div className="relative mx-auto grid max-w-[1400px] gap-12 overflow-hidden rounded-[2.5rem] bg-sand px-7 py-20 md:px-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-28">
        <span
          className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-terracotta/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="eyebrow mb-4 flex items-center gap-3 text-[0.6875rem] text-terracotta">
            <span className="h-px w-6 bg-terracotta" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="display text-[clamp(2.6rem,1.4rem+4.4vw,5.6rem)] text-ink">
            <Emph text={copy.title} />
          </h2>
          <p className="mt-6 max-w-md text-[1.05rem] font-light leading-relaxed text-taupe">{copy.lead}</p>
        </div>

        <div className="relative">
          {done ? (
            <p className="display text-2xl italic text-ink" role="status">
              {copy.success}
            </p>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                setDone(true)
                setEmail("")
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <label className="flex-1">
                <span className="sr-only">{copy.placeholder}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={copy.placeholder}
                  autoComplete="email"
                  className="h-14 w-full rounded-full border border-ink/15 bg-background px-6 text-[0.95rem] text-ink placeholder:text-taupe focus:border-ink focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-ink pl-6 pr-2 text-cream transition-colors hover:bg-terracotta"
              >
                <span className="text-[0.95rem] font-medium">{copy.button}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 transition-transform group-hover:rotate-45" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </form>
          )}
          <p className="mt-3 text-xs font-light text-taupe">{copy.legal}</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            <MessageCircle className="h-4 w-4 text-terracotta" aria-hidden="true" />
            {copy.whatsapp}
          </a>
        </div>
      </div>
    </section>
  )
}
