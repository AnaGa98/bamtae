import { Emph } from "@/components/editorial/emph"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  lead?: string
  align?: "left" | "center"
  as?: "h1" | "h2"
  /** Display size step: md for most sections, lg for statement sections. */
  size?: "md" | "lg"
  tone?: "ink" | "light"
  className?: string
}

const SIZES = {
  md: "text-[clamp(2.2rem,1.4rem+3.2vw,4.4rem)]",
  lg: "text-[clamp(2.8rem,1.2rem+6vw,7rem)]",
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  size = "md",
  tone = "ink",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center"
  const color = tone === "light" ? "text-cream" : "text-ink"
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} ${className}`.trim()}>
      <p className={`eyebrow mb-5 ${tone === "light" ? "text-cream/80" : "text-taupe"}`}>
        {eyebrow}
      </p>
      <Tag className={`display ${SIZES[size]} ${color}`}>
        <Emph text={title} />
      </Tag>
      {lead ? (
        <p
          className={`lead-caps mt-5 max-w-2xl ${centered ? "mx-auto" : ""} ${
            tone === "light" ? "text-cream/85" : "text-taupe"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  )
}
