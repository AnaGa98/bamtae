"use client"

import { Children, useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

interface RailProps {
  children: ReactNode
  /** Tailwind width classes for each slide. */
  itemClassName: string
  prevLabel: string
  nextLabel: string
  /** Optional element shown left of the progress bar (e.g. "01 / 07"). */
  showCounter?: boolean
}

/** Horizontal snap carousel with progress bar and arrow controls. */
export function Rail({ children, itemClassName, prevLabel, nextLabel, showCounter = false }: RailProps) {
  const ref = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [index, setIndex] = useState(0)
  const items = Children.toArray(children)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const max = el.scrollWidth - el.clientWidth
      const p = max > 0 ? el.scrollLeft / max : 1
      setProgress(p)
      setAtStart(el.scrollLeft <= 4)
      setAtEnd(el.scrollLeft >= max - 4)
      const first = el.firstElementChild as HTMLElement | null
      const step = first ? first.offsetWidth : el.clientWidth
      setIndex(Math.min(items.length - 1, Math.round(el.scrollLeft / Math.max(step, 1))))
    }
    const frame = requestAnimationFrame(update)
    el.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [items.length])

  const go = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const first = el.firstElementChild as HTMLElement | null
    const step = first ? first.offsetWidth + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" })
  }

  const arrow =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-background text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-30"

  return (
    <div>
      <ul
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 md:-mx-10 md:scroll-px-10 md:px-10"
      >
        {items.map((child, i) => (
          <li key={i} className={`shrink-0 snap-start ${itemClassName}`}>
            {child}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center gap-6">
        {showCounter ? (
          <span className="eyebrow w-14 text-[0.6875rem] text-taupe">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        ) : null}
        <div className="relative h-px flex-1 bg-ink/15" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 h-[2px] -translate-y-[0.5px] bg-terracotta transition-[width] duration-300"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <div className="flex gap-3">
          <button type="button" className={arrow} onClick={() => go(-1)} disabled={atStart} aria-label={prevLabel}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" className={arrow} onClick={() => go(1)} disabled={atEnd} aria-label={nextLabel}>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
